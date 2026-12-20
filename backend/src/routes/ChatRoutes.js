import { Router } from "express";
import verifyToken from "../middleware/AuthMiddleware.js";
import {
  CreateChat,
  GeminiRequest,
  getAllChats,
  getChatById,
  deleteChat,
  renameChat,
} from "../controllers/ChatControllers.js";

const router = Router();

// Get all chats of a specific user
router.get("/all", verifyToken, getAllChats);

// Rename a specific chat
router.patch("/:chatId/rename", verifyToken, renameChat);

// Get a specific chat history
router.get("/:chatId", verifyToken, getChatById);

// Create a new chat
router.post("/createchat", verifyToken, CreateChat);

// Delete a specific chat
router.delete("/:chatId", verifyToken, deleteChat);

// Sending Request
router.post("/", verifyToken, GeminiRequest);

export default router;
