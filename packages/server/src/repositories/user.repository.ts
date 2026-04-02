import { supabase } from '../config/database.js';

export interface UserRow {
  id: string;
  email: string;
  full_name: string;
  password_hash: string;
  description: string | null;
  is_active: boolean;
  role: string;
  email_confirmed: boolean;
  created_at: string;
}

export const userRepository = {
  async findByEmail(email: string): Promise<UserRow | null> {
    const { data } = await supabase
      .from('users')
      .select('*')
      .eq('email', email)
      .single();
    return data;
  },

  async findById(id: string): Promise<UserRow | null> {
    const { data } = await supabase
      .from('users')
      .select('*')
      .eq('id', id)
      .single();
    return data;
  },

  async create(user: {
    email: string;
    full_name: string;
    password_hash: string;
  }): Promise<UserRow> {
    const { data, error } = await supabase
      .from('users')
      .insert(user)
      .select()
      .single();
    if (error) throw error;
    return data!;
  },

  async confirmEmail(id: string): Promise<void> {
    const { error } = await supabase
      .from('users')
      .update({ email_confirmed: true })
      .eq('id', id);
    if (error) throw error;
  },

  async findAll(search?: string): Promise<UserRow[]> {
    let query = supabase.from('users').select('*').order('created_at', { ascending: false });
    if (search) {
      query = query.or(`full_name.ilike.%${search}%,email.ilike.%${search}%`);
    }
    const { data, error } = await query;
    if (error) throw error;
    return data ?? [];
  },

  async update(id: string, fields: Partial<Pick<UserRow, 'full_name' | 'description' | 'password_hash'>>): Promise<UserRow> {
    const { data, error } = await supabase
      .from('users')
      .update(fields)
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data!;
  },

  async toggleActive(id: string, is_active: boolean): Promise<UserRow> {
    const { data, error } = await supabase
      .from('users')
      .update({ is_active })
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data!;
  },
};
