import api from './axios'
import type { User, RegisterInput, LoginInput, UpdateProfileInput, ChangePasswordInput, ForgotPasswordInput, ResetPasswordInput } from '@resource-center/shared'
import { authGraphqlApi } from './auth.graphql'

const USE_GRAPHQL = import.meta.env.VITE_ENABLE_GRAPHQL === 'true'

const restAuthApi = {
  async register(input: RegisterInput): Promise<{ user: User; message: string }> {
    const { data } = await api.post('/auth/register', input)
    return data
  },

  async login(input: LoginInput): Promise<{ user: User; accessToken: string }> {
    const { data } = await api.post('/auth/login', input)
    return data
  },

  async logout(): Promise<void> {
    await api.post('/auth/logout')
  },

  async me(): Promise<User> {
    const { data } = await api.get('/auth/me')
    return data.user
  },

  async verifyEmail(token: string): Promise<{ message: string }> {
    const { data } = await api.get(`/auth/verify-email?token=${token}`)
    return data
  },

  async refresh(): Promise<void> {
    await api.post('/auth/refresh')
  },

  async updateProfile(input: UpdateProfileInput): Promise<User> {
    const { data } = await api.put('/auth/profile', input)
    return data.user
  },

  async changePassword(input: ChangePasswordInput): Promise<{ message: string }> {
    const { data } = await api.put('/auth/password', input)
    return data
  },

  async forgotPassword(input: ForgotPasswordInput): Promise<{ message: string }> {
    const { data } = await api.post('/auth/forgot-password', input)
    return data
  },

  async resetPassword(input: ResetPasswordInput): Promise<{ message: string }> {
    const { data } = await api.post('/auth/reset-password', input)
    return data
  },
}

export const authApi = USE_GRAPHQL ? authGraphqlApi : restAuthApi
