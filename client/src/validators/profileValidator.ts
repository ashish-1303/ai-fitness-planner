import { z } from "zod";
import { GENDERS, GOALS, FOOD_TYPES } from "../utils/constants";

export const profileSchema = z.object({
  age: z.coerce
  .number()
  .min(12, "Age must be atleast 12!")
  .max(100, "Age cannot exceed 100!"),
  weight: z.coerce
  .number()
  .min(35, "Weight must be atleast 35kg!")
  .max(250, "Weight cannot exceed 150kg!"),
  gender: z.enum(GENDERS, {
    message: "Please select gender!"
  }),
  foodtype: z.enum(FOOD_TYPES, {
    message: "Please select a food type!"
  }),
  goal: z.enum(GOALS, {
    message: "Please select a goal!"
  }),
});
export type ProfileFormData = z.infer<typeof profileSchema>;