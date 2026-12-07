import { JobState, UserRole } from "@prisma/client"

export type UserInfoDto = {
    username: string
    email?:string
    description?: string | null
    pic:string
    isPublic: boolean
    jobs?:{id:number, title:string, state?:JobState, date: Date}[]
    savedJobs?:{id:number, title:string, state:JobState, date: Date}[]
}

export type Account = {
    id:number
    username:string
    email:string
    isActive:boolean
    role: UserRole
}

export type SuspendeAccount = {
    id:number
    username:string
    email:string
    pic:string
}

export type BasicInfo = {
    username:string
    pic:string
    isPublic:boolean
    email?:string
    description?:string
}