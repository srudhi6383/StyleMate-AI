import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import connectDB from "./config/db.js";
import authRoutes from "./routes/auth.routes.js";
import userRoutes from "./routes/user.routes.js";
import { notFound, errorHandler } from "./middleware/error.middleware.js";
import wardrobeRoutes from "./routes/wardrobe.routes.js";
import aiRoutes from "./routes/ai.routes.js";
import { configureCloudinary } from "./config/cloudinary.js";

dotenv.config();
configureCloudinary();

const app = express();

app.use(
  cors({
    origin:
      process.env.CLIENT_URL ||
      "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());

// Health routes
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Welcome to StyleMate AI API",
  });
});

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "StyleMate AI server is running",
  });
});

// Authentication routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/wardrobe", wardrobeRoutes);
app.use("/api/ai", aiRoutes);

// Error middleware
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

const startServer = async () => {

  const cloudinaryVariables = [
    "CLOUDINARY_CLOUD_NAME",
    "CLOUDINARY_API_KEY",
    "CLOUDINARY_API_SECRET",
  ];

  for (const variable of cloudinaryVariables) {
    if (!process.env[variable]) {
      throw new Error(
        `Missing environment variable: ${variable}`
      );
    }
  }

  if (
    !process.env.MONGODB_URI ||
    !process.env.JWT_SECRET
  ) {
    console.error("Missing required environment variables");
    process.exit(1);
  }

  await connectDB();

  app.listen(PORT, () => {
    console.log(
      `Server running on http://localhost:${PORT}`
    );
  });
};

startServer();