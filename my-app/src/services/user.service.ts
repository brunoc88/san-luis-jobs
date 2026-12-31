import { RegisterUserInput, CreateUserData } from "@/types/user/user.register.type"
import bcrypt from "bcryptjs"
import { uploadFile, deleteFile } from "@/lib/cloudinary.v2"
import { userRepo } from "@/repositories/user.repository"
import crypto from 'crypto'
import { verificationTokenRepo } from "@/repositories/verificationToken.repository"
import { BadRequestError, ConflictError, ForbiddenError, NotFoundError } from "@/lib/errors/appError"
import { requireActiveUserById } from "@/domain/auth/requireActiveUserById"
import { UserInfoDto } from "@/types/user/user.info.type"
import { jobRepo } from "@/repositories/job.repository"


export const userService = {
    createAccount: async (
        data: RegisterUserInput,
        imageFile: File | null,
        cvFile: File | null
    ): Promise<{ email: string; token: string }> => {

        const { email, username, password, description } = data

        const hashedPassword = await bcrypt.hash(password, 10)

        let imageUrl = "/default-avatar.png"
        let imagePublicId: string | null = null

        let cvUrl: string | null = null
        let cvPublicId: string | null = null

        try {

            if (imageFile) {
                const uploadResult = await uploadFile(imageFile, {
                    folder: "users",
                    maxSize: 5 * 1024 * 1024,
                    allowedMimeTypes: [
                        "image/jpeg",
                        "image/png",
                        "image/webp"
                    ],
                    resourceType: "image"
                })

                imageUrl = uploadResult.url
                imagePublicId = uploadResult.publicId
            }

            if (cvFile) {
                const uploadResult = await uploadFile(cvFile, {
                    folder: "users-cv",
                    maxSize: 10 * 1024 * 1024,
                    allowedMimeTypes: [
                        "application/pdf",
                        "application/msword",
                        "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                    ],
                    resourceType: "raw"
                })

                cvUrl = uploadResult.url
                cvPublicId = uploadResult.publicId
            }

            const user: CreateUserData = {
                email,
                username,
                password: hashedPassword,
                description: description || "sin descripcion",
                pic: imageUrl,
                picPublicId: imagePublicId,
                cv: cvUrl,
                cvPublicId
            }

            const createdUser = await userRepo.create(user)

            const token = crypto.randomBytes(32).toString("hex")

            const tokenHash = crypto
                .createHash("sha256")
                .update(token)
                .digest("hex")

            const expiresAt = new Date(
                Date.now() + 24 * 60 * 60 * 1000
            )

            await verificationTokenRepo.create({
                token: tokenHash,
                userId: createdUser.id,
                expiresAt
            })

            return {
                email,
                token
            }

        } catch (error) {

            if (imagePublicId) {
                await deleteFile(imagePublicId, "image")
            }

            if (cvPublicId) {
                await deleteFile(cvPublicId, "raw")
            }

            throw error
        }
    },

    confirmAccount: async (id: number, token: string) => {
        const user = await userRepo.findById(id)

        if (!user) throw new NotFoundError()
        if (user.isActive) throw new BadRequestError('cuenta ya activa')
        else await userRepo.active(user.id)

        await verificationTokenRepo.delete(token)
        return
    },

    getUserInfo: async (id: number, username: string) => {
        const user = await requireActiveUserById(id)

        const userData = await userRepo.findByUsername(username)

        if (!userData) {
            throw new NotFoundError('Perfil no encontrado')
        }

        if (!userData.isActive || userData.isSuspended) {
            throw new ForbiddenError('Perfil no disponible')
        }

        const userInfo: UserInfoDto = {
            username: userData.username,
            pic: userData.pic,
            isPublic: userData.visibility
        }

        if (user.id !== userData.id && !userData.visibility) {
            return userInfo
        }

        userInfo.email = userData.email
        userInfo.description = userData.description

        return userInfo
    },

    getUserJobs: async (
        id: number,
        username: string,
        page: number,
        search?: string,
        sort: 'recent' | 'alphabetical' = 'recent'
    ) => {

        const user = await requireActiveUserById(id)

        const userData = await userRepo.findByUsername(username)

        if (!userData) throw new NotFoundError()

        if (user.id !== userData.id && !userData.visibility) {
            throw new ForbiddenError()
        }

        const limit = 5
        const skip = (page - 1) * limit
        const take = limit + 1

        const jobs = await jobRepo.findAllActiveJobsByUserId(
            userData.id,
            skip,
            take,
            search,
            sort
        )

        const hasNextPage = jobs.length > limit

        return {
            jobs: jobs
                .slice(0, limit)
                .map(j => ({
                    id: j.id,
                    title: j.title,
                    ...(user.id === userData.id && { state: j.state }),
                    date: j.createdAt
                })),
            hasNextPage
        }
    },

    getUserSavedJobs: async (
        id: number,
        username: string,
        page: number,
        search?: string,
        sort: 'recent' | 'alphabetical' = 'recent'
    ) => {

        const user = await requireActiveUserById(id)

        const userData = await userRepo.findByUsername(username)

        if (!userData) throw new NotFoundError()

        if (user.id !== userData.id) {
            throw new ForbiddenError()
        }

        const limit = 5
        const skip = (page - 1) * limit
        const take = limit + 1

        const savedJobs = await jobRepo.findSavedJobsByUserId(
            userData.id,
            skip,
            take,
            search,
            sort
        )

        const hasNextPage = savedJobs.length > limit

        return {
            jobs: savedJobs
                .slice(0, limit)
                .map(s => ({
                    id: s.job.id,
                    title: s.job.title,
                    state: s.job.state,
                    date: s.job.createdAt
                })),
            hasNextPage
        }
    },

    deactivateMyAccount: async (id: number, password: string) => {
        const user = await requireActiveUserById(id)

        const userData = await userRepo.findById(user.id)
        if (!userData) throw new NotFoundError()

        const isValid = await bcrypt.compare(password, userData.password)
        if (!isValid) throw new BadRequestError('password incorrecto')

        await jobRepo.deactivateAllMyJobsById(userData.id)

        await jobRepo.deleteAllMySavedJobsById(userData.id)

        await userRepo.deactivateMyAccountById(userData.id)
    },

    changePrivacy: async (id: number) => {
        const user = await requireActiveUserById(id)

        const userData = await userRepo.findById(user.id)
        if (!userData) throw new NotFoundError()

        if (userData.visibility) await userRepo.changePrivacyById(userData.id, false)
        else await userRepo.changePrivacyById(userData.id, true)

    },

    changeUsername: async (id: number, username: string) => {
        const user = await requireActiveUserById(id)

        await userRepo.changeUsernameById(user.id, username)
    },

    changePassword: async (id: number, currentPassword: string, newPassword: string) => {
        const user = await requireActiveUserById(id)

        const userData = await userRepo.findById(user.id)

        if (!userData) throw new NotFoundError()

        const isValid = await bcrypt.compare(currentPassword, userData.password)

        if (!isValid) throw new BadRequestError('La contraseña actual es incorrecta')

        const newHashedPassword = await bcrypt.hash(newPassword, 10)

        await userRepo.changePasswordById(user.id, newHashedPassword)
    },

    requestChangeEmail: async (id: number, email: string) => {
        const user = await requireActiveUserById(id)

        const userData = await userRepo.findById(id)
        if (!userData) throw new NotFoundError()

        if (userData.email === email) {
            throw new BadRequestError('El nuevo email debe ser diferente al actual')
        }

        const emailInUse = await userRepo.findByEmail(email)
        if (emailInUse) throw new ConflictError('email no disponible')

        const verificationToken = await verificationTokenRepo.findTokenByUserId(id)

        if (verificationToken) await verificationTokenRepo.delete(verificationToken.token)

        const token = crypto.randomBytes(32).toString("hex")

        const tokenHash = crypto
            .createHash("sha256")
            .update(token)
            .digest("hex")



        const expiresAt = new Date(
            Date.now() + 24 * 60 * 60 * 1000
        )

        await verificationTokenRepo.create({
            token: tokenHash,
            userId: user.id,
            expiresAt
        })

        await userRepo.savePendingEmail(user.id, email)

        return { token }
    },

    changeEmailConfirm: async (token: string) => {
        const tokenData = await verificationTokenRepo.findByToken(token)
        if (!tokenData) throw new NotFoundError()

        const userData = await userRepo.findById(tokenData.userId)
        if (!userData) throw new NotFoundError()

        if (!userData.pendingEmail) throw new ForbiddenError('No existe mail sustito')

        await userRepo.changeEmailById(userData.id, userData.pendingEmail)
        await verificationTokenRepo.delete(tokenData.token)
    },

    uploadCvFile: async (id: number, cvFile: File) => {
        const user = await requireActiveUserById(id)

        const userData = await userRepo.findById(user.id)

        if (!userData) throw new NotFoundError()

        let cvUrl: string | null = null
        let cvPublicId: string | null = null

        try {
            const uploadResult = await uploadFile(cvFile, {
                folder: "users-cv",
                maxSize: 10 * 1024 * 1024,
                allowedMimeTypes: [
                    "application/pdf",
                    "application/msword",
                    "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                ],
                resourceType: "raw"
            })

            cvUrl = uploadResult.url
            cvPublicId = uploadResult.publicId

            await userRepo.uploadCv(user.id, {
                cv: cvUrl,
                cvPublicId
            })

        } catch (error) {
            if (cvPublicId) {
                await deleteFile(cvPublicId, "raw")
            }

            throw error
        }

        // Eliminamos el CV anterior después de actualizar la DB.
        if (userData.cvPublicId) {
            await deleteFile(userData.cvPublicId, "raw")
        }
    },

    uploadPicProfile: async (id: number, imageFile: File) => {
        const user = await requireActiveUserById(id)

        const userData = await userRepo.findById(user.id)

        if (!userData) throw new NotFoundError()

        let imagePublicId: string | null = null

        try {
            const uploadResult = await uploadFile(imageFile, {
                folder: "users",
                maxSize: 5 * 1024 * 1024,
                allowedMimeTypes: [
                    "image/jpeg",
                    "image/png",
                    "image/webp"
                ],
                resourceType: "image"
            })

            imagePublicId = uploadResult.publicId

            await userRepo.uploadPicProfile(user.id, {
                pic: uploadResult.url,
                picPublicId: imagePublicId
            })

        } catch (error) {
            if (imagePublicId) {
                await deleteFile(imagePublicId, "image")
            }

            throw error
        }

        // Eliminamos la imagen anterior después de actualizar la DB.
        if (userData.picPublicId) {
            try {
                await deleteFile(userData.picPublicId, "image")
            } catch (e) {
                console.error("No se pudo borrar la imagen anterior:", e)
            }
        }
    },

    checkAccountState: async (id: number) => {
        const user = await userRepo.findById(id)

        if (!user) throw new NotFoundError()

        return {
            id: user.id,
            username: user.username,
            email: user.email,
            visibility: user.visibility,
            pic: user.pic,
            role: user.role,
            isActive: user.isActive,
            isSuspended: user.isSuspended
        }
    },

    changeDescription: async (id: number, description: string) => {
        const user = await requireActiveUserById(id)

        await userRepo.updateDescriptionById(user.id, description)
    },

    deactivateMyGoogleAccount: async (id: number, authMethod: 'credentials' | 'google' | undefined) => {
        const user = await requireActiveUserById(id)
        if (authMethod !== 'google') throw new ForbiddenError()

        const userData = await userRepo.findById(user.id)
        if (!userData) throw new NotFoundError()

        await jobRepo.deactivateAllMyJobsById(userData.id)

        await jobRepo.deleteAllMySavedJobsById(userData.id)

        await userRepo.deactivateMyAccountById(userData.id)
    }
}
