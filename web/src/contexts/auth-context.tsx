import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { jwtDecode } from 'jwt-decode'

interface User {
  id?: string
  name: string
  email: string
  cpf: string
  role: string
  idRevenda?: number
}

interface AuthContextType {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (userData: User, token: string, refreshToken: string, rememberMe?: boolean) => void
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const isAuthenticated = !!user && !!token

  const isTokenExpired = (token: string): boolean => {
    try {
      const decoded = jwtDecode(token) as { exp: number }
      return decoded.exp * 1000 < Date.now()
    } catch {
      return true
    }
  }

  
  useEffect(() => {
    let savedToken = localStorage.getItem('token')
    let savedUser = localStorage.getItem('user')
    
    if (!savedToken || !savedUser) {
      savedToken = sessionStorage.getItem('token')
      savedUser = sessionStorage.getItem('user')
    }

    if (savedToken && savedUser) {
      // Verificar se token está expirado
      if (isTokenExpired(savedToken)) {
        localStorage.clear()
        sessionStorage.clear()
        setToken(null)
        setUser(null)
      } else {
        setToken(savedToken)
        setUser(JSON.parse(savedUser))
      }
    }

    setIsLoading(false)
  }, [])


  const login = (userData: User, newToken: string, refreshToken: string, rememberMe: boolean = false) => {
    setUser(userData)
    setToken(newToken)
    
    if (rememberMe) {
      localStorage.setItem('token', newToken)
      localStorage.setItem('refreshToken', refreshToken)
      localStorage.setItem('user', JSON.stringify(userData))
    } else {
      sessionStorage.setItem('token', newToken)
      sessionStorage.setItem('refreshToken', refreshToken)
      sessionStorage.setItem('user', JSON.stringify(userData))
    }
  }

  const logout = () => {
    setUser(null)
    setToken(null)
    localStorage.clear()
    sessionStorage.clear()
  }


  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated,
        isLoading,
        login,
        logout,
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
