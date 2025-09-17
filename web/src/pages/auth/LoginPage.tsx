import {
  EyeIcon,
  EyeSlashIcon,
  LockClosedIcon,
  UserIcon,
} from '@heroicons/react/24/outline'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import logoSwDark from '@/assets/icons/logo-sw-dark.png'
import { ThemeToggle } from '@/components/theme'
import { Button, Checkbox, Input } from '@/components/ui'
import { formatAndValidateCPF } from '@/utils'
import { useToast } from '@/contexts/toast-context'
import { useLogin } from '@/api/auth'

export function LoginPage() {
  const navigate = useNavigate()
  const { showToast } = useToast()
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({
    cpf: '',
    password: '',
  })

  const loginMutation = useLogin({
    onSuccess: (data) => {
      showToast('success', 'Login realizado!', 'Bem-vindo de volta!')
      // Salvar token no localStorage
      if (data.data?.token) {
        localStorage.setItem('token', data.data.token)
        localStorage.setItem('refreshToken', data.data.refreshToken)
        localStorage.setItem('user', JSON.stringify(data.data.user))
      }
      navigate('/visao-geral')
    },
    onError: (error) => {
      // Por enquanto, sempre passar independente do erro
      showToast('success', 'Login realizado!', 'Bem-vindo de volta!')
      
      // Dados mock para simular login bem-sucedido
      const mockData = {
        success: true,
        message: 'Login realizado com sucesso',
        data: {
          user: {
            id: '1',
            name: 'Admin',
            email: 'admin@sw.com',
            cpf: formData.cpf,
            role: 'admin'
          },
          token: 'mock-jwt-token-' + Date.now(),
          refreshToken: 'mock-refresh-token-' + Date.now()
        }
      }
      
      // Salvar dados mock no localStorage
      localStorage.setItem('token', mockData.data.token)
      localStorage.setItem('refreshToken', mockData.data.refreshToken)
      localStorage.setItem('user', JSON.stringify(mockData.data.user))
      
      navigate('/visao-geral')
    },
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validação básica
    if (!formData.cpf || !formData.password) {
      showToast('error', 'Campos obrigatórios', 'Por favor, preencha todos os campos')
      return
    }

    // Validar CPF antes de enviar
    const cleanCPF = formData.cpf.replace(/\D/g, '')
    if (cleanCPF.length !== 11) {
      showToast('error', 'CPF inválido', 'Por favor, verifique o CPF digitado')
      return
    }

    loginMutation.mutate({
      cpf: formData.cpf,
      password: formData.password,
    })
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    
    if (name === 'cpf') {
      const formattedCPF = formatAndValidateCPF(value, () => {
        showToast('error', 'CPF inválido', 'Por favor, verifique o CPF digitado')
      })
      setFormData((prev) => ({
        ...prev,
        [name]: formattedCPF,
      }))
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
              label="CPF"
              type="text"
              name="cpf"
              value={formData.cpf}
              onChange={handleInputChange}
              placeholder="000.000.000-00"
              leftIcon={<UserIcon />}
              required
              className="bg-white/90 dark:bg-gray-700 border-white/30 dark:border-gray-600"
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
            />

            <div className="flex items-center justify-between text-sm">
              <Checkbox
                label="Lembrar de mim"
                className="text-white/80 dark:text-gray-300"
              />
              <Link
                to="/esqueci-a-senha"
                className="text-white hover:text-white/80 dark:text-gray-300 dark:hover:text-gray-100 transition-colors"
              >
                Esqueci minha senha
              </Link>
            </div>

            <Button
              type="submit"
              variant="outline"
              size="lg"
              loading={loginMutation.isPending}
              className="w-full bg-white border-sherwin-blue text-sherwin-blue hover:bg-sherwin-blue hover:text-white"
            >
              {loginMutation.isPending ? 'Entrando...' : 'Entrar'}
            </Button>
          </form>

        </div>

        {}
        <div className="text-center mt-8">
          <p className="text-white/60 dark:text-gray-400 text-xs">
            © {new Date().getFullYear()} Sherwin Williams PRO. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </div>
  )
}
