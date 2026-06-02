import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import axios from "axios";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const GROQ_API_KEY = process.env.GROQ_API_KEY;

// ======================
// 🔥 GROQ CALL FUNCTION
// ======================
const callAI = async (prompt) => {
  const response = await axios.post(
    "https://api.groq.com/openai/v1/chat/completions",
    {
      model: "llama-3.1-8b-instant",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
    },
    {
      headers: {
        Authorization: `Bearer ${GROQ_API_KEY}`,
        "Content-Type": "application/json",
      },
    }
  );

  return response.data.choices[0].message.content;
};

// ======================
// 🧠 COMMON PROMPT BUILDER
// ======================
const buildPrompt = (topic, mode = "chat") => {
  return `
You are CreatorOS AI.

MODE: ${mode}

RULES:
- If MODE is chat → give short human reply (2-5 lines)
- If MODE is creator → give viral content (hook, caption, ideas)
- Be clear and useful
- No unnecessary long text

USER INPUT:
"${topic}"
`;
};

// ======================
// 🟢 CHAT / CREATOR (MAIN)
// ======================
app.post("/api/content", async (req, res) => {
  try {
    const { topic } = req.body;

    if (!topic)
      return res.status(400).json({ success: false, error: "Topic required" });

    const prompt = buildPrompt(topic, "creator");

    const aiText = await callAI(prompt);

    res.json({
      success: true,
      data: {
        content: aiText.trim(),
      },
    });
  } catch (error) {
    console.error("Content error:", error.message);
    res.status(500).json({ success: false, error: "Failed to generate content" });
  }
});

// ======================
// 💬 CHAT MODE (OPTIONAL)
// ======================
app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message)
      return res.status(400).json({ success: false, error: "Message required" });

    const prompt = buildPrompt(message, "chat");

    const aiText = await callAI(prompt);

    res.json({
      success: true,
      reply: aiText.trim(),
    });
  } catch (error) {
    console.error("Chat error:", error.message);
    res.status(500).json({ success: false, error: "Chat failed" });
  }
});

// ======================
// 🚀 VIRALITY
// ======================
app.post("/api/virality/predict", async (req, res) => {
  try {
    const { topic } = req.body;

    if (!topic)
      return res.status(400).json({ success: false, error: "Topic required" });

    const prompt = `Rate virality 0-100 for: "${topic}". Return only number.`;

    const aiText = await callAI(prompt);

    const score = parseInt(aiText.trim()) || 70;

    res.json({
      success: true,
      data: {
        score,
      },
    });
  } catch (error) {
    console.error("Virality error:", error.message);
    res.status(500).json({ success: false, error: "Failed" });
  }
});

// ======================
// ❤️ ROAST
// ======================
app.post("/api/roast", async (req, res) => {
  try {
    const { content } = req.body;

    if (!content)
      return res.status(400).json({ success: false, error: "Content required" });

    const prompt = `
Analyze this content and give feedback:

Content: "${content}"

Return JSON:
{
  "score": 0-100,
  "improved": "better version"
}
`;

    const aiText = await callAI(prompt);

    let parsed;

    try {
      parsed = JSON.parse(aiText);
    } catch {
      parsed = {
        score: 70,
        improved: aiText,
      };
    }

    res.json({ success: true, data: parsed });
  } catch (error) {
    console.error("Roast error:", error.message);
    res.status(500).json({ success: false, error: "Failed" });
  }
});

