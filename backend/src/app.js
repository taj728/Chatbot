import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import ChatRoutes from "./routes/ChatRoutes.js";
const app = express();

// Global middleware
app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);
app.use(express.json());
app.use(cookieParser());

// Routes
app.get("/", (req, res) => {
  res.send("Hello, World!");
});

// Chat routes`
app.use("/api", ChatRoutes);
export default app;
