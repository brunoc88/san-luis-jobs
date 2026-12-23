import { NextResponse } from "next/server"
import { testCloudinaryUpload } from "@/lib/cloudinary.v2"

export const GET = async () => {
    try {
        const result = await testCloudinaryUpload()

        return NextResponse.json({ ok: true, result })
    } catch (error){
        console.error("TEST CLOUDINARY ERROR:", error)

        return NextResponse.json(
            {
                ok: false,
                error: error instanceof Error ? error.message : String(error),
            },
            { status: 500 }
        )
    }
}