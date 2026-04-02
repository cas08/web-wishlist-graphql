-- Users
CREATE TABLE users (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email       text UNIQUE NOT NULL,
  full_name   text NOT NULL,
  password_hash text NOT NULL,
  description text,
  is_active   boolean NOT NULL DEFAULT true,
  role        text NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  email_confirmed boolean NOT NULL DEFAULT false,
  created_at  timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_users_email ON users (email);

-- Email tokens (verification / password reset)
CREATE TABLE email_tokens (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token       text UNIQUE NOT NULL,
  type        text NOT NULL CHECK (type IN ('verify', 'reset')),
  expires_at  timestamptz NOT NULL,
  used_at     timestamptz,
  created_at  timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_email_tokens_token ON email_tokens (token);

-- Wishlists
CREATE TABLE wishlists (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title       text NOT NULL,
  description text,
  occasion    text,
  is_public   boolean NOT NULL DEFAULT true,
  is_active   boolean NOT NULL DEFAULT true,
  event_date  date,
  created_at  timestamptz NOT NULL DEFAULT now(),
  updated_at  timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_wishlists_user_id ON wishlists (user_id);

-- Wish items
CREATE TABLE wish_items (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  wishlist_id  uuid NOT NULL REFERENCES wishlists(id) ON DELETE CASCADE,
  title        text NOT NULL,
  description  text,
  url          text CHECK (url IS NULL OR length(url) <= 2048),
  image_url    text,
  price        numeric(10,2),
  currency     text NOT NULL DEFAULT 'USD',
  category     text,
  priority     text NOT NULL DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high')),
  is_active    boolean NOT NULL DEFAULT true,
  status       text NOT NULL DEFAULT 'free' CHECK (status IN ('free', 'reserved')),
  created_at   timestamptz NOT NULL DEFAULT now(),
  updated_at   timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_wish_items_wishlist_id ON wish_items (wishlist_id);

-- Reservations
CREATE TABLE reservations (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  wish_item_id  uuid NOT NULL UNIQUE REFERENCES wish_items(id) ON DELETE CASCADE,
  reserver_id   uuid REFERENCES users(id) ON DELETE SET NULL,
  reserver_name text,
  note          text,
  is_anonymous  boolean NOT NULL DEFAULT false,
  created_at    timestamptz NOT NULL DEFAULT now(),
  CHECK (reserver_id IS NOT NULL OR reserver_name IS NOT NULL)
);

CREATE INDEX idx_reservations_wish_item_id ON reservations (wish_item_id);

-- Auto-update updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS trigger AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_wishlists_updated_at
  BEFORE UPDATE ON wishlists
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER trg_wish_items_updated_at
  BEFORE UPDATE ON wish_items
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();
ALTER PUBLICATION supabase_realtime ADD TABLE wish_items;
ALTER PUBLICATION supabase_realtime ADD TABLE wishlists;
