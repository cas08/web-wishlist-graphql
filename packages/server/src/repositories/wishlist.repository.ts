import { supabase } from '../config/database.js';

export interface WishlistRow {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  occasion: string | null;
  is_public: boolean;
  is_active: boolean;
  event_date: string | null;
  created_at: string;
}

export const wishlistRepository = {
  async findAll(filters: {
    search?: string;
    occasion?: string;
    isPublic?: boolean;
  }): Promise<WishlistRow[]> {
    let query = supabase
      .from('wishlists')
      .select('*')
      .eq('is_active', true)
      .order('created_at', { ascending: false });

    if (filters.isPublic !== undefined) {
      query = query.eq('is_public', filters.isPublic);
    } else {
      query = query.eq('is_public', true);
    }
    if (filters.search) {
      query = query.or(
        `title.ilike.%${filters.search}%,description.ilike.%${filters.search}%`,
      );
    }
    if (filters.occasion) {
      query = query.eq('occasion', filters.occasion);
    }

    const { data, error } = await query;
    if (error) throw error;
    return data ?? [];
  },

  async findByUserId(userId: string): Promise<WishlistRow[]> {
    const { data, error } = await supabase
      .from('wishlists')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data ?? [];
  },

  async findById(id: string): Promise<WishlistRow | null> {
    const { data } = await supabase
      .from('wishlists')
      .select('*')
      .eq('id', id)
      .single();
    return data;
  },

  async create(wishlist: {
    user_id: string;
    title: string;
    description?: string;
    occasion?: string;
    is_public?: boolean;
    event_date?: string;
  }): Promise<WishlistRow> {
    const { data, error } = await supabase
      .from('wishlists')
      .insert(wishlist)
      .select()
      .single();
    if (error) throw error;
    return data!;
  },

  async update(
    id: string,
    updates: Partial<Omit<WishlistRow, 'id' | 'user_id' | 'created_at'>>,
  ): Promise<WishlistRow> {
    const { data, error } = await supabase
      .from('wishlists')
      .update(updates)
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data!;
  },

  async delete(id: string): Promise<void> {
    const { error } = await supabase.from('wishlists').delete().eq('id', id);
    if (error) throw error;
  },

  async findAllAdmin(search?: string): Promise<WishlistRow[]> {
    let query = supabase
      .from('wishlists')
      .select('*')
      .order('created_at', { ascending: false });
    if (search) {
      query = query.or(`title.ilike.%${search}%,description.ilike.%${search}%`);
    }
    const { data, error } = await query;
    if (error) throw error;
    return data ?? [];
  },
};
