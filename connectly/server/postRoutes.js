import express from "express";
import { auth } from "./auth.js";
import { createPost, getPosts, likePost, addComment, deletePost } from "./postController.js";

const router = express.Router();
router.post("/", auth, createPost);
router.get("/", auth, getPosts);
router.post("/:id/like", auth, likePost);
router.post("/:id/comment", auth, addComment);
router.delete("/:id", auth, deletePost);

export default router;
