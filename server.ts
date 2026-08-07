import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Initialize Gemini Client Lazily/Safely
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured in environment variables.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// API Health Endpoint
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// Posture Coach Analysis Endpoint
app.post("/api/ai/posture-coach", async (req, res) => {
  try {
    const { sessionDurationMinutes, goodPosturePercentage, slouchCount, forwardHeadCount, shoulderTiltCount } = req.body;

    const ai = getGeminiClient();
    const prompt = `You are PostureGuard AI, an expert ergonomic specialist and physical wellness coach for office and remote professionals.
Analyze these posture tracking metrics from a recent work session:
- Session Duration: ${sessionDurationMinutes || 0} minutes
- Time in Good Posture: ${goodPosturePercentage || 0}%
- Slouch / Hunch Occurrences: ${slouchCount || 0}
- Forward Head (Tech Neck) Occurrences: ${forwardHeadCount || 0}
- Shoulder Uneven Tilt Occurrences: ${shoulderTiltCount || 0}

Provide a concise, encouraging, highly practical ergonomic diagnostic report in JSON format:
{
  "scoreGrade": "A" | "B" | "C" | "D",
  "summary": "1-2 sentence overall review of their alignment during this session.",
  "keyObservations": ["Observation 1", "Observation 2"],
  "ergonomicAdjustments": [
    { "area": "Monitor Height", "suggestion": "Specific tip..." },
    { "area": "Chair / Lumbar", "suggestion": "Specific tip..." }
  ],
  "recommendedMicroBreak": {
    "title": "Exercise Name",
    "duration": "1 minute",
    "instructions": ["Step 1", "Step 2", "Step 3"]
  }
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const responseText = response.text || "{}";
    const data = JSON.parse(responseText);
    res.json({ success: true, analysis: data });
  } catch (error: any) {
    console.error("Error in posture coach endpoint:", error);
    res.status(500).json({
      success: false,
      error: error?.message || "Failed to generate ergonomic analysis",
    });
  }
});

// AI Ergonomics Chat Endpoint
app.post("/api/ai/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      res.status(400).json({ error: "Message is required" });
      return;
    }

    const ai = getGeminiClient();
    const formattedHistory = Array.isArray(history)
      ? history.map((item: { role: string; content: string }) => `${item.role.toUpperCase()}: ${item.content}`).join("\n")
      : "";

    const prompt = `You are PostureGuard Assistant, an empathetic, evidence-based ergonomic advisor and physical therapist consultant for active professionals working at computers.
Provide concise, clear, actionable advice on desk setup, posture alignment, neck/back pain prevention, eye strain, and healthy movement breaks. Avoid fluff. Keep formatting clean with bullet points when listing tips.

Conversation History:
${formattedHistory}

USER: ${message}
ASSISTANT:`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
    });

    res.json({ success: true, reply: response.text });
  } catch (error: any) {
    console.error("Error in AI chat endpoint:", error);
    res.status(500).json({
      success: false,
      error: error?.message || "Failed to process chat message",
    });
  }
});

// AI Custom Stretch Guide Endpoint
app.post("/api/ai/stretch-routine", async (req, res) => {
  try {
    const { targetArea } = req.body; // e.g. "neck", "shoulders", "lower-back", "wrists"
    const ai = getGeminiClient();

    const prompt = `Generate a 3-exercise desk stretch routine specifically tailored for an office professional experiencing tension in: "${targetArea || 'upper body'}".
Return JSON with format:
{
  "targetArea": "${targetArea || 'Upper Body'}",
  "totalDuration": "3 minutes",
  "exercises": [
    {
      "name": "Exercise Name",
      "duration": "45 seconds",
      "targetMuscle": "Muscle group",
      "description": "Clear step-by-step instructions for sitting at desk",
      "tip": "Important posture or safety cue"
    }
  ]
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const data = JSON.parse(response.text || "{}");
    res.json({ success: true, routine: data });
  } catch (error: any) {
    console.error("Error generating stretch routine:", error);
    res.status(500).json({
      success: false,
      error: error?.message || "Failed to generate stretch routine",
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`PostureGuard AI Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
