import { useState } from 'react'
import { Link } from 'react-router-dom'
import { EyeIcon, EyeSlashIcon, UserIcon, LockClosedIcon } from '@heroicons/react/24/outline'

import { Button, Input } from '@/components/ui'
import { ThemeToggle } from '@/components/theme'
import logoSwDark from '@/assets/icons/logo-sw-dark.png'

export function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    // Simular login
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setLoading(false)
    // Aqui você faria a autenticação real
    console.log('Login:', formData)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative">
      {/* Background - Light Mode */}
      <div className="absolute inset-0 dark:hidden" style={{ background: 'linear-gradient(135deg, #5382ea 0%, #4a73d1 100%)' }}></div>
      
      {/* Background - Dark Mode */}
      <div className="absolute inset-0 hidden dark:block" style={{ background: 'linear-gradient(135deg, rgb(17 24 39) 0%, rgb(31 41 55) 100%)' }}></div>
      {/* Theme Toggle */}
      <div className="absolute top-4 right-4 z-10">
        <ThemeToggle />
      </div>

      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"></div>
      
      <div className="w-full max-w-md relative z-10">
        {/* Logo Container */}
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

        {/* Login Form */}
        <div className="bg-white/10 dark:bg-gray-800/50 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-white/20 dark:border-gray-700">
          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              label="E-mail"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="seu@email.com"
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
                  className="hover:text-sherwin-blue transition-colors"
                >
                  {showPassword ? <EyeSlashIcon /> : <EyeIcon />}
                </button>
              }
              required
              className="bg-white/90 dark:bg-gray-700 border-white/30 dark:border-gray-600"
            />

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center text-white/80 dark:text-gray-300">
                <input
                  type="checkbox"
                  className="mr-2 rounded border-white/30 bg-white/10 text-sherwin-blue focus:ring-sherwin-blue"
                />
                Lembrar de mim
              </label>
              <Link
                to="/forgot-password"
                className="text-white hover:text-white/80 dark:text-gray-300 dark:hover:text-gray-100 transition-colors"
              >
                Esqueci minha senha
              </Link>
            </div>

            <Button
              type="submit"
              size="lg"
              loading={loading}
              className="w-full bg-white text-sherwin-blue hover:bg-gray-100 shadow-lg font-semibold"
            >
              {loading ? 'Entrando...' : 'Entrar'}
            </Button>
          </form>

          <div className="mt-8 pt-6 border-t border-white/20 dark:border-gray-600 text-center">
            <p className="text-white/80 dark:text-gray-300 text-sm">
              Não tem uma conta?{' '}
              <Link
                to="/register"
                className="text-white hover:text-white/80 dark:text-gray-100 font-medium transition-colors"
              >
                Cadastre-se
              </Link>
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-white/60 dark:text-gray-400 text-xs">
            © 2024 Sherwin Williams PRO. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </div>
  )
}
