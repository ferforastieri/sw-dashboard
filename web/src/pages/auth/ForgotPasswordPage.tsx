import {
  ArrowLeftIcon,
  EnvelopeIcon,
} from '@heroicons/react/24/outline'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import logoSwDark from '@/assets/icons/logo-sw-dark.png'
import { ThemeToggle } from '@/components/theme'
import { Button, Input } from '@/components/ui'
import { useToast } from '@/contexts/toast-context'
import { useForgotPassword } from '@/api/auth'

export function ForgotPasswordPage() {
  const { showToast } = useToast()
  const [email, setEmail] = useState('')
  const [step, setStep] = useState<'email' | 'success'>('email')

  const forgotPasswordMutation = useForgotPassword({
    onSuccess: (data) => {
      setStep('success')
      showToast('success', 'Email enviado!', data.message || 'Verifique sua caixa de entrada')
    },
    onError: (error) => {
      showToast('error', 'Erro ao enviar email', error.message || 'Tente novamente mais tarde')
    },
  })

  const resendMutation = useForgotPassword({
    onSuccess: (data) => {
      showToast('info', 'Email reenviado!', data.message || 'Verifique sua caixa de entrada novamente')
    },
    onError: (error) => {
      showToast('error', 'Erro ao reenviar', error.message || 'Tente novamente mais tarde')
    },
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validação básica
    if (!email) {
      showToast('error', 'Email obrigatório', 'Por favor, digite seu email')
      return
    }

    forgotPasswordMutation.mutate({ email })
  }

  const handleResendEmail = async () => {
    if (!email) {
      showToast('error', 'Email não encontrado', 'Por favor, digite seu email novamente')
      return
    }

    resendMutation.mutate({ email })
  }

  if (step === 'success') {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 relative">
        {/* Background */}
        <div
          className="absolute inset-0 dark:hidden"
          style={{
            background: 'linear-gradient(135deg, #003C82 0%, #002a5c 100%)',
          }}
        ></div>

        <div
          className="absolute inset-0 hidden dark:block"
          style={{
            background: 'linear-gradient(135deg, #001a3d 0%, #003C82 100%)',
          }}
        ></div>

        {/* Theme Toggle */}
        <div className="absolute top-4 right-4 z-10">
          <ThemeToggle />
        </div>

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"></div>

        <div className="w-full max-w-md relative z-10">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="inline-block mb-6">
              <img
                src={logoSwDark}
                alt="Sherwin Williams PRO"
                className="h-24 w-auto mx-auto"
              />
            </div>
            <h1 className="text-3xl font-bold text-white dark:text-gray-100 mb-2">
              Verifique seu email
            </h1>
            <p className="text-white/80 dark:text-gray-300">
              Enviamos um link de recuperação para seu email
            </p>
          </div>

          {/* Success Card */}
          <div className="bg-white/10 dark:bg-gray-800/50 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-white/20 dark:border-gray-700">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <EnvelopeIcon className="w-8 h-8 text-green-600 dark:text-green-400" />
              </div>
              
              <h2 className="text-xl font-semibold text-white dark:text-gray-100 mb-2">
                Email enviado com sucesso!
              </h2>
              
              <p className="text-white/80 dark:text-gray-300 mb-6">
                Enviamos um link de recuperação para <strong>{email}</strong>. 
                Verifique sua caixa de entrada e siga as instruções.
              </p>

              <div className="space-y-3">
                <Button
                  onClick={handleResendEmail}
                  loading={resendMutation.isPending}
                  variant="outline"
                  size="lg"
                  className="w-full bg-white/10 border-white/30 text-white hover:bg-white/20"
                >
                  {resendMutation.isPending ? 'Reenviando...' : 'Reenviar email'}
                </Button>

                <Link
                  to="/login"
                  className="block text-center text-white/80 hover:text-white dark:text-gray-300 dark:hover:text-gray-100 transition-colors text-sm"
                >
                  ← Voltar para o login
                </Link>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center mt-8">
            <p className="text-white/60 dark:text-gray-400 text-xs">
              © {new Date().getFullYear()} Sherwin Williams PRO. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative">
      {/* Background */}
      <div
        className="absolute inset-0 dark:hidden"
        style={{
          background: 'linear-gradient(135deg, #003C82 0%, #002a5c 100%)',
        }}
      ></div>

      <div
        className="absolute inset-0 hidden dark:block"
        style={{
          background: 'linear-gradient(135deg, #001a3d 0%, #003C82 100%)',
        }}
      ></div>

      {/* Theme Toggle */}
      <div className="absolute top-4 right-4 z-10">
        <ThemeToggle />
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"></div>

      <div className="w-full max-w-md relative z-10">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-block mb-6">
            <img
              src={logoSwDark}
              alt="Sherwin Williams PRO"
              className="h-24 w-auto mx-auto"
            />
          </div>
          <h1 className="text-3xl font-bold text-white dark:text-gray-100 mb-2">
            Recuperar senha
          </h1>
          <p className="text-white/80 dark:text-gray-300">
            Digite seu email para receber um link de recuperação
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white/10 dark:bg-gray-800/50 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-white/20 dark:border-gray-700">
          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              label="E-mail"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seu@email.com"
              leftIcon={<EnvelopeIcon />}
              required
              className="bg-white/90 dark:bg-gray-700 border-white/30 dark:border-gray-600"
            />

            <Button
              type="submit"
              variant="outline"
              size="lg"
              loading={forgotPasswordMutation.isPending}
              className="w-full bg-white border-sherwin-blue text-sherwin-blue hover:bg-sherwin-blue hover:text-white"
            >
              {forgotPasswordMutation.isPending ? 'Enviando...' : 'Enviar link de recuperação'}
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t border-white/20 dark:border-gray-600 text-center">
            <Link
              to="/login"
              className="flex items-center justify-center text-white/80 hover:text-white dark:text-gray-300 dark:hover:text-gray-100 transition-colors text-sm"
            >
              <ArrowLeftIcon className="w-4 h-4 mr-2" />
              Voltar para o login
            </Link>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-white/60 dark:text-gray-400 text-xs">
            © {new Date().getFullYear()} Sherwin Williams PRO. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </div>
  )
}
