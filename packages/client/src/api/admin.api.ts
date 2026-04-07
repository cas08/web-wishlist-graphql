import api from './axios'
import type { User, Wishlist } from '@resource-center/shared'
import { adminGraphqlApi } from './admin.graphql'

const USE_GRAPHQL = import.meta.env.VITE_ENABLE_GRAPHQL === 'true'

const restAdminApi = {
  async getUsers(search?: string): Promise<User[]> {
    const { data } = await api.get('/admin/users', { params: { search } })
    return data.users
  },

  async toggleUser(id: string): Promise<User> {
    const { data } = await api.patch(`/admin/users/${id}/toggle`)
    return data.user
  },

  async getWishlists(search?: string): Promise<Wishlist[]> {
    const { data } = await api.get('/admin/wishlists', { params: { search } })
    return data.wishlists
  },

  async toggleWishlist(id: string): Promise<Wishlist> {
    const { data } = await api.patch(`/admin/wishlists/${id}/toggle`)
    return data.wishlist
  },

  async deleteWishlist(id: string): Promise<void> {
    await api.delete(`/admin/wishlists/${id}`)
  },

  async cancelReservation(itemId: string): Promise<void> {
    await api.delete(`/admin/items/${itemId}/reserve`)
  },
}

export const adminApi = USE_GRAPHQL ? adminGraphqlApi : restAdminApi
