import { NextResponse } from "next/server"
import { testCloudinaryConnection } from "@/lib/cloudinary.v2"

export const GET = async () => {
    try {
        const result = await testCloudinaryConnection()

        return NextResponse.json({ ok: true, result })
    } catch {
        return NextResponse.json(
            { ok: false, error: "Cloudinary connection failed" },
            { status: 500 }
        )
    }
}