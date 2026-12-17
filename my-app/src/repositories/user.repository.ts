import { CreateUserData } from "@/types/user/user.register.type"
import { prisma } from "@/lib/prisma"
import { User } from "@prisma/client"

export const userRepo = {
    create: async (data: CreateUserData): Promise<User> => await prisma.user.create({ data }),

    findById: async (id: number): Promise<User | null> => await prisma.user.findUnique({ where: { id } }),

    active: async (id: number) => await prisma.user.update({ data: { isActive: true }, where: { id } }),

    findByEmail: async (email: string): Promise<User | null> => await prisma.user.findUnique({ where: { email } }),

    updatePassword: async (password: string, userId: number): Promise<void> => {
        await prisma.user.update({ data: { password }, where: { id: userId } })
        return
    },

    suspend: async (id: number) => await prisma.user.update({ data: { isActive: false, isSuspended: true }, where: { id } }),

    findByUsername: async (username: string) => {
        return await prisma.user.findUnique({ where: { username, isActive: true, isSuspended: false } })
    },

    deactivateMyAccountById: async (id: number) => {
        await prisma.user.update({ data: { isActive: false }, where: { id } })
    },

    changePrivacyById: async (id: number, visibility: boolean) => {
        await prisma.user.update({ data: { visibility }, where: { id } })
    },

    changeUsernameById: async (id: number, username: string) => {
        return await prisma.user.update({ data: { username }, where: { id } })
    },

    changePasswordById: async (id: number, password: string) => {
        await prisma.user.update({ data: { password }, where: { id } })
    },

    changeEmailById: async (id: number, email: string) => {
        await prisma.user.update({ data: { email, pendingEmail: null }, where: { id } })
    },

    savePendingEmail: async (id: number, email: string) => {
        await prisma.user.update({ data: { pendingEmail: email }, where: { id } })
    },

    uploadCv: async (
        id: number,
        data: {
            cv: string | null,
            cvPublicId: string | null
        }
    ) => {
        await prisma.user.update({
            data,
            where: { id }
        })
    },

    uploadPicProfile: async (
        id: number,
        data: {
            pic: string,
            picPublicId: string | null
        }
    ) => {
        await prisma.user.update({
            data,
            where: { id }
        })
    },

    updateDescriptionById: async (id:number, description:string) => {
        await prisma.user.update({data:{description}, where:{id}})
    }

}