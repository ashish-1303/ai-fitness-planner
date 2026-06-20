import { z } from "zod";
export const registerSchema = z.object({
  name: z
  .string()
  .trim()
  .min(3, "Name must contain atleast 3 characters!")
  .regex(/^[A-Za-z\s]+$/, "Name must contain only alphabets!"), 

  email: z
  .email("Invalid email!")
  .trim(),

  password: z
  .string()
  .min(6, "Password must contain atleast 6 characters!")
  .max(20, "Password cannot exceed 20 characters!"),
});
export const loginSchema = z.object({
  email: z
  .email("Invalid email!")
  .trim(),
  
  password: z
  .string()
  .min(1, "Password is required!"),
});
export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
