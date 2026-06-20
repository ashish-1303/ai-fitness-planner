export type Gender = "Male" | "Female" | "Other";
export type foodtype = "Veg" | "Non-Veg";
export type Goal = "Weight Gain" | "Weight Loss" | "Maintain Weight";
export interface CreateProfilePayload {
 age: number;
 weight: number;
 gender: Gender;
 foodtype: foodtype;
 goal: Goal;    
}
export interface Profile extends CreateProfilePayload {
  _id: string;
  userId: string;
  createdAt: string;  
  updatedAt: string;  
}