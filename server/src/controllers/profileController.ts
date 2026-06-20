import { Request, Response } from "express";
import * as profileService from "../services/profileService";

export const createProfile = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const profile =
      await profileService.createProfile(
        req.user!._id.toString(),
        req.body
      );
    res.status(201).json({
      success: true,
      message: "Profile created successfully!",
      data: profile,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};
export const getProfile = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const profile =
      await profileService.getProfile(
        req.user!._id.toString()
      );
    res.status(200).json({
      success: true,
      data: profile,
    });
  } catch (error: any) {
    res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};
export const updateProfile = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const profile =
      await profileService.updateProfile(
        req.user!._id.toString(),
        req.body
      );
    res.status(200).json({
      success: true,
      message: "Profile updated successfully!",
      data: profile,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};