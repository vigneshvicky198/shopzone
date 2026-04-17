import express from "express";
import { createProduct, getProducts, getProduct } from "../controllers/product.controller.js";
import protect from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/", protect, createProduct);
router.get("/", getProducts);
router.get("/:id", getProduct);

export default router;