import {create} from 'zustand'
import type {User} from '@resource-center/shared'
import {authApi} from '@/api/auth.api'

interface AuthState {
    user: User | null
    isLoading: boolean
    isAuthenticated: boolean
    isAdmin: boolean
    login: (email: string, password: string) => Promise<void>
    logout: () => Promise<void>
    fetchMe: () => Promise<void>
}

export const useAuthStore = create<AuthState>((set) => ({
    user: null,
    isLoading: true,
    isAuthenticated: false,
    isAdmin: false,

    login: async (email, password) => {
        const {user} = await authApi.login({email, password})
        set({user, isAuthenticated: true, isAdmin: user.role === 'admin'})
    },

    logout: async () => {
        await authApi.logout()
        set({user: null, isAuthenticated: false, isAdmin: false})
    },

    fetchMe: async () => {
        try {
            const user = await authApi.me()
            set({user, isAuthenticated: true, isAdmin: user.role === 'admin', isLoading: false})
        } catch {
            set({user: null, isAuthenticated: false, isAdmin: false, isLoading: false})
        }
    },
}))
