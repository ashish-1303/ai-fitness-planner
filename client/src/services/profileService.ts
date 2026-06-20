import axiosInstance from "../api/axiosInstance";
import { ApiResponse } from "../types/apiTypes";
import { CreateProfilePayload, Profile } from "../types/profileTypes";

export const createProfile = async (
  data: CreateProfilePayload
): Promise<ApiResponse<Profile>> => {
  const response = await axiosInstance.post("/profile",data);
  return response.data;
};
export const getProfile = async (): Promise<
  ApiResponse<Profile>
> => {
  const response = await axiosInstance.get("/profile");
  return response.data;
};
export const updateProfile = async (
  data: CreateProfilePayload
): Promise<ApiResponse<Profile>> => {
  const response = await axiosInstance.put("/profile",data);
  return response.data;
};