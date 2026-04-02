import { supabase } from '../config/database.js';

export interface WishItemRow {
  id: string;
  wishlist_id: string;
  title: string;
  description: string | null;
  url: string | null;
  image_url: string | null;
  price: number | null;
  currency: string;
  category: string | null;
  priority: string;
  is_active: boolean;
  status: string;
  created_at: string;
  reserver_id: string | null;
}

export const wishitemRepository = {
  async findByWishlistId(wishlistId: string): Promise<WishItemRow[]> {
    const { data, error } = await supabase
      .from('wish_items')
      .select('*, reservations(reserver_id)')
      .eq('wishlist_id', wishlistId)
      .order('created_at', { ascending: false });
    if (error) throw error;
    return (data ?? []).map(({ reservations, ...item }) => ({
      ...item,
      reserver_id: Array.isArray(reservations) ? (reservations[0]?.reserver_id ?? null) : null,
    }));
  },

  async findById(id: string): Promise<WishItemRow | null> {
    const { data } = await supabase
      .from('wish_items')
      .select('*')
      .eq('id', id)
      .single();
    return data;
  },

  async create(item: {
    wishlist_id: string;
    title: string;
    description?: string;
    url?: string;
    image_url?: string;
    price?: number;
    currency?: string;
    category?: string;
    priority?: string;
  }): Promise<WishItemRow> {
    const { data, error } = await supabase
      .from('wish_items')
      .insert(item)
      .select()
      .single();
    if (error) throw error;
    return data!;
  },

  async update(
    id: string,
    updates: Partial<Omit<WishItemRow, 'id' | 'wishlist_id' | 'created_at'>>,
  ): Promise<WishItemRow> {
    const { data, error } = await supabase
      .from('wish_items')
      .update(updates)
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data!;
  },

  async delete(id: string): Promise<void> {
    const { error } = await supabase.from('wish_items').delete().eq('id', id);
    if (error) throw error;
  },
};
