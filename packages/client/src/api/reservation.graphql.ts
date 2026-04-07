import { gqlRequest } from './graphql-client'
import type { Reservation, CreateReservationInput } from '@resource-center/shared'

export const reservationGraphqlApi = {
  async reserve(itemId: string, input: CreateReservationInput): Promise<Reservation> {
    const data = await gqlRequest<{ reserveItem: Reservation }>(`
      mutation ReserveItem($itemId: ID!, $input: ReserveInput!) {
        reserveItem(itemId: $itemId, input: $input) {
          id wish_item_id reserver_id reserver_name note is_anonymous created_at
        }
      }
    `, { itemId, input })
    return data.reserveItem
  },

  async cancel(itemId: string): Promise<void> {
    await gqlRequest(`
      mutation CancelReservation($itemId: ID!) {
        cancelReservation(itemId: $itemId)
      }
    `, { itemId })
  },
}
