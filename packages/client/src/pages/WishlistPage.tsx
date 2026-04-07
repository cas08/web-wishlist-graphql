import {useState} from 'react'
import {useParams, useNavigate} from 'react-router-dom'
import {
    Container,
    Title,
    Text,
    Loader,
    Center,
    Badge,
    Group,
    Card,
    Button,
    TextInput,
    Textarea,
    Checkbox,
    Modal,
} from '@mantine/core'
import {useDisclosure} from '@mantine/hooks'
import {notifications} from '@mantine/notifications'
import {useWishlist, useUpdateWishlist, useDeleteWishlist} from '@/hooks/useWishlists'
import {
    useWishItems,
    useCreateWishItem,
    useUpdateWishItem,
    useToggleWishItem,
    useDeleteWishItem
} from '@/hooks/useWishItems'
import {useWishlistRealtime} from '@/hooks/useRealtime'
import {useAuthStore} from '@/stores/auth.store'
import {WishItemList} from '@/components/wishitem/WishItemList'
import {WishItemForm} from '@/components/wishitem/WishItemForm'
import {WishlistForm} from '@/components/wishlist/WishlistForm'
import {reservationApi} from '@/api/reservation.api'
import {adminApi} from '@/api/admin.api'
import type {WishItem, CreateWishItemInput, CreateWishlistInput} from '@resource-center/shared'

