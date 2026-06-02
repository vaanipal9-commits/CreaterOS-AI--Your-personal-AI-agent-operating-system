import express from "express";
import { generateContent } from "../services/ai.js";

const router = express.Router();

router.post("/hook", async (req, res) => {
  try {
    const { topic } = req.body;

    const prompt = `
Generate viral content:
Topic: ${topic}

Include:
- Hook
- Caption
- Hashtags
`;

    const result = await generateContent(prompt);

    res.json({
      success: true,
      data: result
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message
    });
  }
});

export default router;