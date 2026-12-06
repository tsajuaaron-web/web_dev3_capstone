import express from "express";
import { auth } from "./auth.js";
import { sendMessage, getMessages } from "./messageController.js";

const router = express.Router();
router.post("/:userId", auth, sendMessage);
router.get("/:userId", auth, getMessages);

export default router;
