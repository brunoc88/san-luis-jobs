import { requireActiveUserById } from "@/domain/auth/requireActiveUserById"
import { requireAdmin } from "@/domain/auth/requireAdmin"
import { requireActiveJobById } from "@/domain/job/requireActiveJobById"
import { requireActiveLocationById } from "@/domain/location/requireActiveLocationById"
import { BadRequestError, ConflictError, ForbiddenError, NotFoundError } from "@/lib/errors/appError"
import { jobRepo } from "@/repositories/job.repository"
import { userRepo } from "@/repositories/user.repository"
import { warningRepo } from "@/repositories/warning.repository"
import { CreateJobDto, EditJobDto, JobDetailsDto, SaveJobDto } from "@/types/job/job.type"
import { mailService } from "./mail.service"
import { ComplaintReason, JobState, Prisma } from "@prisma/client"
import { applicationRepo } from "@/repositories/application.repository"
import { complaintRepo } from "@/repositories/complaint.repository"
import { JobQueryDto } from "@/lib/schemas/job/job.query.schema"
import { JobRegisterInput } from "@/lib/schemas/job/job.register.schema"

export const jobService = {
    create: async (
        userId: number,
        data: JobRegisterInput
    ): Promise<number> => {

        const user = await requireActiveUserById(userId)

        await requireActiveLocationById(data.locationId)

        const jobToCreate = {
            ...data,
            salary: data.salary ?? null,
            applicationLimit: data.applicationLimit ?? null,
            userId: user.id
        }

        const job = await jobRepo.create(jobToCreate)

        return job.id
    },

    deleteJob: async (userId: number, jobId: number): Promise<void> => {
        const user = await requireActiveUserById(userId)

        const job = await requireActiveJobById(jobId)

        if (user.id !== job.autorId) throw new ForbiddenError('No tenés permiso para eliminar este empleo')

        await jobRepo.delete(jobId)

        return
    },

    suspendJob: async (
        userId: number,
        jobId: number,
        data: { reason: string }
    ): Promise<void> => {

        const user = await requireActiveUserById(userId)

        const job = await requireActiveJobById(jobId)

        requireAdmin(user.role)


        if (user.id === job.autorId) {
            throw new ForbiddenError()
        }


        const author = await userRepo.findById(job.autorId)
        if (!author) throw new NotFoundError()

        const sameRole = user.role === author.role
        const adminSuspendingSuperAdmin =
            user.role === "admin" &&
            author.role === "superAdmin"

        if (sameRole) throw new ForbiddenError()
        if (adminSuspendingSuperAdmin) throw new ForbiddenError()


        await jobRepo.suspend(jobId)


        const warningToCreate = {
            userId: author.id,
            reason: data.reason,
            jobId,
            adminId: user.id
        }

        await warningRepo.create(warningToCreate)


        const warningCount = await warningRepo.count(author.id)


        if (warningCount === 5) {

            await jobRepo.suspendAllByAuthorId(author.id)
            await userRepo.suspend(author.id)

            mailService.sendAccountSuspendedEmail(author.email)
        } else {
            mailService.sendJobSuspendedEmail(author.email, job.title, data.reason)
        }
    },

    saveJob: async (userId: number, jobId: number): Promise<void> => {
        const user = await requireActiveUserById(userId)
        const job = await requireActiveJobById(jobId)

        if (user.id === job.autorId) throw new ForbiddenError("No puedes guardar tu misma publicacion")
        if (job.state === JobState.finished) throw new ForbiddenError("No es posible guardar una publicación finalizada.")

        const data: SaveJobDto = {
            userId: user.id,
            jobId: job.id
        }

        await jobRepo.saveJob(data)
        return
    },

    unsaveJob: async (
        userId: number,
        jobId: number
    ): Promise<void> => {

        await requireActiveUserById(userId)

        const savedJob = await jobRepo.getSavedJob(userId, jobId)

        if (!savedJob) {
            throw new NotFoundError()
        }

        await jobRepo.removeSavedJob(userId, jobId)
    },

    applyJob: async (userId: number, jobId: number): Promise<void> => {
        const user = await requireActiveUserById(userId)
        const job = await requireActiveJobById(jobId)

        if (job.state !== JobState.active) {
            throw new ForbiddenError("No es posible postularte en estos momentos.")
        }

        if (user.id === job.autorId) {
            throw new ForbiddenError("No puedes postularte a tu misma publicación")
        }

        const userData = await userRepo.findById(user.id)

        if (!userData?.cv) {
            throw new BadRequestError("Necesita cargar su cv")
        }

        const alreadyApplied = await applicationRepo.findByUserAndJob(
            user.id,
            job.id
        )

        if (alreadyApplied) {
            throw new ConflictError("Ya estás postulado a esta publicación")
        }

        const thisJob = await jobRepo.findJobById(job.id)

        const author = await userRepo.findById(job.autorId)

        if (!author?.email) {
            throw new NotFoundError("No se encontró el correo del autor de la publicación.")
        }

        if (thisJob?.applicationLimit) {
            const count = await applicationRepo.count(job.id)

            await applicationRepo.create(job.id, user.id)

            if (count + 1 === thisJob.applicationLimit) {
                await jobRepo.finishJob(job.id)
            }


            await mailService.sendApplicationEmail(author?.email, userData.email, job.title, userData.cv)

            return
        }

        await applicationRepo.create(job.id, user.id)

        await mailService.sendApplicationEmail(author?.email, userData.email, job.title, userData.cv)
        return
    },

    changeJobStatus: async (
        userId: number,
        jobId: number,
        state: JobState
    ): Promise<void> => {
        const user = await requireActiveUserById(userId)
        const job = await requireActiveJobById(jobId)

        if (user.id !== job.autorId) {
            throw new ForbiddenError()
        }

        if (job.state === JobState.finished) {
            const jobData = await jobRepo.findJobById(job.id)

            if (jobData?.applicationLimit) {
                const count = await applicationRepo.count(job.id)

                if (count >= jobData.applicationLimit) {
                    throw new BadRequestError(
                        "No es posible cambiar el estado porque la publicación ya alcanzó el límite de postulaciones. Aumentá el límite antes de reactivarla."
                    )
                }
            }
        }

        await jobRepo.changeJobStatus(state, job.id)
    },

    reportJob: async (
        userId: number,
        jobId: number,
        data: {
            reason: ComplaintReason
            explanation: string | null
        }
    ): Promise<void> => {
        const user = await requireActiveUserById(userId)
        const job = await requireActiveJobById(jobId)

        if (user.id === job.autorId) {
            throw new ForbiddenError("No puedes denunciar tu propia publicación.")
        }

        const complaintAlreadyExists = await complaintRepo.findByUserAndJob(userId, jobId)

        if (complaintAlreadyExists) {
            throw new ConflictError("Ya has denunciado esta publicación.")
        }

        const complaint = {
            userId,
            jobId,
            reason: data.reason,
            explanation: data.explanation
        }

        await complaintRepo.create(complaint)
        return
    },

    getJobDetailsById: async (jobId: number, userId?: number | null) => {
        const job = await requireActiveJobById(jobId)
        const jobData = await jobRepo.findJobDetailsById(job.id)

        if (!jobData) {
            throw new NotFoundError()
        }

        const jobDetails: JobDetailsDto = {
            id: jobData.id,
            author: {
                username: jobData.user.username,
                pic: jobData.user.pic,
                id: jobData.user.id
            },
            title: jobData.title,
            state: jobData.state,
            date: jobData.createdAt,
            location: {
                id: jobData.location.id,
                name: jobData.location.name
            },
            schedule: jobData.schedule,
            modality: jobData.modality,
            salary: jobData.salary,
            description: jobData.description,
            owner: false
        }



        if (userId) {
            const user = await requireActiveUserById(userId)

            jobDetails.owner = user.id === jobData.user.id

            if (!jobDetails.owner) {
                const alreadyApplied = await applicationRepo.findByUserAndJob(user.id, job.id)
                const alreadySaved = await jobRepo.getSavedJob(userId, jobData.id)

                if (alreadyApplied) {
                    jobDetails.alreadyApplied = true
                }
                else {
                    jobDetails.alreadyApplied = false
                    if (jobData?.applicationLimit) {
                        let numberOfApplicants = await applicationRepo.count(job.id)
                        jobDetails.applicationLimit = jobData.applicationLimit
                        jobDetails.numberOfApplicants = numberOfApplicants
                    }
                }

                if (alreadySaved) {
                    jobDetails.alreadySaved = true
                }
                else {
                    jobDetails.alreadySaved = false
                }

                const hasReportedJob = await complaintRepo.hasUserReportedJob(jobData.id, user.id)
                if (hasReportedJob) {
                    jobDetails.hasReportedJob = true
                }
                else {
                    jobDetails.hasReportedJob = false
                }

                const authorRole = await userRepo.findById(jobData.user.id)

                if (user.role !== "common" && authorRole) {
                    const canSuspend =
                        (user.role === "admin" && authorRole.role === "common") ||
                        (user.role === "superAdmin" && authorRole.role !== "superAdmin")

                    if (canSuspend) {
                        jobDetails.canSuspendJob = true
                    }
                    else jobDetails.canSuspendJob = false
                }


            } else {
                if (jobData?.applicationLimit) {
                    let numberOfApplicants = await applicationRepo.count(job.id)
                    jobDetails.applicationLimit = jobData.applicationLimit
                    jobDetails.numberOfApplicants = numberOfApplicants
                }
            }

        }


        return jobDetails

    },

    getJobs: async (filter: JobQueryDto) => {
        const skip = (filter.page - 1) * filter.limit

        const where: Prisma.JobWhereInput = {
            isActive: true,
            isSuspended: false,
            state: JobState.active
        }

        if (filter.search) {
            where.title = {
                contains: filter.search,
                mode: "insensitive"
            }
        }

        if (filter.locationId) {
            where.locationId = filter.locationId
        }

        if (filter.schedule) {
            where.schedule = filter.schedule
        }

        if (filter.modality) {
            where.modality = filter.modality
        }

        let orderBy: Prisma.JobOrderByWithRelationInput[]

        switch (filter.sort) {
            case "alphabetical":
                orderBy = [
                    { title: "asc" },
                    { id: "asc" }
                ]
                break

            case "popular":
                orderBy = [
                    { applications: { _count: "desc" } },
                    { id: "asc" }
                ]
                break

            case "recent":
            default:
                orderBy = [
                    { createdAt: "desc" },
                    { id: "desc" }
                ]
                break
        }

        const jobs = await jobRepo.findAllActiveJobs(
            where,
            skip,
            filter.limit + 1,
            orderBy
        )

        const hasNextPage = jobs.length > filter.limit

        const jobsToReturn = hasNextPage
            ? jobs.slice(0, filter.limit)
            : jobs

        return {
            jobs: jobsToReturn.map(job => ({
                id: job.id,
                title: job.title,
                createdAt: job.createdAt,
                modality: job.modality,
                schedule: job.schedule,
                username: job.user.username,
                locationName: job.location.name,
                applicants: job._count.applications
            })),
            pagination: {
                page: filter.page,
                limit: filter.limit,
                hasNextPage
            }
        }
    },

    editJob: async (
        id: number,
        jobId: number,
        data: JobRegisterInput
    ) => {

        const user = await requireActiveUserById(id)
        const job = await requireActiveJobById(jobId)

        if (user.id !== job.autorId) {
            throw new ForbiddenError()
        }

        const jobApplicants = await applicationRepo.count(job.id)

        if (
            job.state === JobState.active &&
            data.applicationLimit !== undefined &&
            data.applicationLimit <= jobApplicants
        ) {
            throw new BadRequestError(
                "El límite de postulantes no puede ser menor o igual a la cantidad de postulantes actuales."
            )
        }

        const newState =
            job.state === JobState.finished &&
                data.applicationLimit != null &&
                data.applicationLimit > jobApplicants
                ? JobState.active
                : job.state

        await jobRepo.editJobById(job.id, {
            ...data,
            state: newState,
            applicationLimit: data.applicationLimit ?? null,
            salary: data.salary ?? null
        })
    }
}
