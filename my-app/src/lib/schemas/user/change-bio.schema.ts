import { z } from "zod"

export const ChangeDescriptionSchema = z.object({
    description: z
        .string()
        .trim()
        .min(1, 'La biografía no puede estar vacía')
        .max(150, 'Máximo 150 caracteres')
})