import express from "express";
import { auth } from "./auth.js";
import { login, signup, getMe, getUsers } from "./authController.js";

const router = express.Router();
router.post("/signup", signup);
router.post("/login", login);
router.get("/me", auth, getMe);
router.get("/users", auth, getUsers);

export default router;
