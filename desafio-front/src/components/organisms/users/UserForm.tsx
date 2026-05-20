import React, { useState } from 'react'
import { User, Mail, Lock, CreditCard, Eye, EyeOff, CalendarDays } from 'lucide-react'
import ReactCalendar from 'react-calendar'
import 'react-calendar/dist/Calendar.css'
import FormField from '../../molecules/FormField'
import Button from '../../atoms/Button'
import Label from '../../atoms/Label'
import ErrorMessage from '../../atoms/ErrorMessage'
import useUserForm from '../../../hooks/useUserForm'
import { User as UserType, CreateUserDTO, UpdateUserDTO } from '../../../types/user.types'

interface UserFormProps {
  user?: UserType
  createUser: (payload: CreateUserDTO) => Promise<boolean>
  editUser: (id: number, payload: UpdateUserDTO) => Promise<boolean>
  onSuccess: () => void
  onCancel: () => void
}

const pad = (n: number) => String(n).padStart(2, '0')

function dateToString(d: Date): string {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

function formatDisplay(str: string): string {
  if (!str) return ''
  const [y, m, d] = str.split('-')
  const months = [
    'enero','febrero','marzo','abril','mayo','junio',
    'julio','agosto','septiembre','octubre','noviembre','diciembre',
  ]
  return `${parseInt(d)} de ${months[parseInt(m) - 1]} de ${y}`
}

const UserForm: React.FC<UserFormProps> = ({ user, createUser, editUser, onSuccess, onCancel }) => {
  const { fields, errors, mode, handleChange, validate, getCreateDTO, getUpdateDTO } =
    useUserForm(user)

  const [showPassword, setShowPassword] = useState(false)
  const [showCalendar, setShowCalendar] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async () => {
    if (!validate()) return
    setSubmitting(true)
    const success =
      mode === 'create'
        ? await createUser(getCreateDTO())
        : await editUser(user!.id, getUpdateDTO())
    setSubmitting(false)
    if (success) onSuccess()
  }

  const handleDateChange = (value: unknown) => {
    if (value instanceof Date) {
      handleChange('birthDate', dateToString(value))
      setShowCalendar(false)
    }
  }

  const calendarValue = fields.birthDate
    ? new Date(fields.birthDate + 'T00:00:00')
    : null

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col gap-1">
        <h2 className="text-lg font-semibold text-gray-900">
          {mode === 'create' ? 'Nuevo usuario' : 'Editar usuario'}
        </h2>
        <p className="text-sm text-gray-500">
          {mode === 'create'
            ? 'Completa los datos para crear un usuario.'
            : 'Modifica los campos que necesites.'}
        </p>
      </div>

      {/* Fields */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FormField
          id="firstName"
          label="Nombres"
          type="text"
          value={fields.firstName}
          onChange={(val) => handleChange('firstName', val)}
          error={errors.firstName}
          placeholder="Juan"
          required
          leftIcon={<User className="h-4 w-4" />}
        />
        <FormField
          id="lastName"
          label="Apellidos"
          type="text"
          value={fields.lastName}
          onChange={(val) => handleChange('lastName', val)}
          error={errors.lastName}
          placeholder="Pérez"
          required
          leftIcon={<User className="h-4 w-4" />}
        />
        <FormField
          id="rut"
          label="RUT"
          type="text"
          value={fields.rut}
          onChange={(val) => handleChange('rut', val)}
          error={errors.rut}
          placeholder="12345678"
          required
          leftIcon={<CreditCard className="h-4 w-4" />}
        />
        <FormField
          id="dv"
          label="Dígito verificador"
          type="text"
          value={fields.dv}
          onChange={() => {}}
          error={errors.dv}
          placeholder="Auto"
          required
          disabled
        />

        {/* Date picker con react-calendar */}
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="birthDate" required>Fecha de nacimiento</Label>
          <div className="relative">
            {showCalendar && (
              <div
                className="fixed inset-0 z-10"
                onClick={() => setShowCalendar(false)}
              />
            )}
            <button
              id="birthDate"
              type="button"
              onClick={() => setShowCalendar((prev) => !prev)}
              className={[
                'w-full h-10 px-3 rounded-lg border text-sm text-left bg-white',
                'flex items-center gap-2 outline-none transition-all duration-200',
                'focus:ring-2 focus:ring-offset-0',
                errors.birthDate
                  ? 'border-red-400 focus:border-red-500 focus:ring-red-500'
                  : 'border-gray-300 focus:border-blue-500 focus:ring-blue-500',
              ].join(' ')}
            >
              <CalendarDays className="h-4 w-4 text-gray-400 shrink-0" />
              <span className={fields.birthDate ? 'text-gray-900' : 'text-gray-400'}>
                {fields.birthDate ? formatDisplay(fields.birthDate) : 'Seleccionar fecha'}
              </span>
            </button>
            {showCalendar && (
              <div className="absolute top-full left-0 mt-1 z-20 rounded-xl shadow-xl border border-gray-100 overflow-hidden">
                <ReactCalendar
                  onChange={handleDateChange}
                  value={calendarValue}
                  maxDate={new Date()}
                  locale="es-CL"
                />
              </div>
            )}
          </div>
          <ErrorMessage message={errors.birthDate} />
        </div>

        <FormField
          id="email"
          label="Correo electrónico"
          type="email"
          value={fields.email}
          onChange={(val) => handleChange('email', val)}
          error={errors.email}
          placeholder="juan@correo.com"
          required
          leftIcon={<Mail className="h-4 w-4" />}
        />
        <div className="sm:col-span-2">
          <FormField
            id="password"
            label="Contraseña"
            type={showPassword ? 'text' : 'password'}
            value={fields.password}
            onChange={(val) => handleChange('password', val)}
            error={errors.password}
            placeholder={mode === 'edit' ? 'Dejar vacío para no cambiar' : '••••••••'}
            required={mode === 'create'}
            optional={mode === 'edit'}
            leftIcon={<Lock className="h-4 w-4" />}
            rightIcon={
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            }
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-2 pt-2">
        <Button variant="secondary" size="md" onClick={onCancel} disabled={submitting}>
          Cancelar
        </Button>
        <Button variant="primary" size="md" loading={submitting} onClick={handleSubmit}>
          {mode === 'create' ? 'Crear usuario' : 'Guardar cambios'}
        </Button>
      </div>
    </div>
  )
}

export default UserForm
