
import express from "express";
import { generateAIResponse } from "../services/gemini.js";

const router = express.Router();

router.post("/chat", async (req, res) => {
  try {
    const { topic, history, studentAnswer } = req.body;
    const reply = await generateAIResponse(topic, history, studentAnswer);
    res.json({ reply });
  } catch (err) {
    res.status(500).json({ error: "AI Error" });
  }
});

export default router;
