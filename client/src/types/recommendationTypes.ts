export interface Recommendation {
  _id: string;
  userId: string;
  dailyCalories: number;
  waterIntake: string;
  sleepHours: string;
  foodsToEat: string[];
  foodsToAvoid: string[];
  workouts: string[];
  createdAt: string;
  updatedAt: string;
}