import { ValidationResult } from "@/types/user/user.validateRequest.type"

import userRegisterSchema from "./schemas/user/user.registerSchema"
import { RegisterUserInput } from "@/types/user/user.register.type"

const validateUserRequest = (formData: FormData): ValidationResult => {

    const data = {
        email: formData.get('email')?.toString() || "",
        username: formData.get('username')?.toString() || "",
        password: formData.get('password')?.toString() || "",
        password2: formData.get('password2')?.toString() || "",
        description: formData.get('description')?.toString() || ""
    }

    const rawFile = formData.get('file')
    const rawCvFile = formData.get('cvFile')

    const file =
        rawFile instanceof File && rawFile.size > 0
            ? rawFile
            : null

    const cvFile =
        rawCvFile instanceof File && rawCvFile.size > 0
            ? rawCvFile
            : null

    const parsed = userRegisterSchema.safeParse(data)

    if (!parsed.success) {
        return {
            ok: false,
            error: parsed.error.flatten().fieldErrors,
            status: 400
        }
    }

    const { password2, ...userData } = parsed.data

    const normalizedUserData: RegisterUserInput = {
        ...userData,
        description: userData.description ?? null
    }

    return {
        ok: true,
        data: normalizedUserData,
        file,
        cvFile
    }
}

export default validateUserRequest