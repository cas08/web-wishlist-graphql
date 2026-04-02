import {Card, Text, Badge, Group} from '@mantine/core'
import {Link} from 'react-router-dom'
import type {Wishlist} from '@resource-center/shared'

interface Props {
    wishlist: Wishlist
}

export function WishlistCard({wishlist}: Props) {
    return (
        <Card
            withBorder
            padding="lg"
            component={Link}
            to={`/wishlists/${wishlist.id}`}
            style={{textDecoration: 'none', cursor: 'pointer'}}
        >
            <Group justify="space-between" mb="xs">
                <Text fw={600} lineClamp={1}>
                    {wishlist.title}
                </Text>
                {wishlist.occasion && (
                    <Badge variant="light" size="sm">
                        {wishlist.occasion}
                    </Badge>
                )}
            </Group>

            {wishlist.description && (
                <Text size="sm" c="dimmed" lineClamp={2}>
                    {wishlist.description}
                </Text>
            )}

            <Group justify="space-between" mt="md">
                {wishlist.event_date && (
                    <Text size="xs" c="dimmed">
                        {new Date(wishlist.event_date).toLocaleDateString()}
                    </Text>
                )}
                <Badge color={wishlist.is_active ? 'green' : 'gray'} size="sm">
                    {wishlist.is_active ? 'Active' : 'Inactive'}
                </Badge>
            </Group>
        </Card>
    )
}
