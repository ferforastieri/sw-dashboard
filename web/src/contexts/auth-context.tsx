import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { useValidateToken } from '@/api/auth'

interface User {
  id?: string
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
  login: (userData: User, token: string, refreshToken: string, rememberMe?: boolean) => void
  logout: () => void
  refreshToken: () => Promise<boolean>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  
  const { data: tokenValidation, isLoading: isValidating } = useValidateToken(token || '')

  const isAuthenticated = !!user && !!token

  
  useEffect(() => {
    // Verificar primeiro no localStorage (lembrar de mim)
    let savedToken = localStorage.getItem('token')
    let savedUser = localStorage.getItem('user')
    
    // Se não encontrar no localStorage, verificar no sessionStorage
    if (!savedToken || !savedUser) {
      savedToken = sessionStorage.getItem('token')
      savedUser = sessionStorage.getItem('user')
    }

    if (savedToken && savedUser) {
      setToken(savedToken)
      setUser(JSON.parse(savedUser))
    }

    setIsLoading(false)
  }, [])

  
  useEffect(() => {
    if (token && !isValidating) {
      if (tokenValidation?.data?.valid) {
        
        if (tokenValidation.data.user) {
          setUser(tokenValidation.data.user)
          localStorage.setItem('user', JSON.stringify(tokenValidation.data.user))
        }
      } else {
        
        logout()
      }
    }
  }, [token, tokenValidation, isValidating])

  const login = (userData: User, newToken: string, refreshToken: string, rememberMe: boolean = false) => {
    setUser(userData)
    setToken(newToken)
    
    if (rememberMe) {
      // Salvar no localStorage (persistente)
      localStorage.setItem('token', newToken)
      localStorage.setItem('refreshToken', refreshToken)
      localStorage.setItem('user', JSON.stringify(userData))
    } else {
      // Salvar no sessionStorage (temporário)
      sessionStorage.setItem('token', newToken)
      sessionStorage.setItem('refreshToken', refreshToken)
      sessionStorage.setItem('user', JSON.stringify(userData))
    }
  }

  const logout = () => {
    setUser(null)
    setToken(null)
    localStorage.removeItem('token')
    localStorage.removeItem('refreshToken')
    localStorage.removeItem('user')
    sessionStorage.removeItem('token')
    sessionStorage.removeItem('refreshToken')
    sessionStorage.removeItem('user')
  }

  const refreshToken = async (): Promise<boolean> => {
    try {
      
      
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
