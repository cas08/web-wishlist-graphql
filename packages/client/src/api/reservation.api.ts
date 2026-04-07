import api from './axios'
import type {Reservation, CreateReservationInput} from '@resource-center/shared'
import { reservationGraphqlApi } from './reservation.graphql'

const USE_GRAPHQL = import.meta.env.VITE_ENABLE_GRAPHQL === 'true'

const restReservationApi = {
    async reserve(itemId: string, input: CreateReservationInput): Promise<Reservation> {
        const {data} = await api.post(`/items/${itemId}/reserve`, input)
        return data.reservation
    },

    async cancel(itemId: string): Promise<void> {
        await api.delete(`/items/${itemId}/reserve`)
    },
}

export const reservationApi = USE_GRAPHQL ? reservationGraphqlApi : restReservationApi
