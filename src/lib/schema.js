import z from "zod"

// slug valido, entero positivo
export const slugSchema = z.coerce.number().int().positive()
