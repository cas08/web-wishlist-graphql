import {Navigate, useLocation} from 'react-router-dom'
import {useAuthStore} from '@/stores/auth.store'

interface Props {
    children: React.ReactNode
    requireAdmin?: boolean
}

export function ProtectedRoute({children, requireAdmin}: Props) {
    const {isAuthenticated, isAdmin} = useAuthStore()
    const location = useLocation()

    if (!isAuthenticated) {
        return <Navigate to={`/login?redirect=${location.pathname}`} replace/>
    }

    if (requireAdmin && !isAdmin) {
        return <Navigate to="/" replace/>
    }

    return <>{children}</>
}
