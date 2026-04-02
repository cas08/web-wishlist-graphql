import {useState} from 'react'
import {TextInput, Table, Badge, ActionIcon, Loader, Center, Title} from '@mantine/core'
import {IconSearch, IconToggleLeft, IconToggleRight} from '@tabler/icons-react'
import {useQuery, useMutation, useQueryClient} from '@tanstack/react-query'
import {adminApi} from '@/api/admin.api'

export function AdminUsers() {
    const [search, setSearch] = useState('')
    const queryClient = useQueryClient()

    const {data: users, isLoading} = useQuery({
        queryKey: ['admin', 'users', search],
        queryFn: () => adminApi.getUsers(search || undefined),
    })

    const toggleMutation = useMutation({
        mutationFn: (id: string) => adminApi.toggleUser(id),
        onSuccess: () => queryClient.invalidateQueries({queryKey: ['admin', 'users']}),
    })

    return (
        <>
            <Title order={2} mb="md">
                Users
            </Title>
            <TextInput
                placeholder="Search users..."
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
                            <Table.Th>Name</Table.Th>
                            <Table.Th>Email</Table.Th>
                            <Table.Th>Role</Table.Th>
                            <Table.Th>Status</Table.Th>
                            <Table.Th>Email Verified</Table.Th>
                            <Table.Th>Actions</Table.Th>
                        </Table.Tr>
                    </Table.Thead>
                    <Table.Tbody>
                        {users?.map((user) => (
                            <Table.Tr key={user.id}>
                                <Table.Td>{user.full_name}</Table.Td>
                                <Table.Td>{user.email}</Table.Td>
                                <Table.Td>
                                    <Badge color={user.role === 'admin' ? 'violet' : 'blue'}>{user.role}</Badge>
                                </Table.Td>
                                <Table.Td>
                                    <Badge color={user.is_active ? 'green' : 'gray'}>
                                        {user.is_active ? 'Active' : 'Inactive'}
                                    </Badge>
                                </Table.Td>
                                <Table.Td>
                                    <Badge color={user.email_confirmed ? 'green' : 'yellow'}>
                                        {user.email_confirmed ? 'Yes' : 'No'}
                                    </Badge>
                                </Table.Td>
                                <Table.Td>
                                    <ActionIcon
                                        variant="light"
                                        color={user.is_active ? 'yellow' : 'green'}
                                        onClick={() => toggleMutation.mutate(user.id)}
                                    >
                                        {user.is_active ? <IconToggleRight size={18}/> : <IconToggleLeft size={18}/>}
                                    </ActionIcon>
                                </Table.Td>
                            </Table.Tr>
                        ))}
                    </Table.Tbody>
                </Table>
            )}
        </>
    )
}
