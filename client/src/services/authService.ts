import axiosInstance from "../api/axiosInstance";
import { ApiResponse } from "../types/apiTypes";
import {
  RegisterPayload,
  LoginPayload,
  AuthData,
} from "../types/authTypes";

export const registerUser = async (
  data: RegisterPayload
): Promise<ApiResponse<AuthData>> => {
  const response = await axiosInstance.post(
    "/auth/register",
    data
  );
  return response.data;
};
export const loginUser = async (
  data: LoginPayload
): Promise<ApiResponse<AuthData>> => {
  const response = await axiosInstance.post("/auth/login",data);
  return response.data;
};