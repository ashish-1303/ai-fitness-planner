import { z } from "zod";

export const registerSchema = z.object({
  name: z
  .string()
  .trim()
  .min(1, "Name is required!")
  .min(3, "Name must contain atleast 3 characters!")
  .max(20, "Name cannot exceed 20 characters!"),
  email: z
  .email()
  .min(1, "Email is required!")
  .trim()
  .toLowerCase(),
  password: z
  .string()
  .trim()
  .min(1, "Password is required!")
  .min(6, "Password must contain atleast 6 characters!")
  .max(20, "Password cannot exceed 20 characters!")
});
export const loginSchema = z.object({
  email: z
  .email()
  .trim()
  .min(1, "Email is required!")
  .toLowerCase(),
  password: z
  .string()
  .trim()
  .min(1, "Password is required!")
  .min(6, "Password must contain atleast 6 characters!")
  .max(20, "Password cannot exceed 20 characters!")   
})
export type RegisterFormData = z.infer<typeof registerSchema>;
export type LoginFormData = z.infer<typeof loginSchema>;