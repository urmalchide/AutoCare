export const Role = {
    Admin: 'Admin',
    Manager: 'Manager'
} as const

export type UserRole = typeof Role[keyof typeof Role]

export interface User{
    id:number,
    name:string,
    email:string,
    password:string,
    role?:string
}

export interface SigninUserResponse{
    status : number
    data : User
    error? : unknown
}