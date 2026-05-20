import React from 'react'
import Button from '../atoms/Button'
import { AlertTriangle } from 'lucide-react'

type ConfirmDialogVariant = 'danger' | 'warning' | 'info'

interface ConfirmDialogProps {
  isOpen: boolean
  title: string
  description: string
  confirmLabel?: string
  cancelLabel?: string
  variant?: ConfirmDialogVariant
  loading?: boolean
  onConfirm: () => void
  onCancel: () => void
}

const variantConfig: Record<ConfirmDialogVariant, { iconColor: string; buttonVariant: 'danger' | 'primary' }> = {
  danger: { iconColor: 'text-red-500', buttonVariant: 'danger' },
  warning: { iconColor: 'text-yellow-500', buttonVariant: 'primary' },
  info: { iconColor: 'text-blue-500', buttonVariant: 'primary' },
}

const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  isOpen,
  title,
  description,
  confirmLabel = 'Confirmar',
  cancelLabel = 'Cancelar',
  variant = 'danger',
  loading = false,
  onConfirm,
  onCancel,
}) => {
  if (!isOpen) return null

  const { iconColor, buttonVariant } = variantConfig[variant]

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
    >
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onCancel}
      />

      {/* Dialog */}
      <div className="relative z-10 w-full max-w-sm mx-4 bg-white rounded-2xl shadow-xl p-6 flex flex-col gap-4">
        {/* Icon + Title */}
        <div className="flex items-start gap-3">
          <span className={['mt-0.5 shrink-0', iconColor].join(' ')}>
            <AlertTriangle className="h-5 w-5" />
          </span>
          <div className="flex flex-col gap-1">
            <h3
              id="confirm-dialog-title"
              className="text-base font-semibold text-gray-900"
            >
              {title}
            </h3>
            <p className="text-sm text-gray-500">{description}</p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-2">
          <Button
            variant="secondary"
            size="md"
            onClick={onCancel}
            disabled={loading}
          >
            {cancelLabel}
          </Button>
          <Button
            variant={buttonVariant}
            size="md"
            onClick={onConfirm}
            loading={loading}
          >
            {confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  )
}

export default ConfirmDialog