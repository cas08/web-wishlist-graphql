export const typeDefs = `#graphql
  type Query {
    wishlists(search: String, isPublic: Boolean): [Wishlist!]!
    wishlist(id: ID!): Wishlist
    myWishlists: [Wishlist!]!
    wishItems(wishlistId: ID!): [WishItem!]!
    me: User

    # Admin
    adminUsers(search: String): [User!]!
    adminWishlists(search: String): [Wishlist!]!
  }

  type Mutation {
    # Auth
    register(input: RegisterInput!): AuthPayload!
    login(email: String!, password: String!): AuthPayload!
    logout: Boolean!
    refresh: RefreshPayload!
    verifyEmail(token: String!): MessagePayload!
    updateProfile(input: UpdateProfileInput!): User!
    changePassword(currentPassword: String!, newPassword: String!): MessagePayload!
    forgotPassword(email: String!): MessagePayload!
    resetPassword(token: String!, newPassword: String!): MessagePayload!

    # Wishlists
    createWishlist(input: CreateWishlistInput!): Wishlist!
    updateWishlist(id: ID!, input: UpdateWishlistInput!): Wishlist!
    deleteWishlist(id: ID!): Boolean!
    toggleWishlist(id: ID!): Wishlist!

    # Wish items
    addWishItem(wishlistId: ID!, input: WishItemInput!): WishItem!
    updateWishItem(id: ID!, wishlistId: ID!, input: WishItemInput!): WishItem!
    deleteWishItem(id: ID!, wishlistId: ID!): Boolean!
    toggleWishItem(id: ID!, wishlistId: ID!): WishItem!

    # Reservations
    reserveItem(itemId: ID!, input: ReserveInput!): Reservation!
    cancelReservation(itemId: ID!): Boolean!

    # Admin
    adminToggleUser(id: ID!): User!
    adminToggleWishlist(id: ID!): Wishlist!
    adminDeleteWishlist(id: ID!): Boolean!
    adminCancelReservation(itemId: ID!): Boolean!
  }

  type User {
    id: ID!
    email: String!
    full_name: String!
    description: String
    is_active: Boolean!
    role: String!
    email_confirmed: Boolean!
    created_at: String!
  }

  type Wishlist {
    id: ID!
    user_id: ID!
    title: String!
    description: String
    occasion: String
    is_public: Boolean!
    is_active: Boolean!
    event_date: String
    created_at: String!
    items: [WishItem!]
  }

  type WishItem {
    id: ID!
    wishlist_id: ID!
    title: String!
    description: String
    url: String
    image_url: String
    price: Float
    currency: String!
    category: String
    priority: String!
    is_active: Boolean!
    status: String!
    reserver_id: ID
    created_at: String!
  }

  type Reservation {
    id: ID!
    wish_item_id: ID!
    reserver_id: ID
    reserver_name: String!
    note: String
    is_anonymous: Boolean!
    created_at: String!
  }

  type AuthPayload {
    user: User!
    accessToken: String!
  }

  type RefreshPayload {
    accessToken: String!
  }

  type MessagePayload {
    message: String!
  }

  input RegisterInput {
    full_name: String!
    email: String!
    password: String!
  }

  input CreateWishlistInput {
    title: String!
    description: String
    occasion: String
    is_public: Boolean
    event_date: String
  }

  input UpdateWishlistInput {
    title: String
    description: String
    occasion: String
    is_public: Boolean
    event_date: String
  }

  input WishItemInput {
    title: String!
    description: String
    url: String
    image_url: String
    price: Float
    currency: String
    category: String
    priority: String
  }

  input ReserveInput {
    reserver_name: String!
    note: String
    is_anonymous: Boolean
  }

  input UpdateProfileInput {
    full_name: String!
    description: String
  }
`;
