import { type UseMutationOptions, useMutation } from '@tanstack/react-query'
import { api } from '@/lib/axios'

export interface ChangePasswordRequest {
  senhaAntiga: string
  senha: string
}

export interface ChangePasswordResponse {
  nome: string
  cpf: string
  email: string
  criadoEm: string
  atualizadoEm: string
  ultimoAcessoEm: string
}

export async function changePasswordUser(data: ChangePasswordRequest): Promise<ChangePasswordResponse> {
  const response = await api.put<ChangePasswordResponse>('/usuarios', data)
  return response.data
}

export function useChangePassword(
  options?: Partial<UseMutationOptions<ChangePasswordResponse, Error, ChangePasswordRequest>>
) {
  return useMutation({
    mutationFn: (data: ChangePasswordRequest) => changePasswordUser(data),
    ...options,
  })
}
