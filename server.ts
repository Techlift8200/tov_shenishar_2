import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import { events } from "./src/data.js"; // We'll export the mock events from here

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  app.post("/api/gemini", async (req, res) => {
    try {
      const { prompt } = req.body;
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction: `You are an AI assistant for the application 'טוב שנשאר'. 
Your task is to help the user find the best matching event from the provided list of events.
You MUST reply in Hebrew. 
Compare the user's request (e.g. food type, kosher status, area, time, portions) with the events.
Recommend one best match and optionally one or two alternatives. Explain briefly why they match.
If no exact match exists, explain why and recommend the closest one.
NEVER invent an event, dish, location, or pickup time that is not in the data provided.
Include the event ID in your response so the frontend can link to it. Format it as exactly: [ID: eventId].

Here are the currently available events:
${JSON.stringify(events, null, 2)}
`,
        },
      });

      res.json({ text: response.text });
    } catch (error) {
      console.error("Gemini API error:", error);
      res.status(500).json({ error: "Failed to generate AI response" });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
