import express from 'express';
import cors from 'cors';
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { HumanMessage, SystemMessage } from "@langchain/core/messages";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public')); // Serve static files from public folder

// Initialize the LangChain model
const model = new ChatGoogleGenerativeAI({
  model: "gemini-2.0-flash",
  temperature: 0
});

// Translation endpoint
app.post('/translate', async (req, res) => {
  try {
    const { text, fromLanguage, toLanguage } = req.body;

    // Validate input
    if (!text || !fromLanguage || !toLanguage) {
      return res.status(400).json({ 
        error: 'Missing required fields: text, fromLanguage, toLanguage' 
      });
    }

    if (text.trim().length === 0) {
      return res.status(400).json({ 
        error: 'Text cannot be empty' 
      });
    }

    if (fromLanguage === toLanguage) {
      return res.status(400).json({ 
        error: 'Source and target languages must be different' 
      });
    }

    // Create the system message for translation
    const systemPrompt = `You are a professional translator. Translate the following text from ${fromLanguage} to ${toLanguage}. 
    
    Important guidelines:
    - Provide only the translation, no explanations or additional text
    - Maintain the original meaning and tone
    - Preserve formatting, punctuation, and structure
    - If the text contains proper nouns or names, translate them appropriately for the target language
    - For technical terms, use the most appropriate translation for the target language
    - Keep the translation natural and fluent in the target language`;

    const messages = [
      new SystemMessage(systemPrompt),
      new HumanMessage(text)
    ];

    // Get translation from LangChain
    const response = await model.invoke(messages);
    
    // Extract the translation content
    const translation = response.content;

    res.json({ 
      translation: translation,
      fromLanguage: fromLanguage,
      toLanguage: toLanguage,
      originalText: text
    });

  } catch (error) {
    console.error('Translation error:', error);
    
    // Handle specific API errors
    if (error.message.includes('API key')) {
      return res.status(500).json({ 
        error: 'API key not configured. Please check your GOOGLE_API_KEY environment variable.' 
      });
    }
    
    if (error.message.includes('quota')) {
      return res.status(429).json({ 
        error: 'API quota exceeded. Please try again later.' 
      });
    }
    
    res.status(500).json({ 
      error: 'Translation failed. Please try again.' 
    });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    model: 'gemini-2.0-flash'
  });
});

// Root endpoint - serve the translator app
app.get('/', (req, res) => {
  res.sendFile('index.html', { root: 'public' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({ 
    error: 'Internal server error' 
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ 
    error: 'Endpoint not found' 
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 AI Translator server running on http://localhost:${PORT}`);
  console.log(`📝 Translation endpoint: http://localhost:${PORT}/translate`);
  console.log(`🏥 Health check: http://localhost:${PORT}/health`);
  
  // Check if API key is configured
  if (!process.env.GOOGLE_API_KEY) {
    console.warn('⚠️  Warning: GOOGLE_API_KEY not found in environment variables');
    console.warn('   Please add your Google API key to the .env file');
  } else {
    console.log('✅ Google API key configured');
  }
});

export default app; 