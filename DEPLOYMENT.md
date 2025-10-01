# Electrical Machines Course Assistant

A React-based educational application for learning about electrical machines with AI-powered explanations and problem solving.

## Features

- Interactive topic exploration
- AI-powered problem solving using Google Gemini
- Quiz functionality
- LaTeX formula rendering
- Dark/Light theme support

## Deployment to Vercel

### Prerequisites

1. A Google Gemini API key from [Google AI Studio](https://aistudio.google.com/app/apikey)
2. A Vercel account

### Steps

1. **Clone/Download the project**

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Deploy to Vercel:**
   ```bash
   npx vercel
   ```

4. **Configure environment variables in Vercel:**
   - Go to your Vercel project dashboard
   - Go to Settings → Environment Variables
   - Add a new environment variable:
     - Name: `GEMINI_API_KEY`
     - Value: Your Google Gemini API key
   - Click "Save"

5. **Redeploy:**
   ```bash
   npx vercel --prod
   ```

### Local Development

1. **Create a `.env.local` file:**
   ```
   GEMINI_API_KEY=your_api_key_here
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

The app will be available at `http://localhost:3000`

## Architecture

- **Frontend**: React + Vite + TypeScript
- **Backend**: Vercel serverless functions
- **AI**: Google Gemini API
- **Styling**: Tailwind CSS
- **Math Rendering**: KaTeX

## API Endpoints

- `POST /api/chat` - Send questions to the AI tutor

## Environment Variables

- `GEMINI_API_KEY` - Your Google Gemini API key (required)