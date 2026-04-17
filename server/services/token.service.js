import jwt from "jsonwebtoken";
import env from "dotenv";

env.config();

export const generateAccessToken = (userId) => {
  return jwt.sign({ userId }, process.env.accessSecret, { expiresIn: "15m" });
};

export const generateRefreshToken = (userId) => {
  return jwt.sign({ userId }, process.env.refreshSecret, { expiresIn: "7d" });
};