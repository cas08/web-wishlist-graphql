import { supabase } from '../config/database.js';

export interface ReservationRow {
  id: string;
  wish_item_id: string;
  reserver_id: string | null;
  reserver_name: string;
  note: string | null;
  is_anonymous: boolean;
  created_at: string;
}

export const reservationRepository = {
  async findByItemId(wishItemId: string): Promise<ReservationRow | null> {
    const { data } = await supabase
      .from('reservations')
      .select('*')
      .eq('wish_item_id', wishItemId)
      .single();
    return data;
  },

  async create(reservation: {
    wish_item_id: string;
    reserver_id?: string;
    reserver_name: string;
    note?: string;
    is_anonymous?: boolean;
  }): Promise<ReservationRow> {
    const { data, error } = await supabase
      .from('reservations')
      .insert(reservation)
      .select()
      .single();
    if (error) throw error;
    return data!;
  },

  async deleteByItemId(wishItemId: string): Promise<void> {
    const { error } = await supabase
      .from('reservations')
      .delete()
      .eq('wish_item_id', wishItemId);
    if (error) throw error;
  },
};
