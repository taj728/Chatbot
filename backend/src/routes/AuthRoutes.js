import Routes from "express";
import {
  Register,
  Login,
  Logout,
  getUser,
} from "../controllers/AuthControllers.js";
import verifyToken from "../middleware/AuthMiddleware.js";
import { registerLimiter, loginLimiter } from "../middleware/rateLimiter.js";

const router = Routes.Router();

// For registration
router.post("/register", registerLimiter, Register);

// For login
router.post("/login", loginLimiter, Login);

// For logout
router.post("/logout", Logout);

// For getting user info
router.get("/me", verifyToken, getUser);

export default router;