// ======================
// 🧙 COMPREHENSIVE CREATOR INTELLIGENCE ANALYSIS
// ======================
app.post("/api/analyze/comprehensive", async (req, res) => {
  try {
    const { topic } = req.body;

    if (!topic || !topic.trim())
      return res.status(400).json({ success: false, error: "Topic required" });

    console.log(`🔍 [Analysis] Starting comprehensive analysis for: ${topic}`);

    const comprehensivePrompt = `
You are an expert AI analyzing creator content opportunities. Provide a complete, detailed analysis for the topic: "${topic}"

Return ONLY valid JSON with this exact structure:

{
  "topic": "${topic}",
  "trendAnalysis": {
    "trendScore": <0-100>,
    "growthPotential": "<high|medium|low>",
    "competitionLevel": "<high|medium|low>",
    "marketOpportunity": "<description>",
    "why": "<explanation>"
  },
  "audienceIntelligence": {
    "segments": ["<segment1>", "<segment2>", ...],
    "ageGroups": ["<age1>", "<age2>", ...],
    "interests": ["<interest1>", "<interest2>", ...],
    "painPoints": ["<pain1>", "<pain2>", ...],
    "motivations": ["<motivation1>", "<motivation2>", ...]
  },
  "viralOpportunities": {
    "ideas": [
      { "idea": "<idea>", "angle": "<angle>", "hook": "<hook>" },
      ...
    ]
  },
  "reelScript": {
    "hook": "<attention grabbing opening>",
    "story": "<narrative>",
    "cta": "<call to action>",
    "visualDirections": ["<direction1>", "<direction2>"],
    "brollSuggestions": ["<suggestion1>", "<suggestion2>"]
  },
  "instagramContent": {
    "longCaption": "<long caption>",
    "shortCaption": "<short caption>",
    "ctaVersion": "<cta focused>",
    "hashtags": "#tag1 #tag2 #tag3 ..."
  },
  "linkedinContent": {
    "professional": "<professional post>",
    "storytelling": "<storytelling approach>"
  },
  "viralityPrediction": {
    "expectedReach": "<number>",
    "likeRange": "<number-range>",
    "shareRange": "<number-range>",
    "saveRange": "<number-range>",
    "viralityScore": <0-100>,
    "reasoning": "<why this score>"
  },
  "viralityExplainable": {
    "strengths": ["<strength1>", "<strength2>"],
    "weaknesses": ["<weakness1>", "<weakness2>"],
    "opportunities": ["<opp1>", "<opp2>"],
    "riskFactors": ["<risk1>", "<risk2>"]
  }
}

Make the analysis specific, actionable, and detailed. Numbers should be realistic estimates.`;

    const aiResponse = await callAI(comprehensivePrompt);
    
    let parsed;
    try {
      parsed = JSON.parse(aiResponse);
    } catch (e) {
      console.error("JSON parse error:", e);
      parsed = {
        topic,
        error: "Could not parse AI response",
        raw: aiResponse,
      };
    }

    res.json({
      success: true,
      data: parsed,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("❌ [Analysis] Error:", error.message);
    res.status(500).json({
      success: false,
      error: "Failed to analyze topic",
      details: error.message,
    });
  }
});

// ======================
// 🧙 CONTENT WIZARD ENDPOINT
// ======================
app.post("/api/wizard", async (req, res) => {
  try {
    const { step, userInput, choices } = req.body;

    console.log(`📍 [Wizard] Step: ${step}, Input: ${userInput}`);

    let nextStep = null;
    let message = "";
    let content = null;
    let recordedChoices = {};

    // STEP 1: Get Topic
    if (step === "topic") {
      recordedChoices.topic = userInput;
      nextStep = "platform";
      message = `Great! "${userInput}" - Now, where do you want to post this?\n\n📱 Instagram or 💼 LinkedIn?`;
    }

    // STEP 2: Get Platform
    else if (step === "platform") {
      const platform = userInput.toLowerCase().includes("instagram") ? "instagram" : "linkedin";
      recordedChoices.platform = platform;

      if (platform === "instagram") {
        nextStep = "type";
        message = "Perfect for Instagram! 📱 What vibe do you want?\n\n😂 Funny | ❤️ Romantic | ✨ Aesthetic | 💪 Motivational";
      } else {
        nextStep = "type";
        message = "Great for LinkedIn! 💼 What tone?\n\n👔 Professional | 📖 Storytelling | 💪 Motivational";
      }
    }

    // STEP 3: Get Type/Tone
    else if (step === "type") {
      recordedChoices.type = userInput.toLowerCase();
      nextStep = "generate";
      message = "Awesome! Creating your viral content... 🚀";

      // Call AI with full context
      const fullChoices = { ...choices, ...recordedChoices };
      const prompt = `
You are a viral content creator.

Topic: "${fullChoices.topic}"
Platform: ${fullChoices.platform}
Style: ${fullChoices.type}

Create the BEST caption for this exact topic in this style.

Include:
1. 🔥 Hook line (attention grabber)
2. 📝 Main caption (2-3 sentences, engaging)
3. 🏷️ Hashtags (10-15 relevant ones)

Format as:
HOOK: [your hook]
CAPTION: [your caption]
HASHTAGS: [your hashtags]

Make it viral-worthy and authentic!`;

      console.log("🤖 [AI] Generating content...");
      const aiResponse = await callAI(prompt);
      console.log("✅ [AI] Generated:", aiResponse.substring(0, 100) + "...");

      content = aiResponse;
      message = "✅ Your content is ready! Want another version or want to improve this?";
      nextStep = "done";
    }

    // STEP 4: Done
    else if (step === "done") {
      if (userInput.toLowerCase().includes("another")) {
        message = "Let's create something new! What's your next idea?";
        nextStep = "topic";
        recordedChoices = {}; // Reset
      } else if (userInput.toLowerCase().includes("improve")) {
        message = "How would you like to improve it? (Make it funnier, shorter, etc.)";
        nextStep = "improve";
      } else {
        message = "Awesome! 🎉 Ready for more content? Just say your next topic anytime!";
        nextStep = "topic";
        recordedChoices = {};
      }
    }

    res.json({
      message,
      nextStep,
      content,
      recordedChoices,
    });
  } catch (error) {
    console.error("❌ [Wizard] Error:", error.message);
    res
      .status(500)
      .json({
        success: false,
        error: "Failed to process wizard step",
      });
  }
});

// ======================
// 🟢 HEALTH CHECK
// ======================
app.get("/", (req, res) => {
  res.send("🚀 CreatorOS AI Backend Running");
});

// ======================
// START SERVER
// ======================
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});