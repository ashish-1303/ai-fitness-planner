import { GoogleGenAI } from "@google/genai";
import { Recommendation } from "../models/Recommendation";
import { Profile } from "../models/Profile";
import { env } from "../config/env";
import { RecommendationDTO } from "../types/recommendationTypes";
import { buildFitnessPrompt } from "../utils/buildPrompt";

const ai = new GoogleGenAI({
  apiKey: env.GEMINI_API_KEY,
});

export const generatePlan = async (userId: string) => {
  const profile = await Profile.findOne({ userId });
  if (!profile) {
    throw new Error("Profile not found!");
  }
  const prompt = buildFitnessPrompt(profile);
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
  });
  const text = response.text;
  if (!text) {
    throw new Error("No Response From Gemini!");
  }
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error("Gemini did not return valid JSON!");
  }
  const parsedData = JSON.parse(jsonMatch[0]) as RecommendationDTO;
  const recommendation = await Recommendation.findOneAndUpdate(
    { userId },
    {
      userId,
      ...parsedData,
    },
    {
      upsert: true,
      new: true,
    },
  );
  return recommendation;
};
export const getRecommendation = async (userId: string) => {
  const recommendation = await Recommendation.findOne({ userId });
  if (!recommendation) {
    throw new Error("Recommendation not found!");
  }
  return recommendation;
};
