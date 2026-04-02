import {useState} from 'react'
import {TextInput, Table, Badge, ActionIcon, Group, Loader, Center, Title} from '@mantine/core'
import {IconSearch, IconToggleLeft, IconToggleRight, IconTrash} from '@tabler/icons-react'
import {useQuery, useMutation, useQueryClient} from '@tanstack/react-query'
import {adminApi} from '@/api/admin.api'

export function AdminWishlists() {
    const [search, setSearch] = useState('')
    const queryClient = useQueryClient()

    const {data: wishlists, isLoading} = useQuery({
        queryKey: ['admin', 'wishlists', search],
        queryFn: () => adminApi.getWishlists(search || undefined),
    })

    const toggleMutation = useMutation({
        mutationFn: (id: string) => adminApi.toggleWishlist(id),
        onSuccess: () => queryClient.invalidateQueries({queryKey: ['admin', 'wishlists']}),
    })

    const deleteMutation = useMutation({
        mutationFn: (id: string) => adminApi.deleteWishlist(id),
        onSuccess: () => queryClient.invalidateQueries({queryKey: ['admin', 'wishlists']}),
    })

    return (
        <>
            <Title order={2} mb="md">
                Wishlists
            </Title>
            <TextInput
                placeholder="Search wishlists..."
                leftSection={<IconSearch size={16}/>}
                value={search}
                onChange={(e) => setSearch(e.currentTarget.value)}
                mb="md"
            />

            {isLoading ? (
                <Center py="xl">
                    <Loader/>
                </Center>
            ) : (
                <Table striped highlightOnHover>
                    <Table.Thead>
                        <Table.Tr>
                            <Table.Th>Title</Table.Th>
                            <Table.Th>Occasion</Table.Th>
                            <Table.Th>Public</Table.Th>
                            <Table.Th>Status</Table.Th>
                            <Table.Th>Actions</Table.Th>
                        </Table.Tr>
                    </Table.Thead>
                    <Table.Tbody>
                        {wishlists?.map((wl) => (
                            <Table.Tr key={wl.id}>
                                <Table.Td>{wl.title}</Table.Td>
                                <Table.Td>{wl.occasion ?? '-'}</Table.Td>
                                <Table.Td>
                                    <Badge color={wl.is_public ? 'blue' : 'gray'}>
                                        {wl.is_public ? 'Yes' : 'No'}
                                    </Badge>
                                </Table.Td>
                                <Table.Td>
                                    <Badge color={wl.is_active ? 'green' : 'gray'}>
                                        {wl.is_active ? 'Active' : 'Inactive'}
                                    </Badge>
                                </Table.Td>
                                <Table.Td>
                                    <Group gap="xs">
                                        <ActionIcon
                                            variant="light"
                                            color={wl.is_active ? 'yellow' : 'green'}
                                            onClick={() => toggleMutation.mutate(wl.id)}
                                        >
                                            {wl.is_active ? <IconToggleRight size={18}/> : <IconToggleLeft size={18}/>}
                                        </ActionIcon>
                                        <ActionIcon
                                            variant="light"
                                            color="red"
                                            onClick={() => deleteMutation.mutate(wl.id)}
                                        >
                                            <IconTrash size={18}/>
                                        </ActionIcon>
                                    </Group>
                                </Table.Td>
                            </Table.Tr>
                        ))}
                    </Table.Tbody>
                </Table>
            )}
        </>
    )
}
