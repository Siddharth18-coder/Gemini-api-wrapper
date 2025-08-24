# Gemini API Wrapper

A simple AI wrapper created using Node.js and Express.

## ⚠️ Important Notes
- Please use your **own Gemini API key**.  
- This is a **backend/server-side project**. Use Postman or other API clients to test the wrapper.  
- This is my **first API project** that I built on my own.

## Features
- `/generate` endpoint to send a prompt to Gemini and get AI-generated responses.
- Uses Axios to handle requests to the Gemini API.
- Handles JSON requests and responses.

## Usage
1. Create a `.env` file in the project root: GEMINI_API_KEY=your_api_key_here
2. Install dependencies: like axios,dotenv,express.
3. Send POST requests to /generate using Postman POST http://localhost:4000/generate
Content-Type: application/json

{
  "prompt": "Explain how AI works in a few words"
}
