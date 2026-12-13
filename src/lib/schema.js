import z from "zod"

export const search = z.string().trim().min(1)
