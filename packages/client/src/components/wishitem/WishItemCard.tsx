import {useState} from 'react'
import {Card, Text, Badge, Group, Button, ActionIcon, Anchor, Image} from '@mantine/core'
import {IconTrash, IconToggleLeft, IconToggleRight, IconExternalLink, IconEdit, IconX} from '@tabler/icons-react'
import type {WishItem} from '@resource-center/shared'

const priorityColor: Record<string, string> = {
    low: 'blue',
    medium: 'yellow',
    high: 'red',
}

const statusColor: Record<string, string> = {
    free: 'green',
    reserved: 'orange',
    bought: 'gray',
}

interface Props {
    item: WishItem
    isOwner: boolean
    currentUserId?: string
    isAdmin?: boolean
    onToggle: (id: string) => Promise<void>
    onDelete: (id: string) => void
    onReserve: (id: string) => void
    onCancel: (id: string) => Promise<void>
    onEdit: (item: WishItem) => void
}

export function WishItemCard({item, isOwner, currentUserId, isAdmin, onToggle, onDelete, onReserve, onCancel, onEdit}: Props) {
    const [toggling, setToggling] = useState(false)
    const [cancelling, setCancelling] = useState(false)

    const canCancel = item.status === 'reserved' && (
        (currentUserId && item.reserver_id === currentUserId) || isAdmin
    )

    const handleToggle = async () => {
        setToggling(true)
        try {
            await onToggle(item.id)
        } finally {
            setToggling(false)
        }
    }

    const handleCancel = async () => {
        setCancelling(true)
        try {
            await onCancel(item.id)
        } finally {
            setCancelling(false)
        }
    }

    return (
        <Card withBorder padding="md" style={!item.is_active ? {opacity: 0.5} : undefined}>
            <Group justify="space-between" mb="xs">
                <Group gap="xs">
                    <Text fw={600}>{item.title}</Text>
                    <Badge color={priorityColor[item.priority]} size="sm">
                        {item.priority}
                    </Badge>
                    <Badge color={statusColor[item.status]} size="sm">
                        {item.status}
                    </Badge>
                </Group>
                {isOwner && (
                    <Group gap="xs">
                        <ActionIcon variant="light" color="blue" onClick={() => onEdit(item)}>
                            <IconEdit size={18}/>
                        </ActionIcon>
                        <ActionIcon
                            variant="light"
                            color={item.is_active ? 'green' : 'yellow'}
                            loading={toggling}
                            disabled={toggling}
                            onClick={handleToggle}
                        >
                            {item.is_active ? <IconToggleRight size={18}/> : <IconToggleLeft size={18}/>}
                        </ActionIcon>
                        <ActionIcon variant="light" color="red" onClick={() => onDelete(item.id)}>
                            <IconTrash size={18}/>
                        </ActionIcon>
                    </Group>
                )}
            </Group>

            {item.image_url && (
                <Image src={item.image_url} alt={item.title} h={160} fit="contain" mb="xs" radius="sm"/>
            )}

            {item.description && (
                <Text size="sm" c="dimmed" mb="xs">
                    {item.description}
                </Text>
            )}

            <Group gap="md">
                {item.price != null && (
                    <Text size="sm" fw={500}>
                        {item.price} {item.currency}
                    </Text>
                )}
                {item.url && (
                    <Anchor href={item.url} target="_blank" size="sm">
                        <Group gap={4}>
                            <IconExternalLink size={14}/>
                            Link
                        </Group>
                    </Anchor>
                )}
            </Group>

            <Group gap="xs" mt="sm">
                {!isOwner && item.status === 'free' && (
                    <Button variant="light" size="xs" onClick={() => onReserve(item.id)}>
                        Reserve
                    </Button>
                )}
                {canCancel && (
                    <Button
                        variant="light"
                        color="red"
                        size="xs"
                        leftSection={<IconX size={14}/>}
                        loading={cancelling}
                        disabled={cancelling}
                        onClick={handleCancel}
                    >
                        Cancel reservation
                    </Button>
                )}
            </Group>
        </Card>
    )
}
