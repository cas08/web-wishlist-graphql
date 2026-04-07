import { gqlRequest } from './graphql-client'
import type { Wishlist, CreateWishlistInput, UpdateWishlistInput } from '@resource-center/shared'

const WISHLIST_FIELDS = `
  id user_id title description occasion is_public is_active event_date created_at
`

export const wishlistGraphqlApi = {
  async getAll(params?: { search?: string }): Promise<Wishlist[]> {
    const data = await gqlRequest<{ wishlists: Wishlist[] }>(`
      query Wishlists($search: String) {
        wishlists(search: $search) { ${WISHLIST_FIELDS} }
      }
    `, { search: params?.search })
    return data.wishlists
  },

  async getMy(): Promise<Wishlist[]> {
    const data = await gqlRequest<{ myWishlists: Wishlist[] }>(`
      query { myWishlists { ${WISHLIST_FIELDS} } }
    `)
    return data.myWishlists
  },

  async getById(id: string): Promise<Wishlist> {
    const data = await gqlRequest<{ wishlist: Wishlist }>(`
      query Wishlist($id: ID!) {
        wishlist(id: $id) { ${WISHLIST_FIELDS} }
      }
    `, { id })
    return data.wishlist
  },

  async create(input: CreateWishlistInput): Promise<Wishlist> {
    const data = await gqlRequest<{ createWishlist: Wishlist }>(`
      mutation CreateWishlist($input: CreateWishlistInput!) {
        createWishlist(input: $input) { ${WISHLIST_FIELDS} }
      }
    `, { input })
    return data.createWishlist
  },

  async update(id: string, input: UpdateWishlistInput): Promise<Wishlist> {
    const data = await gqlRequest<{ updateWishlist: Wishlist }>(`
      mutation UpdateWishlist($id: ID!, $input: UpdateWishlistInput!) {
        updateWishlist(id: $id, input: $input) { ${WISHLIST_FIELDS} }
      }
    `, { id, input })
    return data.updateWishlist
  },

  async toggle(id: string): Promise<Wishlist> {
    const data = await gqlRequest<{ toggleWishlist: Wishlist }>(`
      mutation ToggleWishlist($id: ID!) {
        toggleWishlist(id: $id) { ${WISHLIST_FIELDS} }
      }
    `, { id })
    return data.toggleWishlist
  },

  async delete(id: string): Promise<void> {
    await gqlRequest(`
      mutation DeleteWishlist($id: ID!) {
        deleteWishlist(id: $id)
      }
    `, { id })
  },
}
