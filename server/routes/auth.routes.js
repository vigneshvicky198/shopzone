import express from "express";
import {
  register,
  login,
  verifyEmail,
  forgotPassword,
  resetPassword,
} from "../controllers/auth.controller.js";

const router = express.Router();

// AUTH
router.post("/register", register);
router.post("/login", login);

// EMAIL VERIFY
router.put("/verify-email/:token", verifyEmail);

// PASSWORD RESET
router.post("/forgot-password", forgotPassword);
router.post("/reset-password/:token", resetPassword);

export default router;