import { JobQuerySchema } from "./schemas/job/job.query.schema"
import { z } from "zod"

type QueryValidationResult =
    | {
        ok: false
        error: Record<string, string[] | undefined>
        status: number
    }
    | {
        ok: true
        data: z.infer<typeof JobQuerySchema>
    }

export const validateQueryParams = (
    searchParams: URLSearchParams
): QueryValidationResult => {

    const parsed = JobQuerySchema.safeParse({
        page: searchParams.get("page") ?? undefined,
        limit: searchParams.get("limit") ?? undefined,
        search: searchParams.get("search") ?? undefined,
        locationId: searchParams.get("locationId") ?? undefined,
        schedule: searchParams.get("schedule") ?? undefined,
        modality: searchParams.get("modality") ?? undefined,
        sort: searchParams.get("sort") ?? undefined
    })

    if (!parsed.success) {
        return {
            ok: false,
            error: parsed.error.flatten().fieldErrors,
            status: 400
        }
    }

    return {
        ok: true,
        data: parsed.data
    }
}