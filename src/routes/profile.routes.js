import express from "express";
import {
  getMyProfile,
  updateProfile,
} from "../controllers/profile.controller.js";
import { verifyToken } from "../middlewares/verifyToken.js";

const router = express.Router();

router.get("/", verifyToken, getMyProfile);
// Update logged-in user's profile
router.patch("/", verifyToken, updateProfile);

export default router;
