import * as z from "zod";

const createProductValidationSchema = z.object({
    name: z.string().min(3, {error: "Name must be 3 chars long"}),
    slug: z.string().min(3, {error: "Slug must be 3 chars long"}),
    description: z.string().min(3, {error: "Description must be 3 chars long"}),
    image: z.string().min(3, {error: "Image must be 3 chars long"}),
    price: z.number().min(1)
})

export {createProductValidationSchema}