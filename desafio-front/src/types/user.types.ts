
export interface User {
    id: number
    firstName: string
    lastName: string
    rut: number
    dv: string
    birthDate: string
    email: string
}

export interface CreateUserDTO {
    firstName: string
    lastName: string
    rut: number
    dv: string
    birthDate: string
    email: string
    password: string
}

export interface UpdateUserDTO {
    firstName?: string
    lastName?: string
    rut?: number
    dv?: string
    birthDate?: string
    email?: string
    password?:string
}