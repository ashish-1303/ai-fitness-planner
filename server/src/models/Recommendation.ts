import mongoose, { Document, Schema } from "mongoose";
export interface IRecommendation extends Document {
  userId: mongoose.Types.ObjectId;
  dailyCalories: number;
  waterIntake: string;
  sleepHours: string;
  foodsToEat: string[];
  foodsToAvoid: string[];
  workouts: string[];
}
const recommendationSchema = new Schema<IRecommendation>(
  {
    userId: {
      type: mongoose.Types.ObjectId,
      required: true,
      unique: true,
    },
    dailyCalories: {
      type: Number,
      required: true,
    },
    waterIntake: {
      type: String,
      required: true,
    },
    sleepHours: {
      type: String,
      required: true,
    },
    foodsToEat: {
      type: [String],
      required: true,
    },
    foodsToAvoid: {
      type: [String],
      required: true,
    },
    workouts: {
      type: [String],
      required: true,
    },
  },
  {
    timestamps: true,
  },
);
export const Recommendation = mongoose.model<IRecommendation>(
  "recommendation",
  recommendationSchema,
);
