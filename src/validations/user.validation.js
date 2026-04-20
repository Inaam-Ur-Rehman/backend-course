import * as z from "zod";

const userValidationSchema = z.object({
    name: z.string().min(3, {error: "username must be 3 chars long"}),
    email: z.email(),
    password: z.string().min(8, {error: "Password must be 8 chars long"})
})

const loginUserSchema = z.object({
    email: z.email(),
    password: z.string().min(1),
})

export {userValidationSchema,loginUserSchema}