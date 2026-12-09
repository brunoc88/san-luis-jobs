import requireSession from "@/domain/auth/requireSession"
import errorHandler from "@/lib/errors/errorHandler"
import { rateLimitConfig } from "@/lib/rate-limit/rateLimitConfig"
import { rateLimiter } from "@/lib/rate-limit/rateLimiter"
import { userService } from "@/services/user.service"
import { NextResponse } from "next/server"

export const PATCH = async (req: Request) => {
    try {
        const userId = await requireSession()

        const allowedByUserId = rateLimiter(
            `change-cv:user:${userId}`,
            rateLimitConfig.changeCv.user.limit,
            rateLimitConfig.changeCv.user.windowMs
        )

        if (!allowedByUserId) {
            return NextResponse.json(
                { error: "Demasiados intentos. Intente nuevamente más tarde." },
                { status: 429 }
            )
        }

        const formData = await req.formData()
        const rawCvFile = formData.get('cvFile')
        if (!(rawCvFile instanceof File) || rawCvFile.size === 0) {
            return NextResponse.json(
                { error: "Debe seleccionar un archivo." },
                { status: 400 }
            )
        }

        await userService.uploadCvFile(userId, rawCvFile)
        return NextResponse.json({ ok: true }, { status: 200 })
    } catch (error) {
        return errorHandler(error)
    }
}