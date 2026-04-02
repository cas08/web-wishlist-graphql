import {useQuery, useMutation, useQueryClient} from '@tanstack/react-query'
import {wishitemApi} from '@/api/wishitem.api'
import type {CreateWishItemInput, UpdateWishItemInput} from '@resource-center/shared'

export function useWishItems(wishlistId: string) {
    return useQuery({
        queryKey: ['wishItems', wishlistId],
        queryFn: () => wishitemApi.getByWishlistId(wishlistId),
        enabled: !!wishlistId,
    })
}

export function useCreateWishItem(wishlistId: string) {
    const qc = useQueryClient()
    return useMutation({
        mutationFn: (input: CreateWishItemInput) => wishitemApi.create(wishlistId, input),
        onSuccess: () => {
            qc.invalidateQueries({queryKey: ['wishItems', wishlistId]})
        },
    })
}

export function useUpdateWishItem(wishlistId: string) {
    const qc = useQueryClient()
    return useMutation({
        mutationFn: ({itemId, input}: { itemId: string; input: UpdateWishItemInput }) =>
            wishitemApi.update(wishlistId, itemId, input),
        onSuccess: () => {
            qc.invalidateQueries({queryKey: ['wishItems', wishlistId]})
        },
    })
}

export function useToggleWishItem(wishlistId: string) {
    const qc = useQueryClient()
    return useMutation({
        mutationFn: (itemId: string) => wishitemApi.toggle(wishlistId, itemId),
        onSuccess: () => {
            qc.invalidateQueries({queryKey: ['wishItems', wishlistId]})
        },
    })
}

export function useDeleteWishItem(wishlistId: string) {
    const qc = useQueryClient()
    return useMutation({
        mutationFn: (itemId: string) => wishitemApi.delete(wishlistId, itemId),
        onSuccess: () => {
            qc.invalidateQueries({queryKey: ['wishItems', wishlistId]})
        },
    })
}
