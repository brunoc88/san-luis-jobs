import { NextResponse } from "next/server"
import { testCloudinaryUpload } from "@/lib/cloudinary.v2"

export const GET = async () => {
    try {
        const result = await testCloudinaryUpload()

        return NextResponse.json({ ok: true, result })
    } catch {
        return NextResponse.json(
            { ok: false, error: "Cloudinary connection failed" },
            { status: 500 }
        )
    }
}