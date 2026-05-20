import { useState, useEffect } from 'react'
import { User, CreateUserDTO, UpdateUserDTO } from '../types/user.types'
import { calcularDV } from '../utils/validators'

function normalizeBirthDate(date: string): string {
  if (!date) return ''
  return date.split('T')[0]
}
 
type UserFormMode = 'create' | 'edit'

interface UserFormFields {
    firstName: string
    lastName: string
    rut:string
    dv: string
    birthDate: string
    email: string
    password: string
}

interface UserFormErrors {
    firstName?: string
    lastName?: string
    rut?: string
    dv?: string
    birthDate?: string
    email?: string
    password?: string
}

interface UseUserFormReturn {
    fields: UserFormFields
    errors: UserFormErrors
    mode: UserFormMode
    isDirty: boolean
    handleChange: (field: keyof UserFormFields, value:string) => void
    validate: () => boolean
    getCreateDTO:() => CreateUserDTO
    getUpdateDTO: () => UpdateUserDTO
    reset: () => void
}


const emptyFields: UserFormFields = {
    firstName: '',
    lastName: '',
    rut: '',
    dv:'',
    birthDate: '',
    email: '',
    password: ''
}


const useUserForm = (initialUser?: User): UseUserFormReturn => {

    const mode: UserFormMode = initialUser ? 'edit' : 'create'

    const [fields, setFields] =  useState<UserFormFields>(() =>
        initialUser
        ?   {
            firstName: initialUser.firstName,
            lastName: initialUser.lastName,
            rut: String(initialUser.rut),
            dv: initialUser.dv,
            birthDate: normalizeBirthDate(initialUser.birthDate),
            email: initialUser.email,
            password: '',
            }
        : emptyFields
    )

    const [errors, setErrors] = useState<UserFormErrors>({})
    const [isDirty, setIsDirty] = useState(false)

     useEffect(() => {
        if (initialUser) {
        setFields({
            firstName: initialUser.firstName,
            lastName: initialUser.lastName,
            rut: String(initialUser.rut),
            dv: initialUser.dv,
            birthDate: normalizeBirthDate(initialUser.birthDate),
            email: initialUser.email,
            password: '',
        })
        setErrors({})
        setIsDirty(false)
        }
    }, [initialUser?.id])

    const handleChange = (field: keyof UserFormFields, value: string): void => {
        if (field === 'rut') {
            const onlyDigits = value.replace(/\D/g, '').slice(0, 8)
            const numRut = Number(onlyDigits)
            const dv = onlyDigits.length >= 7 && numRut > 0
                ? calcularDV(numRut)
                : ''
            setFields((prev) => ({ ...prev, rut: onlyDigits, dv }))
            setErrors((prev) => ({ ...prev, rut: undefined, dv: undefined }))
        } else {
            setFields((prev) => ({ ...prev, [field]: value }))
            setErrors((prev) => ({ ...prev, [field]: undefined }))
        }
        setIsDirty(true)
    }

    const validate = (): boolean => {
        const newErrors: UserFormErrors = {}
    
        if (!fields.firstName.trim())
        newErrors.firstName = 'El nombre es requerido'
    
        if (!fields.lastName.trim())
        newErrors.lastName = 'El apellido es requerido'
    
        if (!fields.rut.trim()) {
        newErrors.rut = 'El RUT es requerido'
        } else if (isNaN(Number(fields.rut))) {
        newErrors.rut = 'El RUT debe ser numérico'
        }
    
        if (!fields.dv.trim())
        newErrors.dv = 'El dígito verificador es requerido'
    
        if (!fields.birthDate)
        newErrors.birthDate = 'La fecha de nacimiento es requerida'
    
        if (!fields.email.trim()) {
        newErrors.email = 'El correo es requerido'
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
        newErrors.email = 'El correo no es válido'
        }
    
        if (mode === 'create') {
        if (!fields.password)
            newErrors.password = 'La contraseña es requerida'
        else if (fields.password.length < 8)
            newErrors.password = 'La contraseña debe tener al menos 8 caracteres'
        }
    
        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }
    
    const getCreateDTO = (): CreateUserDTO => ({
        firstName: fields.firstName.trim(),
        lastName: fields.lastName.trim(),
        rut: Number(fields.rut),
        dv: fields.dv.trim(),
        birthDate: fields.birthDate,
        email: fields.email.trim(),
        password: fields.password,
    })
    
    const getUpdateDTO = (): UpdateUserDTO => {
        const dto: UpdateUserDTO = {}
        if (fields.firstName.trim()) dto.firstName = fields.firstName.trim()
        if (fields.lastName.trim()) dto.lastName = fields.lastName.trim()
        if (fields.rut) dto.rut = Number(fields.rut)
        if (fields.dv.trim()) dto.dv = fields.dv.trim()
        if (fields.birthDate) dto.birthDate = fields.birthDate
        if (fields.email.trim()) dto.email = fields.email.trim()
        if (fields.password) dto.password = fields.password
        return dto
    }
    
    const reset = (): void => {
        setFields(emptyFields)
        setErrors({})
        setIsDirty(false)
    }
    
    return {
        fields,
        errors,
        mode,
        isDirty,
        handleChange,
        validate,
        getCreateDTO,
        getUpdateDTO,
        reset,
    }
}
 
export default useUserForm


