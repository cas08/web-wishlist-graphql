import {useEffect} from 'react'
import {useQueryClient} from '@tanstack/react-query'
import {createClient} from '@supabase/supabase-js'

const supabase = createClient(
    import.meta.env.VITE_SUPABASE_URL,
    import.meta.env.VITE_SUPABASE_ANON_KEY,
)

export function useWishlistRealtime(wishlistId: string) {
    const queryClient = useQueryClient()

    useEffect(() => {
        if (!wishlistId) return

        const channel = supabase
            .channel(`wishlist-${wishlistId}`)
            .on(
                'postgres_changes',
                {
                    event: '*',
                    schema: 'public',
                    table: 'wish_items',
                    filter: `wishlist_id=eq.${wishlistId}`,
                },
                () => {
                    queryClient.invalidateQueries({queryKey: ['wishItems', wishlistId]})
                },
            )
            .subscribe()

        return () => {
            supabase.removeChannel(channel)
        }
    }, [wishlistId, queryClient])
}

export function useWishlistsRealtime() {
    const queryClient = useQueryClient()

    useEffect(() => {
        const channel = supabase
            .channel('wishlists-global')
            .on(
                'postgres_changes',
                {event: '*', schema: 'public', table: 'wishlists'},
                () => {
                    queryClient.invalidateQueries({queryKey: ['wishlists']})
                },
            )
            .subscribe()

        return () => {
            supabase.removeChannel(channel)
        }
    }, [queryClient])
}