export function WishlistPage() {
    const {id} = useParams<{ id: string }>()
    const wishlistId = id!
    const navigate = useNavigate()
    const {data: wishlist, isLoading: wlLoading} = useWishlist(wishlistId)
    const {data: items, isLoading: itemsLoading} = useWishItems(wishlistId)
    const createItem = useCreateWishItem(wishlistId)
    const updateItem = useUpdateWishItem(wishlistId)
    const toggleItem = useToggleWishItem(wishlistId)
    const deleteItem = useDeleteWishItem(wishlistId)
    const updateWishlist = useUpdateWishlist()
    const deleteWishlist = useDeleteWishlist()
    const user = useAuthStore((s) => s.user)
    const isOwner = user?.id === wishlist?.user_id
    const isAdmin = user?.role === 'admin'

    useWishlistRealtime(wishlistId)

    const [showItemForm, setShowItemForm] = useState(false)
    const [showEditForm, setShowEditForm] = useState(false)

    // Edit item modal
    const [editItemOpened, {open: openEditItem, close: closeEditItem}] = useDisclosure(false)
    const [editingItem, setEditingItem] = useState<WishItem | null>(null)

    // Reserve modal
    const [reserveOpened, {open: openReserve, close: closeReserve}] = useDisclosure(false)
    const [reserveItemId, setReserveItemId] = useState('')
    const [reserverName, setReserverName] = useState('')
    const [reserveNote, setReserveNote] = useState('')
    const [reserveAnonymous, setReserveAnonymous] = useState(false)
    const [reserveLoading, setReserveLoading] = useState(false)

    // Delete wishlist confirmation
    const [deleteWlOpened, {open: openDeleteWl, close: closeDeleteWl}] = useDisclosure(false)

    // Delete item confirmation
    const [deleteItemOpened, {open: openDeleteItem, close: closeDeleteItem}] = useDisclosure(false)
    const [deleteItemId, setDeleteItemId] = useState('')
    const [deleteItemTitle, setDeleteItemTitle] = useState('')

    const handleCreateItem = async (input: CreateWishItemInput) => {
        try {
            await createItem.mutateAsync(input)
            setShowItemForm(false)
            notifications.show({title: 'Success', message: 'Item added', color: 'green'})
        } catch {
            notifications.show({title: 'Error', message: 'Failed to add item', color: 'red'})
        }
    }

    const handleEditItem = (item: WishItem) => {
        setEditingItem(item)
        openEditItem()
    }

    const handleUpdateItem = async (input: CreateWishItemInput) => {
        if (!editingItem) return
        try {
            await updateItem.mutateAsync({itemId: editingItem.id, input})
            closeEditItem()
            setEditingItem(null)
            notifications.show({title: 'Success', message: 'Item updated', color: 'green'})
        } catch {
            notifications.show({title: 'Error', message: 'Failed to update item', color: 'red'})
        }
    }

    const handleUpdateWishlist = async (input: CreateWishlistInput) => {
        try {
            await updateWishlist.mutateAsync({id: wishlistId, input})
            setShowEditForm(false)
            notifications.show({title: 'Success', message: 'Wishlist updated', color: 'green'})
        } catch {
            notifications.show({title: 'Error', message: 'Failed to update wishlist', color: 'red'})
        }
    }

    const confirmDeleteWishlist = async () => {
        try {
            await deleteWishlist.mutateAsync(wishlistId)
            notifications.show({title: 'Success', message: 'Wishlist deleted', color: 'green'})
            navigate('/my-wishlists')
        } catch {
            notifications.show({title: 'Error', message: 'Failed to delete wishlist', color: 'red'})
        } finally {
            closeDeleteWl()
        }
    }

    const handleDeleteItemClick = (itemId: string) => {
        const item = items?.find((i) => i.id === itemId)
        setDeleteItemId(itemId)
        setDeleteItemTitle(item?.title ?? 'this item')
        openDeleteItem()
    }

    const confirmDeleteItem = async () => {
        try {
            await deleteItem.mutateAsync(deleteItemId)
            notifications.show({title: 'Success', message: 'Item deleted', color: 'green'})
        } catch {
            notifications.show({title: 'Error', message: 'Failed to delete item', color: 'red'})
        } finally {
            closeDeleteItem()
            setDeleteItemId('')
        }
    }

    const handleCancel = async (itemId: string) => {
        try {
            if (isAdmin && user?.id !== items?.find((i) => i.id === itemId)?.reserver_id) {
                await adminApi.cancelReservation(itemId)
            } else {
                await reservationApi.cancel(itemId)
            }
            notifications.show({title: 'Success', message: 'Reservation cancelled', color: 'green'})
        } catch {
            notifications.show({title: 'Error', message: 'Failed to cancel reservation', color: 'red'})
        }
    }

    const handleReserve = (itemId: string) => {
        setReserveItemId(itemId)
        setReserverName(user?.full_name ?? '')
        setReserveNote('')
        setReserveAnonymous(false)
        openReserve()
    }

    const submitReservation = async () => {
        setReserveLoading(true)
        try {
            await reservationApi.reserve(reserveItemId, {
                reserver_name: reserverName,
                note: reserveNote || undefined,
                is_anonymous: reserveAnonymous,
            })
            notifications.show({title: 'Success', message: 'Item reserved!', color: 'green'})
            closeReserve()
            setReserverName('')
            setReserveNote('')
            setReserveAnonymous(false)
        } catch {
            notifications.show({title: 'Error', message: 'Failed to reserve', color: 'red'})
        } finally {
            setReserveLoading(false)
        }
    }

    if (wlLoading || itemsLoading) {
        return (
            <Center py="xl">
                <Loader/>
            </Center>
        )
    }

    if (!wishlist) {
        return (
            <Container size="lg">
                <Text c="dimmed" ta="center" py="xl">
                    Wishlist not found
                </Text>
            </Container>
        )
    }

    return (
        <Container size="lg">
            <Group justify="space-between" mb="lg">
                <div>
                    <Title order={1}>{wishlist.title}</Title>
                    <Group gap="xs" mt="xs">
                        {wishlist.occasion && <Badge variant="light">{wishlist.occasion}</Badge>}
                        {wishlist.event_date && (
                            <Text size="sm" c="dimmed">
                                Event: {new Date(wishlist.event_date).toLocaleDateString()}
                            </Text>
                        )}
                    </Group>
                    {wishlist.description && (
                        <Text c="dimmed" mt="xs">
                            {wishlist.description}
                        </Text>
                    )}
                </div>
                {isOwner && (
                    <Group gap="xs">
                        <Button variant="light" onClick={() => {
                            setShowEditForm(!showEditForm);
                            setShowItemForm(false)
                        }}>
                            {showEditForm ? 'Cancel Edit' : 'Edit Wishlist'}
                        </Button>
                        <Button color="red" variant="light" onClick={openDeleteWl}>
                            Delete Wishlist
                        </Button>
                        <Button onClick={() => {
                            setShowItemForm(!showItemForm);
                            setShowEditForm(false)
                        }}>
                            {showItemForm ? 'Cancel' : 'Add Item'}
                        </Button>
                    </Group>
                )}
            </Group>

            {showEditForm && (
                <Card withBorder mb="lg" p="lg">
                    <WishlistForm
                        onSubmit={handleUpdateWishlist}
                        loading={updateWishlist.isPending}
                        initialValues={{
                            title: wishlist.title,
                            description: wishlist.description ?? '',
                            occasion: wishlist.occasion ?? '',
                            is_public: wishlist.is_public,
                            event_date: wishlist.event_date ?? '',
                        }}
                    />
                </Card>
            )}

            {showItemForm && (
                <Card withBorder mb="lg" p="lg">
                    <WishItemForm onSubmit={handleCreateItem} loading={createItem.isPending}/>
                </Card>
            )}

            <WishItemList
                items={items ?? []}
                isOwner={isOwner}
                currentUserId={user?.id}
                isAdmin={isAdmin}
                onToggle={(itemId) => toggleItem.mutateAsync(itemId).then(() => {})}
                onDelete={handleDeleteItemClick}
                onReserve={handleReserve}
                onCancel={handleCancel}
                onEdit={handleEditItem}
            />


            {/* Edit item modal */}
            <Modal opened={editItemOpened} onClose={closeEditItem} title="Edit Item" size="lg" centered>
                {editingItem && (
                    <WishItemForm
                        onSubmit={handleUpdateItem}
                        loading={updateItem.isPending}
                        initialValues={{
                            title: editingItem.title,
                            description: editingItem.description ?? '',
                            url: editingItem.url ?? '',
                            image_url: editingItem.image_url ?? '',
                            price: editingItem.price,
                            currency: editingItem.currency,
                            category: editingItem.category ?? '',
                            priority: editingItem.priority,
                        }}
                    />
                )}
            </Modal>


            {/* Delete wishlist confirmation */}
            <Modal opened={deleteWlOpened} onClose={closeDeleteWl} title="Delete Wishlist" centered>
                <Text mb="lg">
                    Are you sure you want to delete <strong>{wishlist.title}</strong>? This will also delete all items
                    in this wishlist. This action cannot be undone.
                </Text>
                <Group justify="flex-end">
                    <Button variant="default" onClick={closeDeleteWl}>Cancel</Button>
                    <Button color="red" onClick={confirmDeleteWishlist} loading={deleteWishlist.isPending}>
                        Delete
                    </Button>
                </Group>
            </Modal>


            {/* Delete item confirmation */}
            <Modal opened={deleteItemOpened} onClose={closeDeleteItem} title="Delete Item" centered>
                <Text mb="lg">
                    Are you sure you want to delete <strong>{deleteItemTitle}</strong>? This action cannot be undone.
                </Text>
                <Group justify="flex-end">
                    <Button variant="default" onClick={closeDeleteItem}>Cancel</Button>
                    <Button color="red" onClick={confirmDeleteItem} loading={deleteItem.isPending}>
                        Delete
                    </Button>
                </Group>
            </Modal>

            {/* Reserve modal */}
            <Modal opened={reserveOpened} onClose={closeReserve} title="Reserve Item" centered>
                <TextInput
                    label="Your name"
                    placeholder="Enter your name"
                    required
                    value={reserverName}
                    onChange={(e) => setReserverName(e.currentTarget.value)}
                    disabled={!!user}
                    mb="sm"
                />
                <Textarea
                    label="Comment"
                    placeholder="Leave a note for the wishlist owner (optional)"
                    value={reserveNote}
                    onChange={(e) => setReserveNote(e.currentTarget.value)}
                    mb="sm"
                />
                <Checkbox
                    label="Reserve anonymously (your name won't be visible to the wishlist owner)"
                    checked={reserveAnonymous}
                    onChange={(e) => setReserveAnonymous(e.currentTarget.checked)}
                    mb="md"
                />
                <Button
                    fullWidth
                    onClick={submitReservation}
                    loading={reserveLoading}
                    disabled={!reserverName.trim()}
                >
                    Reserve
                </Button>
            </Modal>
        </Container>
    )
}
