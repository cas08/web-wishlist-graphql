import api from './axios'
import type {Reservation, CreateReservationInput} from '@resource-center/shared'

export const reservationApi = {
    async reserve(itemId: string, input: CreateReservationInput): Promise<Reservation> {
        const {data} = await api.post(`/items/${itemId}/reserve`, input)
        return data.reservation
    },

    async cancel(itemId: string): Promise<void> {
        await api.delete(`/items/${itemId}/reserve`)
    },
}
