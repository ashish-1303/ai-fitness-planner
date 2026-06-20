import axiosInstance from "../api/axiosInstance";
import { ApiResponse } from "../types/apiTypes";
import { Recommendation } from "../types/recommendationTypes";

export const generatePlan = async (): Promise<ApiResponse<Recommendation>> => {
  const response = await axiosInstance.post("/ai/generate-plan");
  return response.data;
};
export const getRecommendation = async (): Promise<
  ApiResponse<Recommendation>
> => {
  const response = await axiosInstance.get("/ai/recommendation");
  return response.data;
};
