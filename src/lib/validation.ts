import { z } from "zod";

export const phoneSchema = z
    .string()
    .regex(/^09\d{9}$/, "Invalid Iranian phone number (must start with 09 and be 11 digits)");

export const loginSchema = z.object({
    phone: phoneSchema,
});

export type LoginFormValues = z.infer<typeof loginSchema>;
