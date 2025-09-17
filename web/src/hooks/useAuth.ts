import { useAuth as useAuthContext } from '@/contexts/auth-context'

// Re-export do hook de auth para facilitar importação
export { useAuth } from '@/contexts/auth-context'

// Hook adicional para verificar permissões
export function usePermissions() {
  const { user, isAuthenticated } = useAuthContext()

  const hasRole = (role: string) => {
    return isAuthenticated && user?.role === role
  }

  const hasAnyRole = (roles: string[]) => {
    return isAuthenticated && user?.role && roles.includes(user.role)
  }

  const isAdmin = () => {
    return hasRole('admin')
  }

  const isUser = () => {
    return hasRole('user')
  }

  return {
    hasRole,
    hasAnyRole,
    isAdmin,
    isUser,
    user,
    isAuthenticated,
  }
}
