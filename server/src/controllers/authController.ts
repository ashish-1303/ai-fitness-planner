import { Request, Response } from "express";
import * as authService from "../services/authService";

export const registerUser = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const user = await authService.registerUser(
      req.body
    );
    res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: user,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};
export const loginUser = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const result = await authService.loginUser(req.body);
    res.status(200).json({
      success: true,
      message: "Login successful!",
      data: result,
    });
  } catch (error: any) {
    res.status(401).json({
      success: false,
      message: error.message,
    });
  }
};