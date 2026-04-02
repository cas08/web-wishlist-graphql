import {Stack, Text} from '@mantine/core'
import type {WishItem} from '@resource-center/shared'
import {WishItemCard} from './WishItemCard'

interface Props {
    items: WishItem[]
    isOwner: boolean
    currentUserId?: string
    isAdmin?: boolean
    onToggle: (id: string) => Promise<void>
    onDelete: (id: string) => void
    onReserve: (id: string) => void
    onCancel: (id: string) => Promise<void>
    onEdit: (item: WishItem) => void
}

export function WishItemList({items, isOwner, currentUserId, isAdmin, onToggle, onDelete, onReserve, onCancel, onEdit}: Props) {
    const visibleItems = isOwner ? items : items.filter((item) => item.is_active)

    if (visibleItems.length === 0) {
        return (
            <Text c="dimmed" ta="center" py="xl">
                No items in this wishlist
            </Text>
        )
    }

    return (
        <Stack>
            {visibleItems.map((item) => (
                <WishItemCard
                    key={item.id}
                    item={item}
                    isOwner={isOwner}
                    currentUserId={currentUserId}
                    isAdmin={isAdmin}
                    onToggle={onToggle}
                    onDelete={onDelete}
                    onReserve={onReserve}
                    onCancel={onCancel}
                    onEdit={onEdit}
                />
            ))}
        </Stack>
    )
}
