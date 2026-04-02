import {useState} from 'react'
import {Container, Paper, Title, TextInput, PasswordInput, Button, Text, Anchor} from '@mantine/core'
import {notifications} from '@mantine/notifications'
import {Link, useNavigate, useSearchParams} from 'react-router-dom'
import {useAuthStore} from '@/stores/auth.store'

export function LoginPage() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const login = useAuthStore((s) => s.login)
    const navigate = useNavigate()
    const [searchParams] = useSearchParams()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        try {
            await login(email, password)
            const redirect = searchParams.get('redirect') || '/profile'
            navigate(redirect)
        } catch (err: unknown) {
            const message =
                err && typeof err === 'object' && 'response' in err
                    ? (err as { response: { data: { error: string } } }).response?.data?.error
                    : 'Login failed'
            notifications.show({title: 'Error', message, color: 'red'})
        } finally {
            setLoading(false)
        }
    }

    return (
        <Container size={420} py={40}>
            <Title ta="center" mb="lg">
                Login
            </Title>
            <Paper withBorder shadow="md" p={30} radius="md">
                <form onSubmit={handleSubmit}>
                    <TextInput
                        label="Email"
                        placeholder="your@email.com"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.currentTarget.value)}
                    />
                    <PasswordInput
                        label="Password"
                        placeholder="Your password"
                        required
                        mt="md"
                        value={password}
                        onChange={(e) => setPassword(e.currentTarget.value)}
                    />
                    <Anchor component={Link} to="/forgot-password" size="sm" mt="xs" display="block" ta="right">
                        Forgot password?
                    </Anchor>
                    <Button fullWidth mt="xl" type="submit" loading={loading}>
                        Sign in
                    </Button>
                </form>
                <Text c="dimmed" size="sm" ta="center" mt="md">
                    Don&apos;t have an account?{' '}
                    <Anchor component={Link} to="/register" size="sm">
                        Register
                    </Anchor>
                </Text>
            </Paper>
        </Container>
    )
}
