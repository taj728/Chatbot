import { GoogleGenAI } from "@google/genai";
import Chat from "../models/Chat.js";
import mongoose from "mongoose";
import redisClient from "../config/redis.js";

// We creating a helper so that we can use that as resuable component
const invalidateChatCache = async (userId) => {
  try {
    const cacheKey = `chats:user:${userId}`;

    await redisClient.del(cacheKey);

    console.log("User chats cache invalidated");
  } catch (err) {
    console.error(
      "Cache invalidation failed:",
      err instanceof Error ? err.message : err,
    );
  }
};

const getAllChats = async (req, res) => {
  try {
    const userId = req.user.userId;
    const cacheKey = `chats:user:${userId}`;

    // We check first whether the cache exist

    let cachedChats;
    // To handle the error seperately
    try {
      cachedChats = await redisClient.get(cacheKey);
    } catch (err) {
      console.error(
        "Redis cache read failed:",
        err instanceof Error ? err.message : err,
      );
    }
    // If the cache hit
    if (cachedChats) {
      return res.status(200).json({
        success: true,
        chats: JSON.parse(cachedChats),
      });
    }
    // If the cache miss, we fetch from mongodb
    const chats = await Chat.find({ user: userId }).sort({
      updatedAt: -1,
    });

    // We Store the result in redis for 60secs
    try {
      await redisClient.set(cacheKey, JSON.stringify(chats), { EX: 60 });
    } catch (err) {
      console.error(
        "Redis cache read failed:",
        err instanceof Error ? err.message : err,
      );
    }
    return res.status(200).json({
      success: true,
      chats,
    });
  } catch (err) {
    console.error("Error fetching chats:", err);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const getChatById = async (req, res) => {
  try {
    const { chatId } = req.params;
    const userId = req.user.userId;

    const chat = await Chat.findOne({
      _id: chatId,
      user: userId,
    });

    if (!chat) {
      return res.status(404).json({
        success: false,
        message: "Chat not found",
      });
    }

    return res.status(200).json({
      success: true,
      chat,
    });
  } catch (err) {
    console.error("Error fetching chat:", err);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const GeminiRequest = async (req, res) => {
  try {
    const { chatId, message } = req.body;
    const userId = req.user.userId;

    // Validate Chat ID
    if (!mongoose.Types.ObjectId.isValid(chatId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Chat ID",
      });
    }

    // Validate Message
    if (!message || message.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Message cannot be empty",
      });
    }

    // Find the chat
    const existingChat = await Chat.findOne({
      _id: chatId,
      user: userId,
    });

    if (!existingChat) {
      return res.status(404).json({
        success: false,
        message: "Chat not found",
      });
    }

    // Check whether this is the first user message
    const userMessages = existingChat.messages.filter(
      (msg) => msg.role === "user",
    );

    const isFirstMessage = userMessages.length === 0;

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const interaction = await ai.interactions.create({
      model: "gemini-3.5-flash-lite",
      input: message,
    });
    const reply = interaction.output_text;

    // Prepare update data
    const updateData = {
      $push: {
        messages: {
          $each: [
            {
              role: "user",
              content: message.trim(),
            },
            {
              role: "assistant",
              content: reply,
            },
          ],
        },
      },
    };

    // Update title only for the first user message
    if (isFirstMessage) {
      updateData.$set = {
        title: message.trim().substring(0, 40),
      };
    }

    // Update chat
    const chatUpdate = await Chat.updateOne(
      { _id: chatId, user: userId },
      updateData,
    );

    if (chatUpdate.matchedCount === 0) {
      return res.status(404).json({
        success: false,
        message: "Chat not found",
      });
    }
    // Invalidate user's cached chat list
    await invalidateChatCache(userId);

    // Fetch updated chat
    const chat = await Chat.findById(chatId);

    return res.status(200).json({
      success: true,
      message: "Gemini response saved successfully",
      reply,
      chat,
    });
  } catch (error) {
    console.error("Error in GeminiRequest:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const CreateChat = async (req, res) => {
  try {
    const userId = req.user.userId;
    const result = await Chat.insertOne({
      user: userId,
      title: "New Chat",
      messages: [],
    });
    await invalidateChatCache(userId);
    return res.status(201).json({
      success: true,
      message: "Chat created successfully",
      chat: result,
    });
  } catch (err) {
    console.error("Error creating chat:", err);
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

const deleteChat = async (req, res) => {
  try {
    const { chatId } = req.params;
    const userId = req.user.userId;

    // Find chat belonging to the user
    const chat = await Chat.findOne({
      _id: chatId,
      user: userId,
    });

    if (!chat) {
      return res.status(404).json({
        success: false,
        message: "Chat not found",
      });
    }

    // Count user's chats
    const totalChats = await Chat.countDocuments({
      user: userId,
    });

    // Prevent deleting the last chat
    if (totalChats <= 1) {
      return res.status(400).json({
        success: false,
        message: "You must have at least one chat",
      });
    }

    // Delete chat
    await Chat.findOneAndDelete({
      _id: chatId,
      user: userId,
    });
    // Invalidate user's chat cache
    await invalidateChatCache(userId);

    return res.status(200).json({
      success: true,
      message: "Chat deleted successfully",
    });
  } catch (err) {
    console.error("Error deleting chat:", err);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const renameChat = async (req, res) => {
  try {
    const { chatId } = req.params;
    const { title } = req.body;
    const userId = req.user.userId;

    if (title.trim().length > 40) {
      return res.status(400).json({
        success: false,
        message: "Chat title cannot exceed 40 characters",
      });
    }

    if (!title || title.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Chat title cannot be empty",
      });
    }

    const chat = await Chat.findOne({
      _id: chatId,
      user: userId,
    });

    if (!chat) {
      return res.status(404).json({
        success: false,
        message: "Chat not found",
      });
    }

    chat.title = title.trim();
    await chat.save();
    // Invalidate user's chat cache
    await invalidateChatCache(userId);
    return res.status(200).json({
      success: true,
      message: "Chat renamed successfully",
      chat,
    });
  } catch (error) {
    console.error("Error renaming chat:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

export {
  GeminiRequest,
  CreateChat,
  getAllChats,
  getChatById,
  deleteChat,
  renameChat,
};
