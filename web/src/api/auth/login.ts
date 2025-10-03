import { type UseMutationOptions, useMutation, useQuery } from '@tanstack/react-query'
import { api } from '@/lib/axios'

export interface LoginRequest {
  cpf: string
  senha: string
}

export interface LoginCNPJRequest {
  cnpj: string
  senha: string
}

export interface LoginResponse {
  usuario: {
    cpf: string
    email: string
    nome: string
    permissao: string
  }
  token: string
}

export interface LoginCNPJResponse {
  usuario: {
    cnpj: string
    email: string | null
    nome: string
    idRevenda: number
  }
  token: string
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
  const response = await api.post<LoginResponse>('/sessoes/usuario', credentials)
  return response.data
}

export async function loginUserCNPJ(credentials: LoginCNPJRequest): Promise<LoginCNPJResponse> {
  const response = await api.post<LoginCNPJResponse>('/sessoes/usuario/relatorio', credentials)
  return response.data
}

export async function validateToken(_token: string): Promise<ValidateTokenResponse> {
  return {
    success: true,
    message: 'Token validation handled by middleware',
    data: {
      valid: true
    }
  }
}

export async function logoutUser(): Promise<void> {
  localStorage.removeItem('token')
}

export function useLogin(
  options?: Partial<UseMutationOptions<LoginResponse, Error, LoginRequest>>
) {
  return useMutation({
    mutationFn: (credentials: LoginRequest) => loginUser(credentials),
    ...options,
  })
}

export function useLoginCNPJ(
  options?: Partial<UseMutationOptions<LoginCNPJResponse, Error, LoginCNPJRequest>>
) {
  return useMutation({
    mutationFn: (credentials: LoginCNPJRequest) => loginUserCNPJ(credentials),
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
