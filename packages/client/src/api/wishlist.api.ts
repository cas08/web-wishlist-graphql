import api from './axios'
import type { Wishlist, CreateWishlistInput, UpdateWishlistInput } from '@resource-center/shared'
import { wishlistGraphqlApi } from './wishlist.graphql'

const USE_GRAPHQL = import.meta.env.VITE_ENABLE_GRAPHQL === 'true'

const restWishlistApi = {
  async getAll(params?: { search?: string; occasion?: string }): Promise<Wishlist[]> {
    const { data } = await api.get('/wishlists', { params })
    return data.wishlists
  },

  async getMy(): Promise<Wishlist[]> {
    const { data } = await api.get('/wishlists/my')
    return data.wishlists
  },

  async getById(id: string): Promise<Wishlist> {
    const { data } = await api.get(`/wishlists/${id}`)
    return data.wishlist
  },

  async create(input: CreateWishlistInput): Promise<Wishlist> {
    const { data } = await api.post('/wishlists', input)
    return data.wishlist
  },

  async update(id: string, input: UpdateWishlistInput): Promise<Wishlist> {
    const { data } = await api.put(`/wishlists/${id}`, input)
    return data.wishlist
  },

  async toggle(id: string): Promise<Wishlist> {
    const { data } = await api.patch(`/wishlists/${id}/toggle`)
    return data.wishlist
  },

  async delete(id: string): Promise<void> {
    await api.delete(`/wishlists/${id}`)
  },
}

export const wishlistApi = USE_GRAPHQL ? wishlistGraphqlApi : restWishlistApi
