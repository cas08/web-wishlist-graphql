import {Outlet} from 'react-router-dom'
import {Container, Group, NavLink} from '@mantine/core'
import {IconUsers, IconList} from '@tabler/icons-react'
import {Link, useLocation} from 'react-router-dom'

export function AdminDashboard() {
    const location = useLocation()

    return (
        <Container size="lg">
            <Group align="flex-start" gap="lg" wrap="nowrap">
                <div style={{width: 200, flexShrink: 0}}>
                    <NavLink
                        component={Link}
                        to="/admin/users"
                        label="Users"
                        leftSection={<IconUsers size={16}/>}
                        active={location.pathname === '/admin/users'}
                    />
                    <NavLink
                        component={Link}
                        to="/admin/wishlists"
                        label="Wishlists"
                        leftSection={<IconList size={16}/>}
                        active={location.pathname === '/admin/wishlists'}
                    />
                </div>
                <div style={{flex: 1}}>
                    <Outlet/>
                </div>
            </Group>
        </Container>
    )
}
