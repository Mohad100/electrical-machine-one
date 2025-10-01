import express from 'express';
import cors from 'cors';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

const app = express();
const port = 3001;

// Enable CORS for the frontend
app.use(cors({
  origin: 'http://localhost:3000'
}));

app.use(express.json());

// Initialize Gemini AI
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

app.post('/api/chat', async (req, res) => {
  try {
    const { question } = req.body;
    
    if (!question) {
      return res.status(400).json({ error: 'Question is required' });
    }

    const systemInstruction = `You are an expert tutor specializing in Electrical Machines for university-level engineering students. Your goal is to provide clear, concise, and accurate explanations. When solving problems, break down the solution into step-by-step parts, explaining the formulas used and the reasoning behind each step. Use LaTeX for all mathematical formulas and equations, enclosed in dollar signs (e.g., $E=mc^2$). Be friendly and encouraging.`;

    const fullPrompt = `${systemInstruction}\n\nUser Question: ${question}`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-1.5-flash',
      contents: fullPrompt
    });
    
    const text = response.text || "I'm sorry, I couldn't generate a response. Please try again.";
    res.json({ response: text });
    
  } catch (error) {
    console.error('Gemini API call failed:', error);
    
    if (error.message && /API[-_ ]key/i.test(error.message)) {
      res.status(401).json({ 
        error: "Sorry, the provided API key is not valid or has insufficient permissions." 
      });
    } else {
      res.status(500).json({ 
        error: "Sorry, I encountered an error while trying to process your request. This could be due to a network issue or a problem with the service." 
      });
    }
  }
});

app.listen(port, () => {
  console.log(`Backend server running at http://localhost:${port}`);
});