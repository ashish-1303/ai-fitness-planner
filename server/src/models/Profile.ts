import mongoose, {Schema, Document} from "mongoose";
export interface IProfile {
  userId: mongoose.Types.ObjectId;  
  age: number;
  weight: number;
  gender: "Male" | "Female" | "Other";
  foodtype: "Veg" | "Non-Veg";
  goal: "Weight Gain" | "Weight Loss" | "Maintain Weight";
}

const profileSchema = new Schema<IProfile>(
 {
   userId: {
    type: mongoose.Types.ObjectId,
    ref: "User",
    required: true,
    unique: true,
   },
   age:{
     type: Number,
     required: true,
   },
    weight: {
     type: Number,
     required: true,
   },
   gender:{
     type: String,
     enum: ["Male","Female", "Other"],
     required: true,
   },
   foodtype:{
    type: String,
    enum: ["Veg", "Non-Veg",]
   },
   goal:{
    type: String,
    enum: ["Weight Gain", "Weight Loss", "Maintain Weight"],
    required: true 
   }, 
 },
 {
   timestamps: true  
 }
);
export const Profile = mongoose.model<IProfile>("profile", profileSchema);