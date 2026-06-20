import { Router } from "express";
import {
  generatePlan,
  getRecommendation,
} from "../controllers/aiController";
import { protect } from "../middlewares/authMiddleware";

const router = Router();
router.post("/generate-plan", protect, generatePlan);
router.get("/recommendation", protect, getRecommendation);
export default router;