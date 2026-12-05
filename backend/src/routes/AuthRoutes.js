import Routes from "express";
import {
  Register,
  Login,
  Logout,
  getUser,
} from "../controllers/AuthControllers.js";
import verifyToken from "../middleware/AuthMiddleware.js";
const router = Routes.Router();

// For registration
router.post("/register", Register);

// For login
router.post("/login", Login);

// For logout
router.post("/logout", Logout);

// For getting user info
router.get("/me", verifyToken, getUser);

export default router;
