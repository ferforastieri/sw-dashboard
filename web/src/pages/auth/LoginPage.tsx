import {
  EyeIcon,
  EyeSlashIcon,
  LockClosedIcon,
  UserIcon,
} from '@heroicons/react/24/outline'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import logoSwDark from '@/assets/icons/logo-sw-dark.png'
import { ThemeToggle } from '@/components/theme'
import { Button, Checkbox, Input } from '@/components/ui'
import { formatAndValidateCPF, formatAndValidateCNPJ } from '@/utils'
import { useToast } from '@/contexts/toast-context'
import { useAuth } from '@/hooks/useAuth'
import { useLogin, useLoginCNPJ } from '@/api/auth'

export function LoginPage() {
  const navigate = useNavigate()
  const { showToast } = useToast()
  const { login } = useAuth()
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({
    cpf: '',
    password: '',
  })
  const [rememberMe, setRememberMe] = useState(false)

  const loginMutation = useLogin({
    onSuccess: (data) => {
      showToast('success', 'Login realizado!', 'Bem-vindo de volta!')
      
      if (data.token && data.usuario) {
        const userData = {
          name: data.usuario.nome,
          email: data.usuario.email,
          cpf: data.usuario.cpf,
          role: data.usuario.permissao
        }
        
        login(userData, data.token, '', rememberMe)
        navigate('/visao-geral')
      } else {
        showToast('error', 'Erro no login', 'Dados de autenticação inválidos')
      }
    },
    onError: () => {
      showToast('error', 'Erro no login', 'CPF ou senha incorretos')
    },
  })

  const loginCNPJMutation = useLoginCNPJ({
    onSuccess: (data) => {
      showToast('success', 'Login realizado!', 'Bem-vindo de volta!')
      
      if (data.token && data.usuario) {
        const userData = {
          name: data.usuario.nome,
          email: data.usuario.email || '',
          cpf: data.usuario.cnpj,
          role: 'relatorio',
          idRevenda: data.usuario.idRevenda
        }
        
        login(userData, data.token, '', rememberMe)
        navigate('/visao-geral')
      } else {
        showToast('error', 'Erro no login', 'Dados de autenticação inválidos')
      }
    },
    onError: () => {
      showToast('error', 'Erro no login', 'CNPJ ou senha incorretos')
    },
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.cpf || !formData.password) {
      showToast('error', 'Campos obrigatórios', 'Por favor, preencha todos os campos')
      return
    }

    const cleanValue = formData.cpf.replace(/\D/g, '')
    
    if (cleanValue.length === 11) {
      loginMutation.mutate({
        cpf: cleanValue,
        senha: formData.password,
      })
    } else if (cleanValue.length === 14) {
      loginCNPJMutation.mutate({
        cnpj: cleanValue,
        senha: formData.password,
      })
    } else {
      showToast('error', 'Documento inválido', 'Digite um CPF (11 dígitos) ou CNPJ (14 dígitos) válido')
      return
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    
    if (name === 'cpf') {
      const cleanValue = value.replace(/\D/g, '')
      
      if (cleanValue.length <= 11) {
        const formattedCPF = formatAndValidateCPF(value, () => {
          showToast('error', 'CPF inválido', 'Por favor, verifique o CPF digitado')
        })
        setFormData((prev) => ({
          ...prev,
          [name]: formattedCPF,
        }))
      } else {
        const formattedCNPJ = formatAndValidateCNPJ(value, () => {
          showToast('error', 'CNPJ inválido', 'Por favor, verifique o CNPJ digitado')
        })
        setFormData((prev) => ({
          ...prev,
          [name]: formattedCNPJ,
        }))
      }
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }))
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative">
      {}
      <div
        className="absolute inset-0 dark:hidden"
        style={{
          background: 'linear-gradient(135deg, #003C82 0%, #002a5c 100%)',
        }}
      ></div>

      {}
      <div
        className="absolute inset-0 hidden dark:block"
        style={{
          background: 'linear-gradient(135deg, #001a3d 0%, #003C82 100%)',
        }}
      ></div>
      {}
      <div className="absolute top-4 right-4 z-10">
        <ThemeToggle />
      </div>

      {}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"></div>

      <div className="w-full max-w-md relative z-10">
        {}
        <div className="text-center mb-8">
          <div className="inline-block mb-6">
            <img
              src={logoSwDark}
              alt="Sherwin Williams PRO"
              className="h-24 w-auto mx-auto"
            />
          </div>
          <h1 className="text-3xl font-bold text-white dark:text-gray-100 mb-2">
            Bem-vindo de volta
          </h1>
          <p className="text-white/80 dark:text-gray-300">
            Faça login para acessar seu dashboard
          </p>
        </div>

        {}
        <div className="bg-white/10 dark:bg-gray-800/50 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-white/20 dark:border-gray-700">
          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              label="CPF ou CNPJ"
              type="text"
              name="cpf"
              value={formData.cpf}
              onChange={handleInputChange}
              placeholder="Digite CPF ou CNPJ"
              leftIcon={<UserIcon />}
              required
              className="bg-white/90 dark:bg-gray-700 border-white/30 dark:border-gray-600"
              labelClassName="text-white dark:text-white"
            />

            <Input
              label="Senha"
              type={showPassword ? 'text' : 'password'}
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              placeholder="Digite sua senha"
              leftIcon={<LockClosedIcon />}
              rightIcon={
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="hover:text-sherwin-blue transition-colors text-gray-500"
                >
                  {showPassword ? <EyeSlashIcon /> : <EyeIcon />}
                </button>
              }
              required
              className="bg-white/90 dark:bg-gray-700 border-white/30 dark:border-gray-600"
              labelClassName="text-white dark:text-white"
            />

            <div className="flex items-center justify-start text-sm">
              <Checkbox
                label="Lembrar de mim"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                labelClassName="text-white hover:text-white/80 dark:text-gray-300 dark:hover:text-gray-100 transition-colors"
              />
            </div>

            <Button
              type="submit"
              variant="outline"
              size="lg"
              loading={loginMutation.isPending || loginCNPJMutation.isPending}
              className="w-full bg-white border-sherwin-blue text-sherwin-blue hover:bg-sherwin-blue hover:text-white"
            >
              {(loginMutation.isPending || loginCNPJMutation.isPending) ? 'Entrando...' : 'Entrar'}
            </Button>
          </form>

        </div>

        <div className="text-center mt-8">
          <p className="text-white/60 dark:text-gray-400 text-xs">
            © {new Date().getFullYear()} Sherwin Williams PRO. Todos os direitos reservados.
          </p>
        </div>
      </div>

    </div>
  )
}
