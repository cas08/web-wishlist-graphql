import {TextInput, Textarea, NumberInput, Select, Button, Stack} from '@mantine/core'
import {useForm} from '@mantine/form'
import type {CreateWishItemInput} from '@resource-center/shared'

interface Props {
    onSubmit: (input: CreateWishItemInput) => void
    loading?: boolean
    initialValues?: CreateWishItemInput
}

const currencyOptions = [
    {value: 'USD', label: 'USD ($)'},
    {value: 'EUR', label: 'EUR (€)'},
    {value: 'UAH', label: 'UAH (₴)'},
    {value: 'GBP', label: 'GBP (£)'},
    {value: 'PLN', label: 'PLN (zł)'},
]

export function WishItemForm({onSubmit, loading, initialValues}: Props) {
    const isEdit = !!initialValues

    const form = useForm<CreateWishItemInput>({
        initialValues: initialValues ?? {
            title: '',
            description: '',
            url: '',
            image_url: '',
            price: undefined,
            currency: 'USD',
            category: '',
            priority: 'medium',
        },
    })

    return (
        <form onSubmit={form.onSubmit(onSubmit)}>
            <Stack>
                <TextInput label="Title" required {...form.getInputProps('title')} />
                <Textarea label="Description" {...form.getInputProps('description')} />
                <TextInput label="URL" placeholder="https://..." {...form.getInputProps('url')} />
                <TextInput label="Image URL" placeholder="https://..." {...form.getInputProps('image_url')} />
                <NumberInput label="Price" min={0} decimalScale={2} {...form.getInputProps('price')} />
                <Select
                    label="Currency"
                    data={currencyOptions}
                    {...form.getInputProps('currency')}
                />
                <TextInput label="Category" {...form.getInputProps('category')} />
                <Select
                    label="Priority"
                    data={[
                        {value: 'low', label: 'Low'},
                        {value: 'medium', label: 'Medium'},
                        {value: 'high', label: 'High'},
                    ]}
                    {...form.getInputProps('priority')}
                />
                <Button type="submit" loading={loading}>
                    {isEdit ? 'Save Changes' : 'Add Item'}
                </Button>
            </Stack>
        </form>
    )
}
