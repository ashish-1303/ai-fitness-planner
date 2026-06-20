import { Request, Response } from "express";
import * as aiService from "../services/aiService";

export const generatePlan = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const recommendation = await aiService.generatePlan(req.user!._id.toString());
    res.status(200).json({
      success: true,
      message: "AI fitness plan generated successfully",
      data: recommendation,
    });
    return;
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
    return;
  }
};
export const getRecommendation = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const recommendation = await aiService.getRecommendation(
        req.user!._id.toString()
      );
     res.status(200).json({
      success: true,
      data: recommendation,
    });
    return;
  } catch (error: any) {
    res.status(404).json({
      success: false,
      message: error.message,
    });
    return;
  }
};