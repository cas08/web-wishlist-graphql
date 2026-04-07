import { gqlRequest } from './graphql-client'
import type { User, RegisterInput, LoginInput, UpdateProfileInput, ChangePasswordInput, ForgotPasswordInput, ResetPasswordInput } from '@resource-center/shared'

export const authGraphqlApi = {
  async register(input: RegisterInput): Promise<{ user: User; message: string }> {
    const data = await gqlRequest<{ register: { user: User } }>(`
      mutation Register($input: RegisterInput!) {
        register(input: $input) {
          user { id email full_name role is_active email_confirmed created_at }
        }
      }
    `, { input })
    return { user: data.register.user, message: 'Registration successful' }
  },

  async login(input: LoginInput): Promise<{ user: User; accessToken: string }> {
    const data = await gqlRequest<{ login: { user: User; accessToken: string } }>(`
      mutation Login($email: String!, $password: String!) {
        login(email: $email, password: $password) {
          user { id email full_name role is_active email_confirmed created_at }
          accessToken
        }
      }
    `, { email: input.email, password: input.password })
    return data.login
  },

  async logout(): Promise<void> {
    await gqlRequest(`mutation { logout }`)
  },

  async me(): Promise<User> {
    const data = await gqlRequest<{ me: User }>(`
      query { me { id email full_name description role is_active email_confirmed created_at } }
    `)
    return data.me
  },

  async verifyEmail(token: string): Promise<{ message: string }> {
    const data = await gqlRequest<{ verifyEmail: { message: string } }>(`
      mutation VerifyEmail($token: String!) {
        verifyEmail(token: $token) { message }
      }
    `, { token })
    return data.verifyEmail
  },

  async refresh(): Promise<void> {
    await gqlRequest(`mutation { refresh { accessToken } }`)
  },

  async updateProfile(input: UpdateProfileInput): Promise<User> {
    const data = await gqlRequest<{ updateProfile: User }>(`
      mutation UpdateProfile($input: UpdateProfileInput!) {
        updateProfile(input: $input) { id email full_name description role is_active email_confirmed created_at }
      }
    `, { input })
    return data.updateProfile
  },

  async changePassword(input: ChangePasswordInput): Promise<{ message: string }> {
    const data = await gqlRequest<{ changePassword: { message: string } }>(`
      mutation ChangePassword($currentPassword: String!, $newPassword: String!) {
        changePassword(currentPassword: $currentPassword, newPassword: $newPassword) { message }
      }
    `, { currentPassword: input.current_password, newPassword: input.new_password })
    return data.changePassword
  },

  async forgotPassword(input: ForgotPasswordInput): Promise<{ message: string }> {
    const data = await gqlRequest<{ forgotPassword: { message: string } }>(`
      mutation ForgotPassword($email: String!) {
        forgotPassword(email: $email) { message }
      }
    `, { email: input.email })
    return data.forgotPassword
  },

  async resetPassword(input: ResetPasswordInput): Promise<{ message: string }> {
    const data = await gqlRequest<{ resetPassword: { message: string } }>(`
      mutation ResetPassword($token: String!, $newPassword: String!) {
        resetPassword(token: $token, newPassword: $newPassword) { message }
      }
    `, { token: input.token, newPassword: input.new_password })
    return data.resetPassword
  },
}
