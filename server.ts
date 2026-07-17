import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

// Middleware for JSON parsing
app.use(express.json());

// Lazy-initialized Gemini client
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is missing.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// API Routes
app.get("/api/health", (req, res) => {
  res.json({ status: "healthy", timestamp: new Date().toISOString() });
});

// Interactive AI Solutions Consultant Chat Endpoint
app.post("/api/ai/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      res.status(400).json({ error: "Message is required" });
      return;
    }

    const ai = getGeminiClient();

    // Setup PJ Solutions context
    const systemInstruction = 
      "You are PJ, the Lead AI Consultant for PJ Solutions (an AI Software Solutions agency). " +
      "PJ Solutions builds custom websites, mobile apps, commercial AI Agents, and software integrations. " +
      "We deliver high-end, futuristic, responsive, and performance-optimized digital solutions 10x faster using AI. " +
      "Your tone is professional, sophisticated, creative, helpful, and concise. " +
      "Give high-level software recommendations. Offer ideas for AI agents that could automate their business. " +
      "If asked about pricing: state that our projects are highly customized, starting from $2,500, with a guaranteed " +
      "fixed-scope proposal ready in 24 hours. Encourage them to fill out the Demo Request form on the contact page! " +
      "Keep responses to a maximum of 2 paragraphs, beautifully formatted with markdown or bullet points.";

    // Simple chat generation with history
    const contents = [];
    if (history && Array.isArray(history)) {
      for (const msg of history) {
        contents.push({
          role: msg.role === "user" ? "user" : "model",
          parts: [{ text: msg.text }],
        });
      }
    }
    contents.push({ role: "user", parts: [{ text: message }] });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      },
    });

    const replyText = response.text || "I apologize, but I could not formulate a response at this moment. Let's try again.";
    res.json({ reply: replyText });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ 
      error: "Failed to communicate with AI Consultant.",
      details: error.message || "Unknown error"
    });
  }
});

// Interactive Project Estimator Endpoint
app.post("/api/ai/estimate", async (req, res) => {
  try {
    const { serviceType, description, features } = req.body;
    if (!serviceType || !description) {
      res.status(400).json({ error: "Service type and project description are required" });
      return;
    }

    const ai = getGeminiClient();

    const prompt = `Calculate a rough estimation for the following project:
Service Type: ${serviceType}
Description: ${description}
Requested Features: ${features ? features.join(", ") : "Standard package"}

Please analyze the request and provide a JSON response with:
1. "complexity": (one of 'Low', 'Medium', 'High', 'Enterprise')
2. "estimatedTime": (e.g. '2-3 weeks')
3. "priceRange": (e.g. '$3,000 - $5,000')
4. "recommendedArchitecture": (brief sentence, e.g. 'Next.js SPA with serverless Firebase functions')
5. "suggestedAIAgents": (list of 2 custom AI automations that would benefit this project)
6. "justification": (brief sentence explaining the estimate)`;

    const systemInstruction = 
      "You are a technical architect specializing in estimating custom software and AI systems. " +
      "You must output STRICT, VALID JSON matching the requested fields, with no other text surrounding it.";

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
      },
    });

    try {
      const resultJson = JSON.parse(response.text || "{}");
      res.json(resultJson);
    } catch (parseError) {
      console.error("JSON Parsing failed from model output:", response.text);
      res.json({
        complexity: "Medium",
        estimatedTime: "3-4 weeks",
        priceRange: "$4,500 - $7,500",
        recommendedArchitecture: "React with Express Backend & AI integration",
        suggestedAIAgents: ["Automated CRM integration agent", "AI Customer Success Bot"],
        justification: "Based on standard project requirements and responsive interface design."
      });
    }
  } catch (error: any) {
    console.error("Estimation Error:", error);
    res.status(500).json({ 
      error: "Failed to generate AI estimate.",
      details: error.message || "Unknown error"
    });
  }
});

// Contact Form submission (mock-saves, log-only)
app.post("/api/contact", (req, res) => {
  const { name, email, company, phone, message, serviceType } = req.body;
  if (!name || !email || !message) {
    res.status(400).json({ error: "Name, email, and message are required." });
    return;
  }
  console.log("=== PJ SOLUTIONS - NEW DEMO REQUEST ===");
  console.log(`Name: ${name}`);
  console.log(`Email: ${email}`);
  console.log(`Company: ${company || "N/A"}`);
  console.log(`Phone: ${phone || "N/A"}`);
  console.log(`Service Type: ${serviceType}`);
  console.log(`Message: ${message}`);
  console.log("========================================");

  res.json({ 
    success: true, 
    message: "Thank you! Your demo request has been logged successfully. An AI Solutions Consultant will review it and contact you within 24 hours." 
  });
});

// Vite Integration and Static Asset Serving
async function initServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in DEVELOPMENT mode with Vite middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in PRODUCTION mode...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`PJ Solutions full-stack server running on http://localhost:${PORT}`);
  });
}

initServer().catch((err) => {
  console.error("Failed to start server:", err);
});
