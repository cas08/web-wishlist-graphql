export type UserRole = 'user' | 'admin';
export type WishItemStatus = 'free' | 'reserved' | 'bought';
export type WishItemPriority = 'low' | 'medium' | 'high';
export type TokenType = 'verify' | 'reset';

export interface User {
  id: string;
  email: string;
  full_name: string;
  description?: string;
  is_active: boolean;
  role: UserRole;
  email_confirmed: boolean;
  created_at: string;
}

export interface Wishlist {
  id: string;
  user_id: string;
  title: string;
  description?: string;
  occasion?: string;
  is_public: boolean;
  is_active: boolean;
  event_date?: string;
  created_at: string;
  owner?: User;
  items?: WishItem[];
}

export interface WishItem {
  id: string;
  wishlist_id: string;
  title: string;
  description?: string;
  url?: string;
  image_url?: string;
  price?: number;
  currency: string;
  category?: string;
  priority: WishItemPriority;
  is_active: boolean;
  status: WishItemStatus;
  created_at: string;
  reserver_id?: string | null;
}

export interface Reservation {
  id: string;
  wish_item_id: string;
  reserver_id?: string;
  reserver_name: string;
  note?: string;
  is_anonymous: boolean;
  created_at: string;
}

export interface AuthPayload {
  user: User;
  accessToken: string;
}
