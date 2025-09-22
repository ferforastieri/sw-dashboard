import { useState } from 'react'
import { LockClosedIcon, EyeIcon, EyeSlashIcon, UserIcon } from '@heroicons/react/24/outline'
import { Modal, Button, Input } from '@/components/ui'
import { useToast } from '@/contexts/toast-context'
import { useChangePassword } from '@/api/auth'

interface ChangePasswordModalProps {
  isOpen: boolean
  onClose: () => void
  isForgotPassword?: boolean
}

export function ChangePasswordModal({ isOpen, onClose, isForgotPassword = false }: ChangePasswordModalProps) {
  const { showToast } = useToast()
  const [showCurrentPassword, setShowCurrentPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [formData, setFormData] = useState({
    cpf: '',
    senhaAntiga: '',
    senha: '',
    confirmarSenha: '',
  })

  const changePasswordMutation = useChangePassword({
    onSuccess: () => {
      showToast('success', 'Senha alterada!', 'Sua senha foi atualizada com sucesso')
      handleClose()
    },
    onError: (error) => {
      showToast('error', 'Erro ao alterar senha', error.message || 'Tente novamente')
    },
  })

  const handleClose = () => {
    setFormData({
      cpf: '',
      senhaAntiga: '',
      senha: '',
      confirmarSenha: '',
    })
    onClose()
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (isForgotPassword) {
      if (!formData.cpf || !formData.senha || !formData.confirmarSenha) {
        showToast('error', 'Campos obrigatórios', 'Por favor, preencha todos os campos')
        return
      }
    } else {
      if (!formData.senhaAntiga || !formData.senha || !formData.confirmarSenha) {
        showToast('error', 'Campos obrigatórios', 'Por favor, preencha todos os campos')
        return
      }
    }

    if (formData.senha !== formData.confirmarSenha) {
      showToast('error', 'Senhas não coincidem', 'A nova senha e a confirmação devem ser iguais')
      return
    }

    if (formData.senha.length < 6) {
      showToast('error', 'Senha muito curta', 'A senha deve ter pelo menos 6 caracteres')
      return
    }

    if (isForgotPassword) {
      // Para esqueci senha, simular validação do CPF
      showToast('info', 'Funcionalidade não disponível', 'Entre em contato com o administrador para recuperar sua senha')
      handleClose()
    } else {
      changePasswordMutation.mutate({
        senhaAntiga: formData.senhaAntiga,
        senha: formData.senha,
      })
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title={isForgotPassword ? "Recuperar Senha" : "Alterar Senha"} size="md">
      <form onSubmit={handleSubmit} className="space-y-4">
        {isForgotPassword && (
          <Input
            label="CPF"
            type="text"
            name="cpf"
            value={formData.cpf}
            onChange={handleInputChange}
            placeholder="000.000.000-00"
            leftIcon={<UserIcon />}
            required
          />
        )}

        {!isForgotPassword && (
          <Input
            label="Senha Atual"
            type={showCurrentPassword ? 'text' : 'password'}
            name="senhaAntiga"
            value={formData.senhaAntiga}
            onChange={handleInputChange}
            placeholder="Digite sua senha atual"
            leftIcon={<LockClosedIcon />}
            rightIcon={
              <button
                type="button"
                onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                className="hover:text-sherwin-blue transition-colors text-gray-500"
              >
                {showCurrentPassword ? <EyeSlashIcon /> : <EyeIcon />}
              </button>
            }
            required
          />
        )}

        <Input
          label="Nova Senha"
          type={showNewPassword ? 'text' : 'password'}
          name="senha"
          value={formData.senha}
          onChange={handleInputChange}
          placeholder="Digite sua nova senha"
          leftIcon={<LockClosedIcon />}
          rightIcon={
            <button
              type="button"
              onClick={() => setShowNewPassword(!showNewPassword)}
              className="hover:text-sherwin-blue transition-colors text-gray-500"
            >
              {showNewPassword ? <EyeSlashIcon /> : <EyeIcon />}
            </button>
          }
          required
        />

        <Input
          label="Confirmar Nova Senha"
          type={showConfirmPassword ? 'text' : 'password'}
          name="confirmarSenha"
          value={formData.confirmarSenha}
          onChange={handleInputChange}
          placeholder="Confirme sua nova senha"
          leftIcon={<LockClosedIcon />}
          rightIcon={
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="hover:text-sherwin-blue transition-colors text-gray-500"
            >
              {showConfirmPassword ? <EyeSlashIcon /> : <EyeIcon />}
            </button>
          }
          required
        />

        <div className="flex justify-end space-x-3 pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={handleClose}
            disabled={changePasswordMutation.isPending}
          >
            Cancelar
          </Button>
          <Button
            type="submit"
            loading={changePasswordMutation.isPending}
            disabled={changePasswordMutation.isPending}
          >
            {changePasswordMutation.isPending ? 'Alterando...' : (isForgotPassword ? 'Recuperar Senha' : 'Alterar Senha')}
          </Button>
        </div>
      </form>
    </Modal>
  )
}
