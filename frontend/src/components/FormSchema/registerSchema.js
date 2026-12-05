import { z } from "zod";

export const registerSchema = z.object({
    name: z.string().min(3, "Name must contain at least 3 characters"),

    email: z.string().email("Invalid email"),

    age:z.coerce.number().min(18,"enter a valid age"),
    password: z.string().min(8, "Password must contain at least 6 characters")
});
