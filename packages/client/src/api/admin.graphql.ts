import { gqlRequest } from './graphql-client'
import type { User, Wishlist } from '@resource-center/shared'

const USER_FIELDS = `id email full_name role is_active email_confirmed created_at`
const WISHLIST_FIELDS = `id user_id title description occasion is_public is_active event_date created_at`

export const adminGraphqlApi = {
  async getUsers(search?: string): Promise<User[]> {
    const data = await gqlRequest<{ adminUsers: User[] }>(`
      query AdminUsers($search: String) {
        adminUsers(search: $search) { ${USER_FIELDS} }
      }
    `, { search })
    return data.adminUsers
  },

  async toggleUser(id: string): Promise<User> {
    const data = await gqlRequest<{ adminToggleUser: User }>(`
      mutation AdminToggleUser($id: ID!) {
        adminToggleUser(id: $id) { ${USER_FIELDS} }
      }
    `, { id })
    return data.adminToggleUser
  },

  async getWishlists(search?: string): Promise<Wishlist[]> {
    const data = await gqlRequest<{ adminWishlists: Wishlist[] }>(`
      query AdminWishlists($search: String) {
        adminWishlists(search: $search) { ${WISHLIST_FIELDS} }
      }
    `, { search })
    return data.adminWishlists
  },

  async toggleWishlist(id: string): Promise<Wishlist> {
    const data = await gqlRequest<{ adminToggleWishlist: Wishlist }>(`
      mutation AdminToggleWishlist($id: ID!) {
        adminToggleWishlist(id: $id) { ${WISHLIST_FIELDS} }
      }
    `, { id })
    return data.adminToggleWishlist
  },

  async deleteWishlist(id: string): Promise<void> {
    await gqlRequest(`
      mutation AdminDeleteWishlist($id: ID!) {
        adminDeleteWishlist(id: $id)
      }
    `, { id })
  },

  async cancelReservation(itemId: string): Promise<void> {
    await gqlRequest(`
      mutation AdminCancelReservation($itemId: ID!) {
        adminCancelReservation(itemId: $itemId)
      }
    `, { itemId })
  },
}
