import { supabase } from '../config/database.js';

export interface TokenRow {
  id: string;
  user_id: string;
  token: string;
  type: string;
  expires_at: string;
  used_at: string | null;
  created_at: string;
}

export const tokenRepository = {
  async create(data: {
    user_id: string;
    token: string;
    type: 'verify' | 'reset';
    expires_at: string;
  }): Promise<TokenRow> {
    const { data: row, error } = await supabase
      .from('email_tokens')
      .insert(data)
      .select()
      .single();
    if (error) throw error;
    return row!;
  },

  async findByToken(token: string): Promise<TokenRow | null> {
    const { data, error } = await supabase
      .from('email_tokens')
      .select('*')
      .eq('token', token)
      .is('used_at', null)
      .single();
    if (error) {
      console.log('[findByToken] error:', error);
    }
    console.log('[findByToken] token:', token, 'result:', data);
    return data;
  },

  async markUsed(id: string): Promise<void> {
    const { error } = await supabase
      .from('email_tokens')
      .update({ used_at: new Date().toISOString() })
      .eq('id', id);
    if (error) throw error;
  },
};
