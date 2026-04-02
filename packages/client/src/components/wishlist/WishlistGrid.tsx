import { SimpleGrid } from '@mantine/core'
import type { Wishlist } from '@resource-center/shared'
import { WishlistCard } from './WishlistCard'

interface Props {
  wishlists: Wishlist[]
}

export function WishlistGrid({ wishlists }: Props) {
  return (
    <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="md">
      {wishlists.map((wl) => (
        <WishlistCard key={wl.id} wishlist={wl} />
      ))}
    </SimpleGrid>
  )
}
