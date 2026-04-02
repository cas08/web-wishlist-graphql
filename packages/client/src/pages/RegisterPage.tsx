import {useState} from 'react'
import {Container, Paper, Title, TextInput, PasswordInput, Button, Text, Anchor, Alert} from '@mantine/core'
import {notifications} from '@mantine/notifications'
import {IconCheck} from '@tabler/icons-react'
import {Link} from 'react-router-dom'
import {authApi} from '@/api/auth.api'

export function RegisterPage() {
    const [fullName, setFullName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const [success, setSuccess] = useState(false)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        try {
            await authApi.register({full_name: fullName, email, password})
            setSuccess(true)
        } catch (err: unknown) {
            const message =
                err && typeof err === 'object' && 'response' in err
                    ? (err as { response: { data: { error: string } } }).response?.data?.error
                    : 'Registration failed'
            notifications.show({title: 'Error', message, color: 'red'})
        } finally {
            setLoading(false)
        }
    }

    if (success) {
        return (
            <Container size={420} py={40}>
                <Alert icon={<IconCheck size={16}/>} title="Registration successful" color="green">
                    Please check your email to verify your account before logging in.
                </Alert>
            </Container>
        )
    }

    return (
        <Container size={420} py={40}>
            <Title ta="center" mb="lg">
                Register
            </Title>
            <Paper withBorder shadow="md" p={30} radius="md">
                <form onSubmit={handleSubmit}>
                    <TextInput
                        label="Full name"
                        placeholder="Your name"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.currentTarget.value)}
                    />
                    <TextInput
                        label="Email"
                        placeholder="your@email.com"
                        required
                        mt="md"
                        value={email}
                        onChange={(e) => setEmail(e.currentTarget.value)}
                    />
                    <PasswordInput
                        label="Password"
                        placeholder="Min 8 characters"
                        required
                        mt="md"
                        value={password}
                        onChange={(e) => setPassword(e.currentTarget.value)}
                        minLength={8}
                    />
                    <Button fullWidth mt="xl" type="submit" loading={loading}>
                        Register
                    </Button>
                </form>
                <Text c="dimmed" size="sm" ta="center" mt="md">
                    Already have an account?{' '}
                    <Anchor component={Link} to="/login" size="sm">
                        Login
                    </Anchor>
                </Text>
            </Paper>
        </Container>
    )
}
