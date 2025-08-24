require("dotenv").config();
const express = require("express");
const axios = require("axios");
const app = express();

const PORT = process.env.PORT || 4000; 

const link = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent";

app.use(express.json());

app.post("/generate", async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required" });
    }

    const data = {
      contents: [
        {
          parts: [
            {
              text: prompt  
            }
          ]
        }
      ]
    };

    const headers = {
      headers: {
        "x-goog-api-key": process.env.GEMINI_API_KEY,
        "Content-Type": "application/json"
      }
    };

    const response = await axios.post(link, data, headers);
    res.json(response.data);
  } catch (err) {
    console.error(err.response?.data || err.message); 
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`); 
});
