import {TextInput, Textarea, Checkbox, Button, Stack} from '@mantine/core'
import {useForm} from '@mantine/form'
import {zodResolver} from 'mantine-form-zod-resolver'
import {CreateWishlistSchema, type CreateWishlistInput} from '@resource-center/shared'

interface Props {
    onSubmit: (input: CreateWishlistInput) => void
    loading?: boolean
    initialValues?: Partial<CreateWishlistInput>
}

export function WishlistForm({onSubmit, loading, initialValues}: Props) {
    const isEdit = !!initialValues

    const form = useForm<CreateWishlistInput>({
        initialValues: {
            title: initialValues?.title ?? '',
            description: initialValues?.description ?? '',
            occasion: initialValues?.occasion ?? '',
            is_public: initialValues?.is_public ?? true,
            event_date: initialValues?.event_date ?? '',
        },
        validate: zodResolver(CreateWishlistSchema),
    })

    return (
        <form onSubmit={form.onSubmit(onSubmit)}>
            <Stack>
                <TextInput label="Title" required {...form.getInputProps('title')} />
                <Textarea label="Description" {...form.getInputProps('description')} />
                <TextInput label="Occasion" placeholder="e.g. Birthday, Wedding" {...form.getInputProps('occasion')} />
                <TextInput label="Event date" type="date" {...form.getInputProps('event_date')} />
                <Checkbox label="Public" {...form.getInputProps('is_public', {type: 'checkbox'})} />
                <Button type="submit" loading={loading}>
                    {isEdit ? 'Save Changes' : 'Create Wishlist'}
                </Button>
            </Stack>
        </form>
    )
}
