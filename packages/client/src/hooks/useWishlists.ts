import {useQuery, useMutation, useQueryClient} from '@tanstack/react-query'
import {wishlistApi} from '@/api/wishlist.api'
import type {CreateWishlistInput, UpdateWishlistInput} from '@resource-center/shared'

export function useWishlists(search?: string) {
    return useQuery({
        queryKey: ['wishlists', search],
        queryFn: () => wishlistApi.getAll({search}),
    })
}

export function useMyWishlists() {
    return useQuery({
        queryKey: ['wishlists', 'my'],
        queryFn: () => wishlistApi.getMy(),
    })
}

export function useWishlist(id: string) {
    return useQuery({
        queryKey: ['wishlist', id],
        queryFn: () => wishlistApi.getById(id),
        enabled: !!id,
    })
}

export function useCreateWishlist() {
    const qc = useQueryClient()
    return useMutation({
        mutationFn: (input: CreateWishlistInput) => wishlistApi.create(input),
        onSuccess: () => {
            qc.invalidateQueries({queryKey: ['wishlists']})
        },
    })
}

export function useUpdateWishlist() {
    const qc = useQueryClient()
    return useMutation({
        mutationFn: ({id, input}: { id: string; input: UpdateWishlistInput }) =>
            wishlistApi.update(id, input),
        onSuccess: (_data, {id}) => {
            qc.invalidateQueries({queryKey: ['wishlists']})
            qc.invalidateQueries({queryKey: ['wishlist', id]})
        },
    })
}

export function useToggleWishlist() {
    const qc = useQueryClient()
    return useMutation({
        mutationFn: (id: string) => wishlistApi.toggle(id),
        onSuccess: () => {
            qc.invalidateQueries({queryKey: ['wishlists']})
        },
    })
}

export function useDeleteWishlist() {
    const qc = useQueryClient()
    return useMutation({
        mutationFn: (id: string) => wishlistApi.delete(id),
        onSuccess: () => {
            qc.invalidateQueries({queryKey: ['wishlists']})
        },
    })
}
