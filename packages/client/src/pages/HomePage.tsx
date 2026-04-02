import {useState} from 'react'
import {Container, Title, TextInput, Loader, Center, Text} from '@mantine/core'
import {IconSearch} from '@tabler/icons-react'
import {useWishlists} from '@/hooks/useWishlists'
import {WishlistGrid} from '@/components/wishlist/WishlistGrid'
import {useWishlistsRealtime} from '@/hooks/useRealtime'

export function HomePage() {
    const [search, setSearch] = useState('')
    const {data: wishlists, isLoading} = useWishlists(search || undefined)
    useWishlistsRealtime()

    return (
        <Container size="lg">
            <Title order={1} mb="lg">
                Public Wishlists
            </Title>

            <TextInput
                placeholder="Search wishlists..."
                leftSection={<IconSearch size={16}/>}
                value={search}
                onChange={(e) => setSearch(e.currentTarget.value)}
                mb="lg"
            />

            {isLoading ? (
                <Center py="xl">
                    <Loader/>
                </Center>
            ) : wishlists && wishlists.length > 0 ? (
                <WishlistGrid wishlists={wishlists}/>
            ) : (
                <Text c="dimmed" ta="center" py="xl">
                    No wishlists found
                </Text>
            )}
        </Container>
    )
}
