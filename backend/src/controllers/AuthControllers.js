import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import sendEmail from "../services/mail.service.js";
import welcomeEmail from "../template/WelcomeEmail.js";
const isProduction = process.env.NODE_ENV === "production";

const cookieOptions = {
  httpOnly: true,
  secure: isProduction,
  sameSite: isProduction ? "none" : "lax",
  path: "/",
};

// Register
const Register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Required fields
    if (!name || !email || !password) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    // Name validation
    if (typeof name !== "string" || name.trim().length === 0) {
      return res.status(400).json({
        message: "Name cannot be empty",
      });
    }

    // Email validation
    if (typeof email !== "string") {
      return res.status(400).json({
        message: "Please enter a valid email address",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(normalizedEmail)) {
      return res.status(400).json({
        message: "Please enter a valid email address",
      });
    }

    // Password validation
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

    if (typeof password !== "string" || !passwordRegex.test(password)) {
      return res.status(400).json({
        message:
          "Password must contain at least 8 characters, one uppercase letter, one lowercase letter, one number, and one special character.",
      });
    }

    // Check existing user
    const userExists = await User.findOne({
      email: normalizedEmail,
    });

    if (userExists) {
      return res.status(409).json({
        message: "User already exists",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    await User.insertOne({
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
    });
    res.status(201).json({
      message: "User Created",
    });

    // Send welcome email without blocking the response
    sendEmail(
      normalizedEmail,
      "Welcome to My Bot!",
      welcomeEmail(name.trim(), process.env.CLIENT_URL),
    )
      .then((result) => {
        console.log("Welcome email sent:", result.messageId);
      })
      .catch((emailError) => {
        console.error("Welcome email failed:", emailError.message);
      });

    return;
  } catch (err) {
    console.error("Registration error:", err);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

// Login
const Login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (
      typeof email !== "string" ||
      !email.trim() ||
      typeof password !== "string" ||
      !password
    ) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(normalizedEmail)) {
      return res.status(400).json({
        message: "Please enter a valid email address",
      });
    }

    // Find user
    const user = await User.findOne({
      email: normalizedEmail,
    });

    if (!user) {
      return res.status(401).json({
        message: "Email or Password is Incorrect",
      });
    }

    // Verify password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Email or Password is Incorrect",
      });
    }

    // Generate JWT
    const payload = {
      userId: user._id,
      name: user.name,
      email: user.email,
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "10h",
    });

    // Set authentication cookie
    res.cookie("token", token, {
      ...cookieOptions,
      maxAge: 10 * 60 * 60 * 1000,
    });
    return res.status(200).json({
      message: "Login Successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (err) {
    console.error("Login error:", err);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

// Logout
const Logout = async (req, res) => {
  try {
    res.clearCookie("token", cookieOptions);

    return res.status(200).json({
      message: "Logout Successful",
    });
  } catch (err) {
    console.error("Logout error:", err);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

// Get logged-in user
const getUser = async (req, res) => {
  try {
    const userId = req.user.userId;

    const user = await User.findById(userId).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      user: {
        userId: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Error fetching user:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

export { Register, Login, Logout, getUser };
