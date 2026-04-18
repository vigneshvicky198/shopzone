import express from "express";
const router = express.Router();
import upload from "../middleware/upload.js";

router.post("/", upload.single("image"), (req, res) => {
  try {
    res.json({
      message: "Uploaded successfully",
      imageUrl: req.file.path, // Cloudinary URL
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;