import { type UseMutationOptions, useMutation, useQuery } from '@tanstack/react-query'
import { api } from '@/lib/axios'

export interface ForgotPasswordRequest {
  email: string
}

export interface ForgotPasswordResponse {
  success: boolean
  message: string
}

export interface ResetPasswordRequest {
  token: string
  newPassword: string
  confirmPassword: string
}

export interface ResetPasswordResponse {
  success: boolean
  message: string
}

export interface ValidateResetTokenRequest {
  token: string
}

export interface ValidateResetTokenResponse {
  success: boolean
  message: string
  data?: {
    valid: boolean
    user?: {
      id: string
      name: string
      email: string
    }
  }
}

export async function forgotPasswordUser(data: ForgotPasswordRequest): Promise<ForgotPasswordResponse> {
  const response = await api.post<ForgotPasswordResponse>('/sessoes/parceiro/esqueceu-senha', data)
  return response.data
}

export async function resetPasswordUser(data: ResetPasswordRequest): Promise<ResetPasswordResponse> {
  const response = await api.post<ResetPasswordResponse>('/sessoes/parceiro/atualizar-senha', data)
  return response.data
}

export async function validateResetTokenUser(data: ValidateResetTokenRequest): Promise<ValidateResetTokenResponse> {
  const response = await api.post<ValidateResetTokenResponse>('/sessoes/parceiro/validar-recuperacao', data)
  return response.data
}

export function useForgotPassword(
  options?: Partial<UseMutationOptions<ForgotPasswordResponse, Error, ForgotPasswordRequest>>
) {
  return useMutation({
    mutationFn: (data: ForgotPasswordRequest) => forgotPasswordUser(data),
    ...options,
  })
}

export function useResetPassword(
  options?: Partial<UseMutationOptions<ResetPasswordResponse, Error, ResetPasswordRequest>>
) {
  return useMutation({
    mutationFn: (data: ResetPasswordRequest) => resetPasswordUser(data),
    ...options,
  })
}

export function useValidateResetToken(token: string) {
  return useQuery({
    queryKey: ['validate-reset-token', token],
    queryFn: () => validateResetTokenUser({ token }),
    enabled: !!token,
  })
}
