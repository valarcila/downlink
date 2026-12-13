import { z } from "zod"

// texto, sin espacios sobrantes y al menos 1 caracter
export const searchSchema = z.string().trim().min(1)
