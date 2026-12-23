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
            `change-pic:user:${userId}`,
            rateLimitConfig.changePic.user.limit,
            rateLimitConfig.changePic.user.windowMs
        )

        if (!allowedByUserId) {
            return NextResponse.json(
                { error: "Demasiados intentos. Intente nuevamente más tarde." },
                { status: 429 }
            )
        }

        const formData = await req.formData()
        const rawImageFile = formData.get('file')

        if (!(rawImageFile instanceof File) || rawImageFile.size === 0) {
            return NextResponse.json(
                { error: "Debe seleccionar una imagen." },
                { status: 400 }
            )
        }

        await userService.uploadPicProfile(userId, rawImageFile)
        return NextResponse.json({ ok: true }, { status: 200 })
    } catch (error) {
        console.log('error controller:', error)
        return errorHandler(error)
    }
}