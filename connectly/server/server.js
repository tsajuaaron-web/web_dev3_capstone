import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./mongodb.js";
import authRoutes from "./authRoutes.js";
import postRoutes from "./postRoutes.js";
import messageRoutes from "./messageRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Simple API routes
app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/messages", messageRoutes);

app.get("/api/health", (req, res) => {
  res.json({ success: true, message: "Connectly server is running" });
});

const port = process.env.PORT || 5000;

connectDB().then(() => {
  const server = app.listen(port, () => {
    console.log(`Connectly server running at http://localhost:${port}`);
  });

  server.on("error", (error) => {
    if (error.code === "EADDRINUSE") {
      console.log(`Connectly is already running on port ${port}. Use the existing server.`);
      process.exit(0);
    }

    console.error("Could not start Connectly server:", error.message);
    process.exit(1);
  });
});
