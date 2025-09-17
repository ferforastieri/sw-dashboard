import { type UseMutationOptions, useMutation, useQuery } from '@tanstack/react-query'
import { api } from '@/lib/axios'

export interface LoginRequest {
  cpf: string
  password: string
}

export interface LoginResponse {
  success: boolean
  message: string
  data?: {
    user: {
      id: string
      name: string
      email: string
      cpf: string
      role: string
    }
    token: string
    refreshToken: string
  }
}

export interface ValidateTokenResponse {
  success: boolean
  message: string
  data?: {
    valid: boolean
    user?: {
      id: string
      name: string
      email: string
      cpf: string
      role: string
    }
  }
}

export async function loginUser(credentials: LoginRequest): Promise<LoginResponse> {
  const response = await api.post<LoginResponse>('/auth/login', credentials)
  return response.data
}

export async function validateToken(token: string): Promise<ValidateTokenResponse> {
  const response = await api.post<ValidateTokenResponse>('/auth/validate-token', { token })
  return response.data
}

export async function logoutUser(): Promise<void> {
  await api.post('/auth/logout')
}

export function useLogin(
  options?: Partial<UseMutationOptions<LoginResponse, Error, LoginRequest>>
) {
  return useMutation({
    mutationFn: (credentials: LoginRequest) => loginUser(credentials),
    ...options,
  })
}

export function useValidateToken(token: string) {
  return useQuery({
    queryKey: ['validate-token', token],
    queryFn: () => validateToken(token),
    enabled: !!token,
  })
}

export function useLogout(
  options?: Partial<UseMutationOptions<void, Error, void>>
) {
  return useMutation({
    mutationFn: () => logoutUser(),
    ...options,
  })
}
