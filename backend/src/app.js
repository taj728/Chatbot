import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import ChatRoutes from "./routes/ChatRoutes.js";
import AuthRoutes from "./routes/AuthRoutes.js";
import VerifyToken from "./middleware/AuthMiddleware.js";
const app = express();

// Global middleware
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  }),
);
app.use(express.json());
app.use(cookieParser());

// Routes
app.get("/", (req, res) => {
  res.send("Hello, World!");
});

// Auth routes
app.use("/api/auth", AuthRoutes);

// Chat routes
app.use("/api/chat", ChatRoutes);
export default app;
