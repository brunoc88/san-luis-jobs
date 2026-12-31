import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { BadRequestError, UnauthorizedError } from "@/lib/errors/appError"
import errorHandler from "@/lib/errors/errorHandler"
import { rateLimitConfig } from "@/lib/rate-limit/rateLimitConfig"
import { rateLimiter } from "@/lib/rate-limit/rateLimiter"
import { userService } from "@/services/user.service"
import { getServerSession } from "next-auth"
import { NextResponse } from "next/server"

export const PATCH = async () => {
    try {
        const session = await getServerSession(authOptions)
        if (!session?.user?.id) throw new UnauthorizedError()

        const id = Number(session.user.id)
        if (isNaN(id)) throw new BadRequestError()
        const authMethod = session.user.authMethod
        
        const allowedByUserId = rateLimiter(
            `deactivate-my-account:user:${id}`,
            rateLimitConfig.deactivateMyAccount.user.limit,
            rateLimitConfig.deactivateMyAccount.user.windowMs
        )

        if (!allowedByUserId) {
            return NextResponse.json(
                { error: "Demasiados intentos. Intente nuevamente más tarde." },
                { status: 429 }
            )
        }


        await userService.deactivateMyGoogleAccount(id, authMethod)
        return NextResponse.json({ ok: true }, { status: 200 })
    } catch (error) {
        return errorHandler(error)
    }
}