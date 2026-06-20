export interface RecommendationDTO {
  dailyCalories: number;
  waterIntake: string;
  sleepHours: string;
  foodsToEat: string[];
  foodsToAvoid: string[];
  workouts: string[];
}
export interface RecommendationResponseDTO
  extends RecommendationDTO {
  _id: string;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}