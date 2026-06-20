export type Gender = "Male" | "Female" | "Other";
export type FoodType = "Veg" | "Non-Veg";
export type Goal = "Weight Loss" | "Weight Gain" | "Maintain Weight";
export interface CreateProfileDTO {
  age: number;
  weight: number;
  gender: Gender;
  foodType: FoodType;
  goal: Goal;
}
export interface UpdateProfileDTO extends Partial<CreateProfileDTO> {}

export interface ProfileResponseDTO {
  _id: string;
  userId: string;
  age: number;
  weight: number;
  gender: Gender;
  foodType: FoodType;
  goal: Goal;
  createdAt: Date;
  updatedAt: Date;
}