import {useState} from 'react'
import {Container, Paper, Title, TextInput, Button, Text, Anchor, Alert} from '@mantine/core'
import {notifications} from '@mantine/notifications'
import {Link} from 'react-router-dom'
import {authApi} from '@/api/auth.api'

export function ForgotPasswordPage() {
    const [email, setEmail] = useState('')
    const [loading, setLoading] = useState(false)
    const [sent, setSent] = useState(false)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        try {
            await authApi.forgotPassword({email})
            setSent(true)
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
                Forgot Password
            </Title>
            <Paper withBorder shadow="md" p={30} radius="md">
                {sent ? (
                    <Alert color="green" title="Check your email">
                        If this email is registered, you will receive a password reset link shortly.
                    </Alert>
                ) : (
                    <form onSubmit={handleSubmit}>
                        <TextInput
                            label="Email"
                            placeholder="your@email.com"
                            required
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.currentTarget.value)}
                        />
                        <Button fullWidth mt="xl" type="submit" loading={loading}>
                            Send reset link
                        </Button>
                    </form>
                )}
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
