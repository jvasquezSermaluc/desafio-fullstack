
export interface ApiResponse<T> {
    data: T
    messagge: string
    success: boolean
}

export interface PaginatedResponse<T>{
    data: T[]
    totalElements: number
    totalPages: number
    currentPage: number
    pageSize: number
}