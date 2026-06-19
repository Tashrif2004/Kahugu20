import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

/**
 * HEALTH CHECK
 * Hakikisha server inafanya kazi
 */
app.get("/", (req, res) => {
  res.json({
    status: "OK",
    app: process.env.APP_NAME,
    message: "Hamis AI Backend is running"
  });
});

/**
 * FUTURE ROUTES PLACEHOLDER
 * login, chat, memory, notifications
 */
app.use("/api", (req, res) => {
  res.json({ message: "API base working" });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
