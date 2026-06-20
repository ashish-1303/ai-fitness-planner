import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes";
import profileRoutes from "./routes/profileRoutes";
import aiRoutes from "./routes/aiRoutes";
import { errorHandler } from "./middlewares/errorMiddleware";

const app = express();
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/ai", aiRoutes);

app.get("/", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "Backend API is running!",
  });
});

app.use(errorHandler);
export default app;
