import express from "express";

import {
  createDish,
  getDishes,
  updateDish,
  deleteDish
} from "../controllers/dishController.js";

import { authMiddleware } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, createDish);
router.get("/", authMiddleware, getDishes);
router.put("/:id", authMiddleware, updateDish);
router.delete("/:id", authMiddleware, deleteDish);

export default router;