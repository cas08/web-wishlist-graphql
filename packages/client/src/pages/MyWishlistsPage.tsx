import {useState} from 'react'
import {
    Container,
    Title,
    Button,
    Group,
    Loader,
    Center,
    Text,
    Badge,
    Card,
    Stack,
    ActionIcon,
    Modal
} from '@mantine/core'
import {useDisclosure} from '@mantine/hooks'
import {notifications} from '@mantine/notifications'
import {IconTrash, IconToggleLeft, IconToggleRight, IconEdit} from '@tabler/icons-react'
import {Link} from 'react-router-dom'
import {
    useMyWishlists,
    useCreateWishlist,
    useUpdateWishlist,
    useToggleWishlist,
    useDeleteWishlist
} from '@/hooks/useWishlists'
import {WishlistForm} from '@/components/wishlist/WishlistForm'
import type {CreateWishlistInput, Wishlist} from '@resource-center/shared'

export function MyWishlistsPage() {
    const {data: wishlists, isLoading} = useMyWishlists()
    const createMutation = useCreateWishlist()
    const updateMutation = useUpdateWishlist()
    const toggleMutation = useToggleWishlist()
    const deleteMutation = useDeleteWishlist()
    const [showForm, setShowForm] = useState(false)
    const [editingWishlist, setEditingWishlist] = useState<Wishlist | null>(null)
    const [deleteTarget, setDeleteTarget] = useState<Wishlist | null>(null)
    const [deleteOpened, {open: openDelete, close: closeDelete}] = useDisclosure(false)

    const handleCreate = async (input: CreateWishlistInput) => {
        try {
            await createMutation.mutateAsync(input)
            setShowForm(false)
            notifications.show({title: 'Success', message: 'Wishlist created', color: 'green'})
        } catch {
            notifications.show({title: 'Error', message: 'Failed to create wishlist', color: 'red'})
        }
    }

    const handleUpdate = async (input: CreateWishlistInput) => {
        if (!editingWishlist) return
        try {
            await updateMutation.mutateAsync({id: editingWishlist.id, input})
            setEditingWishlist(null)
            notifications.show({title: 'Success', message: 'Wishlist updated', color: 'green'})
        } catch {
            notifications.show({title: 'Error', message: 'Failed to update wishlist', color: 'red'})
        }
    }

    const handleDeleteClick = (wl: Wishlist) => {
        setDeleteTarget(wl)
        openDelete()
    }

    const confirmDelete = async () => {
        if (!deleteTarget) return
        try {
            await deleteMutation.mutateAsync(deleteTarget.id)
            notifications.show({title: 'Success', message: 'Wishlist deleted', color: 'green'})
        } catch {
            notifications.show({title: 'Error', message: 'Failed to delete wishlist', color: 'red'})
        } finally {
            closeDelete()
            setDeleteTarget(null)
        }
    }

    const startEdit = (wl: Wishlist) => {
        setShowForm(false)
        setEditingWishlist(wl)
    }

    const cancelEdit = () => {
        setEditingWishlist(null)
    }

    return (
        <Container size="lg">
            <Group justify="space-between" mb="lg">
                <Title order={1}>My Wishlists</Title>
                <Button onClick={() => {
                    setEditingWishlist(null);
                    setShowForm(!showForm)
                }}>
                    {showForm ? 'Cancel' : 'New Wishlist'}
                </Button>
            </Group>

            {showForm && (
                <Card withBorder mb="lg" p="lg">
                    <WishlistForm onSubmit={handleCreate} loading={createMutation.isPending}/>
                </Card>
            )}

            {isLoading ? (
                <Center py="xl">
                    <Loader/>
                </Center>
            ) : wishlists && wishlists.length > 0 ? (
                <Stack>
                    {wishlists.map((wl) => (
                        <Card key={wl.id} withBorder padding="md">
                            {editingWishlist?.id === wl.id ? (
                                <>
                                    <Group justify="space-between" mb="sm">
                                        <Text fw={600}>Edit Wishlist</Text>
                                        <Button variant="subtle" size="xs" onClick={cancelEdit}>Cancel</Button>
                                    </Group>
                                    <WishlistForm
                                        onSubmit={handleUpdate}
                                        loading={updateMutation.isPending}
                                        initialValues={{
                                            title: wl.title,
                                            description: wl.description ?? '',
                                            occasion: wl.occasion ?? '',
                                            is_public: wl.is_public,
                                            event_date: wl.event_date ?? '',
                                        }}
                                    />
                                </>
                            ) : (
                                <Group justify="space-between">
                                    <div>
                                        <Group gap="xs">
                                            <Text
                                                component={Link}
                                                to={`/wishlists/${wl.id}`}
                                                fw={600}
                                                style={{textDecoration: 'none'}}
                                            >
                                                {wl.title}
                                            </Text>
                                            {wl.occasion && <Badge variant="light">{wl.occasion}</Badge>}
                                            <Badge color={wl.is_active ? 'green' : 'gray'}>
                                                {wl.is_active ? 'Active' : 'Inactive'}
                                            </Badge>
                                        </Group>
                                        {wl.description && (
                                            <Text size="sm" c="dimmed" mt={4}>
                                                {wl.description}
                                            </Text>
                                        )}
                                    </div>
                                    <Group gap="xs">
                                        <ActionIcon
                                            variant="light"
                                            color="blue"
                                            onClick={() => startEdit(wl)}
                                        >
                                            <IconEdit size={18}/>
                                        </ActionIcon>
                                        <ActionIcon
                                            variant="light"
                                            color={wl.is_active ? 'green' : 'yellow'}
                                            onClick={() => toggleMutation.mutate(wl.id)}
                                        >
                                            {wl.is_active ? <IconToggleRight size={18}/> : <IconToggleLeft size={18}/>}
                                        </ActionIcon>
                                        <ActionIcon
                                            variant="light"
                                            color="red"
                                            onClick={() => handleDeleteClick(wl)}
                                        >
                                            <IconTrash size={18}/>
                                        </ActionIcon>
                                    </Group>
                                </Group>
                            )}
                        </Card>
                    ))}
                </Stack>
            ) : (
                <Text c="dimmed" ta="center" py="xl">
                    You don&apos;t have any wishlists yet
                </Text>
            )}

            <Modal opened={deleteOpened} onClose={closeDelete} title="Delete Wishlist" centered>
                <Text mb="lg">
                    Are you sure you want to delete <strong>{deleteTarget?.title}</strong>? This will also delete all
                    items in this wishlist. This action cannot be undone.
                </Text>
                <Group justify="flex-end">
                    <Button variant="default" onClick={closeDelete}>Cancel</Button>
                    <Button color="red" onClick={confirmDelete} loading={deleteMutation.isPending}>
                        Delete
                    </Button>
                </Group>
            </Modal>
        </Container>
    )
}
