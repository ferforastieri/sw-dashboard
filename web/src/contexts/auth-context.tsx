import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { useValidateToken } from '@/api/auth'

interface User {
  id: string
  name: string
  email: string
  cpf: string
  role: string
}

interface AuthContextType {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (userData: User, token: string, refreshToken: string) => void
  logout: () => void
  refreshToken: () => Promise<boolean>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Validar token ao carregar a aplicação
  const { data: tokenValidation, isLoading: isValidating } = useValidateToken(token || '')

  const isAuthenticated = !!user && !!token

  // Carregar dados do localStorage ao inicializar
  useEffect(() => {
    const savedToken = localStorage.getItem('token')
    const savedUser = localStorage.getItem('user')
    const savedRefreshToken = localStorage.getItem('refreshToken')

    if (savedToken && savedUser) {
      setToken(savedToken)
      setUser(JSON.parse(savedUser))
    }

    setIsLoading(false)
  }, [])

  // Validar token quando ele mudar
  useEffect(() => {
    if (token && !isValidating) {
      if (tokenValidation?.data?.valid) {
        // Token válido, atualizar dados do usuário se necessário
        if (tokenValidation.data.user) {
          setUser(tokenValidation.data.user)
          localStorage.setItem('user', JSON.stringify(tokenValidation.data.user))
        }
      } else {
        // Token inválido, fazer logout
        logout()
      }
    }
  }, [token, tokenValidation, isValidating])

  const login = (userData: User, newToken: string, refreshToken: string) => {
    setUser(userData)
    setToken(newToken)
    localStorage.setItem('token', newToken)
    localStorage.setItem('refreshToken', refreshToken)
    localStorage.setItem('user', JSON.stringify(userData))
  }

  const logout = () => {
    setUser(null)
    setToken(null)
    localStorage.removeItem('token')
    localStorage.removeItem('refreshToken')
    localStorage.removeItem('user')
  }

  const refreshToken = async (): Promise<boolean> => {
    try {
      // Aqui você implementaria a lógica de refresh token
      // Por enquanto, retorna false para forçar novo login
      return false
    } catch (error) {
      console.error('Erro ao renovar token:', error)
      return false
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated,
        isLoading: isLoading || isValidating,
        login,
        logout,
        refreshToken,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider')
  }
  return context
}
