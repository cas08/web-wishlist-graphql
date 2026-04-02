import {useEffect} from 'react'
import {Routes, Route} from 'react-router-dom'
import {AppShell, LoadingOverlay} from '@mantine/core'
import {useAuthStore} from '@/stores/auth.store'
import {AppNavbar} from '@/components/AppNavbar'
import {ProtectedRoute} from '@/components/ProtectedRoute'
import {HomePage} from '@/pages/HomePage'
import {LoginPage} from '@/pages/LoginPage'
import {RegisterPage} from '@/pages/RegisterPage'
import {VerifyEmailPage} from '@/pages/VerifyEmailPage'
import {ForgotPasswordPage} from '@/pages/ForgotPasswordPage'
import {ResetPasswordPage} from '@/pages/ResetPasswordPage'
import {ProfilePage} from '@/pages/ProfilePage'
import {MyWishlistsPage} from '@/pages/MyWishlistsPage'
import {WishlistPage} from '@/pages/WishlistPage'
import {AdminDashboard} from '@/pages/admin/AdminDashboard'
import {AdminUsers} from '@/pages/admin/AdminUsers'
import {AdminWishlists} from '@/pages/admin/AdminWishlists'

export function App() {
    const fetchMe = useAuthStore((s) => s.fetchMe)
    const isLoading = useAuthStore((s) => s.isLoading)

    useEffect(() => {
        fetchMe()
    }, [fetchMe])

    if (isLoading) {
        return <LoadingOverlay visible/>
    }

    return (
        <AppShell header={{height: 60}} padding="md">
            <AppShell.Header>
                <AppNavbar/>
            </AppShell.Header>
            <AppShell.Main>
                <Routes>
                    <Route path="/" element={<HomePage/>}/>
                    <Route path="/login" element={<LoginPage/>}/>
                    <Route path="/register" element={<RegisterPage/>}/>
                    <Route path="/verify-email" element={<VerifyEmailPage/>}/>
                    <Route path="/forgot-password" element={<ForgotPasswordPage/>}/>
                    <Route path="/reset-password" element={<ResetPasswordPage/>}/>
                    <Route path="/wishlists/:id" element={<WishlistPage/>}/>
                    <Route
                        path="/profile"
                        element={
                            <ProtectedRoute>
                                <ProfilePage/>
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/my-wishlists"
                        element={
                            <ProtectedRoute>
                                <MyWishlistsPage/>
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/admin"
                        element={
                            <ProtectedRoute requireAdmin>
                                <AdminDashboard/>
                            </ProtectedRoute>
                        }
                    >
                        <Route path="users" element={<AdminUsers/>}/>
                        <Route path="wishlists" element={<AdminWishlists/>}/>
                    </Route>
                </Routes>
            </AppShell.Main>
        </AppShell>
    )
}
