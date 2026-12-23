import { NextResponse } from "next/server"
import { testCloudinaryUpload } from "@/lib/cloudinary.v2"

export const GET = async () => {
    try {
        const result = await testCloudinaryUpload()

        return NextResponse.json({ ok: true, result })
    }  catch (error) {
    console.error(
        "TEST CLOUDINARY ERROR:",
        JSON.stringify(error, Object.getOwnPropertyNames(error), 2)
    )

    return NextResponse.json(
        {
            ok: false,
            error: JSON.parse(
                JSON.stringify(error, Object.getOwnPropertyNames(error))
            ),
        },
        { status: 500 }
    )
}
}