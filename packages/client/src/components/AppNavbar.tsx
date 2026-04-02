import {Group, Button, Text, Container} from '@mantine/core'
import {Link, useNavigate} from 'react-router-dom'
import {useAuthStore} from '@/stores/auth.store'

export function AppNavbar() {
    const {user, isAuthenticated, isAdmin, logout} = useAuthStore()
    const navigate = useNavigate()

    const handleLogout = async () => {
        await logout()
        navigate('/login')
    }

    return (
        <Container size="lg" h="100%">
            <Group h="100%" justify="space-between">
                <Text component={Link} to="/" fw={700} size="lg" style={{textDecoration: 'none'}}>
                    Resource Center
                </Text>

                <Group>
                    {isAuthenticated ? (
                        <>
                            <Text size="sm">
                                {user?.full_name}
                            </Text>
                            <Button variant="light" component={Link} to="/my-wishlists">
                                My Wishlists
                            </Button>
                            <Button variant="light" component={Link} to="/profile">
                                Profile
                            </Button>
                            {isAdmin && (
                                <Button variant="light" component={Link} to="/admin/users">
                                    Admin
                                </Button>
                            )}
                            <Button variant="subtle" onClick={handleLogout}>
                                Logout
                            </Button>
                        </>
                    ) : (
                        <>
                            <Button variant="light" component={Link} to="/login">
                                Login
                            </Button>
                            <Button component={Link} to="/register">
                                Register
                            </Button>
                        </>
                    )}
                </Group>
            </Group>
        </Container>
    )
}
