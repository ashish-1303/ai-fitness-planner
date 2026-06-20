import { IProfile } from "../models/Profile";

export const buildFitnessPrompt = (
  profile: IProfile
) => `
Generate a personalized fitness plan.

Age: ${profile.age}
Weight: ${profile.weight} kg
Gender: ${profile.gender}
Food Type: ${profile.foodtype}
Goal: ${profile.goal}

IMPORTANT:
Return ONLY valid JSON.
foodsToEat must be an array of strings.
foodsToAvoid must be an array of strings.
workouts must be an array of strings.
Do NOT return workout objects.
Do NOT return nested arrays.
Do NOT return markdown.
Do NOT return explanations.

Example:

{
  "dailyCalories": 2200,
  "waterIntake": "3 Litres",
  "sleepHours": "7-8 Hours",
  "foodsToEat": [
    "Oats",
    "Banana",
    "Paneer"
  ],
  "foodsToAvoid": [
    "Soft Drinks",
    "Fast Food"
  ],
  "workouts": [
    "30 min Running",
    "Push-ups 3x15",
    "Squats 3x20"
  ]
}
`;