import requireSession from "@/domain/auth/requireSession"
import errorHandler from "@/lib/errors/errorHandler"
import { validateRequest } from "@/lib/validateRequest"
import { NextResponse } from "next/server"
import { ChangeDescriptionSchema } from "@/lib/schemas/user/change-bio.schema"
import { userService } from "@/services/user.service"
import { rateLimitConfig } from "@/lib/rate-limit/rateLimitConfig"
import { rateLimiter } from "@/lib/rate-limit/rateLimiter"

export const PATCH = async (req: Request) => {
    try {
        const userId = await requireSession()

        const validate = await validateRequest(req, ChangeDescriptionSchema)
        if (!validate?.ok) {
            return NextResponse.json({ error: validate?.error }, { status: validate.status })
        }

        const allowedByUserId = rateLimiter(
            `update-bio:user:${userId}`,
            rateLimitConfig.updateBio.user.limit,
            rateLimitConfig.updateBio.user.windowMs
        )

        if (!allowedByUserId) {
            return NextResponse.json(
                { error: "Demasiados intentos. Intente nuevamente más tarde." },
                { status: 429 }
            )
        }

        await userService.changeDescription(userId, validate.data?.description)
        return NextResponse.json({ ok: true }, { status: 200 })
    } catch (error) {
        return errorHandler(error)
    }
}