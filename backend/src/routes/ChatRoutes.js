import { GeminiRequest } from "../controllers/ChatControllers.js";
import { Router } from "express";

const router = Router();

router.post("/chat", GeminiRequest);

export default router;
