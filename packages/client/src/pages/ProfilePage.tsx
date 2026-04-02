import {useState} from 'react'
import {
    Container,
    Title,
    TextInput,
    Textarea,
    PasswordInput,
    Button,
    Card,
    Stack,
    Text,
    Divider,
} from '@mantine/core'
import {useForm} from '@mantine/form'
import {zodResolver} from 'mantine-form-zod-resolver'
import {notifications} from '@mantine/notifications'
import {UpdateProfileSchema, ChangePasswordSchema} from '@resource-center/shared'
import type {UpdateProfileInput, ChangePasswordInput} from '@resource-center/shared'
import {useAuthStore} from '@/stores/auth.store'
import {authApi} from '@/api/auth.api'

export function ProfilePage() {
    const {user, fetchMe} = useAuthStore()
    const [profileLoading, setProfileLoading] = useState(false)
    const [passwordLoading, setPasswordLoading] = useState(false)

    const profileForm = useForm<UpdateProfileInput>({
        initialValues: {
            full_name: user?.full_name ?? '',
            description: user?.description ?? '',
        },
        validate: zodResolver(UpdateProfileSchema),
    })

    const passwordForm = useForm<ChangePasswordInput>({
        initialValues: {
            current_password: '',
            new_password: '',
        },
        validate: zodResolver(ChangePasswordSchema),
    })

    const handleProfileUpdate = async (values: UpdateProfileInput) => {
        setProfileLoading(true)
        try {
            await authApi.updateProfile(values)
            await fetchMe()
            notifications.show({title: 'Success', message: 'Profile updated', color: 'green'})
        } catch {
            notifications.show({title: 'Error', message: 'Failed to update profile', color: 'red'})
        } finally {
            setProfileLoading(false)
        }
    }

    const handlePasswordChange = async (values: ChangePasswordInput) => {
        setPasswordLoading(true)
        try {
            await authApi.changePassword(values)
            passwordForm.reset()
            notifications.show({title: 'Success', message: 'Password changed', color: 'green'})
        } catch (err: unknown) {
            const message = err instanceof Error ? err.message : 'Failed to change password'
            notifications.show({title: 'Error', message, color: 'red'})
        } finally {
            setPasswordLoading(false)
        }
    }

    return (
        <Container size="sm">
            <Title order={1} mb="lg">Profile</Title>

            <Card withBorder p="lg" mb="lg">
                <Title order={3} mb="md">Account Information</Title>
                <TextInput label="Email" value={user?.email ?? ''} disabled mb="sm"/>
                <form onSubmit={profileForm.onSubmit(handleProfileUpdate)}>
                    <Stack>
                        <TextInput label="Full Name" required {...profileForm.getInputProps('full_name')} />
                        <Textarea label="Description"
                                  placeholder="Tell something about yourself..." {...profileForm.getInputProps('description')} />
                        <Button type="submit" loading={profileLoading}>
                            Save Changes
                        </Button>
                    </Stack>
                </form>
            </Card>

            <Card withBorder p="lg">
                <Title order={3} mb="md">Change Password</Title>
                <form onSubmit={passwordForm.onSubmit(handlePasswordChange)}>
                    <Stack>
                        <PasswordInput label="Current Password"
                                       required {...passwordForm.getInputProps('current_password')} />
                        <PasswordInput label="New Password" required {...passwordForm.getInputProps('new_password')} />
                        <Button type="submit" loading={passwordLoading} color="orange">
                            Change Password
                        </Button>
                    </Stack>
                </form>
            </Card>

            <Divider my="lg"/>
            <Text size="sm" c="dimmed">
                Member since {user?.created_at ? new Date(user.created_at).toLocaleDateString() : '—'}
            </Text>
        </Container>
    )
}
