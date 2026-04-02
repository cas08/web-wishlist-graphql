import {useState} from 'react'
import {Container, Paper, Title, PasswordInput, Button, Text, Anchor, Alert} from '@mantine/core'
import {notifications} from '@mantine/notifications'
import {Link, useSearchParams, useNavigate} from 'react-router-dom'
import {authApi} from '@/api/auth.api'

export function ResetPasswordPage() {
    const [searchParams] = useSearchParams()
    const navigate = useNavigate()
    const token = searchParams.get('token') ?? ''

    const [newPassword, setNewPassword] = useState('')
    const [loading, setLoading] = useState(false)

    if (!token) {
        return (
            <Container size={420} py={40}>
                <Alert color="red" title="Invalid link">
                    This password reset link is invalid or has expired.{' '}
                    <Anchor component={Link} to="/forgot-password">
                        Request a new one.
                    </Anchor>
                </Alert>
            </Container>
        )
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        try {
            await authApi.resetPassword({token, new_password: newPassword})
            notifications.show({title: 'Success', message: 'Password reset successfully. Please log in.', color: 'green'})
            navigate('/login')
        } catch (err: unknown) {
            const message =
                err && typeof err === 'object' && 'response' in err
                    ? (err as {response: {data: {error: string}}}).response?.data?.error
                    : 'Something went wrong'
            notifications.show({title: 'Error', message, color: 'red'})
        } finally {
            setLoading(false)
        }
    }

    return (
        <Container size={420} py={40}>
            <Title ta="center" mb="lg">
                Reset Password
            </Title>
            <Paper withBorder shadow="md" p={30} radius="md">
                <form onSubmit={handleSubmit}>
                    <PasswordInput
                        label="New Password"
                        placeholder="At least 8 characters"
                        required
                        minLength={8}
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.currentTarget.value)}
                    />
                    <Button fullWidth mt="xl" type="submit" loading={loading}>
                        Set new password
                    </Button>
                </form>
                <Text c="dimmed" size="sm" ta="center" mt="md">
                    Remember your password?{' '}
                    <Anchor component={Link} to="/login" size="sm">
                        Sign in
                    </Anchor>
                </Text>
            </Paper>
        </Container>
    )
}
