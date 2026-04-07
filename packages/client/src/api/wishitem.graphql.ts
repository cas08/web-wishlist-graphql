import { gqlRequest } from './graphql-client'
import type { WishItem, CreateWishItemInput, UpdateWishItemInput } from '@resource-center/shared'

const ITEM_FIELDS = `
  id wishlist_id title description url image_url price currency category priority is_active status reserver_id created_at
`

export const wishitemGraphqlApi = {
  async getByWishlistId(wishlistId: string): Promise<WishItem[]> {
    const data = await gqlRequest<{ wishItems: WishItem[] }>(`
      query WishItems($wishlistId: ID!) {
        wishItems(wishlistId: $wishlistId) { ${ITEM_FIELDS} }
      }
    `, { wishlistId })
    return data.wishItems
  },

  async create(wishlistId: string, input: CreateWishItemInput): Promise<WishItem> {
    const data = await gqlRequest<{ addWishItem: WishItem }>(`
      mutation AddWishItem($wishlistId: ID!, $input: WishItemInput!) {
        addWishItem(wishlistId: $wishlistId, input: $input) { ${ITEM_FIELDS} }
      }
    `, { wishlistId, input })
    return data.addWishItem
  },

  async update(wishlistId: string, itemId: string, input: UpdateWishItemInput): Promise<WishItem> {
    const data = await gqlRequest<{ updateWishItem: WishItem }>(`
      mutation UpdateWishItem($id: ID!, $wishlistId: ID!, $input: WishItemInput!) {
        updateWishItem(id: $id, wishlistId: $wishlistId, input: $input) { ${ITEM_FIELDS} }
      }
    `, { id: itemId, wishlistId, input })
    return data.updateWishItem
  },

  async toggle(wishlistId: string, itemId: string): Promise<WishItem> {
    const data = await gqlRequest<{ toggleWishItem: WishItem }>(`
      mutation ToggleWishItem($id: ID!, $wishlistId: ID!) {
        toggleWishItem(id: $id, wishlistId: $wishlistId) { ${ITEM_FIELDS} }
      }
    `, { id: itemId, wishlistId })
    return data.toggleWishItem
  },

  async delete(wishlistId: string, itemId: string): Promise<void> {
    await gqlRequest(`
      mutation DeleteWishItem($id: ID!, $wishlistId: ID!) {
        deleteWishItem(id: $id, wishlistId: $wishlistId)
      }
    `, { id: itemId, wishlistId })
  },
}
