import api from './axios'
import type { WishItem, CreateWishItemInput, UpdateWishItemInput } from '@resource-center/shared'
import { wishitemGraphqlApi } from './wishitem.graphql'

const USE_GRAPHQL = import.meta.env.VITE_ENABLE_GRAPHQL === 'true'

const restWishitemApi = {
  async getByWishlistId(wishlistId: string): Promise<WishItem[]> {
    const { data } = await api.get(`/wishlists/${wishlistId}/items`)
    return data.items
  },

  async create(wishlistId: string, input: CreateWishItemInput): Promise<WishItem> {
    const { data } = await api.post(`/wishlists/${wishlistId}/items`, input)
    return data.item
  },

  async update(wishlistId: string, itemId: string, input: UpdateWishItemInput): Promise<WishItem> {
    const { data } = await api.put(`/wishlists/${wishlistId}/items/${itemId}`, input)
    return data.item
  },

  async toggle(wishlistId: string, itemId: string): Promise<WishItem> {
    const { data } = await api.patch(`/wishlists/${wishlistId}/items/${itemId}/toggle`)
    return data.item
  },

  async delete(wishlistId: string, itemId: string): Promise<void> {
    await api.delete(`/wishlists/${wishlistId}/items/${itemId}`)
  },
}

export const wishitemApi = USE_GRAPHQL ? wishitemGraphqlApi : restWishitemApi
