# AI Translator App

A modern, responsive web application for translating text between multiple languages using Google's Gemini AI model through LangChain.

## Features

- 🌍 **Multi-language Support**: Translate between 12+ languages
- 🎨 **Modern UI**: Beautiful, responsive design with smooth animations
- 🔊 **Text-to-Speech**: Listen to translations in the target language (Note: Limited support for Urdu, Hindi, and Arabic)
- 📋 **Copy to Clipboard**: Easy copying of translated text
- ⌨️ **Keyboard Shortcuts**: Quick access to common actions
- 📱 **Mobile Responsive**: Works perfectly on all devices
- 🔄 **Language Swap**: Quickly swap source and target languages
- ⚡ **Real-time Translation**: Powered by Google Gemini AI

## Supported Languages

- English
- Spanish
- French
- German
- Italian
- Portuguese
- Russian
- Japanese
- Korean
- Chinese
- Arabic
- Hindi
- Urdu

## Prerequisites

- Node.js (v16 or higher)
- Google AI API key

## Setup Instructions

### 1. Clone or Download the Project

Make sure you have all the files in your project directory:
- `public/index.html` - Frontend interface
- `public/styles.css` - Styling
- `public/app.js` - Frontend JavaScript
- `server.js` - Backend server
- `package.json` - Dependencies
- `.env` - Environment variables (create this)

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure API Key

1. Get your Google AI API key from [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a `.env` file in your project root
3. Add your API key to the `.env` file:

```env
GOOGLE_API_KEY=your_actual_google_api_key_here
```

### 4. Start the Server

```bash
# Production mode
npm start

# Development mode (with auto-restart)
npm run dev
```

### 5. Open the Application

Open your browser and navigate to:
```
http://localhost:3000
```

## Usage

### Basic Translation
1. Select the source language from the "From" dropdown
2. Select the target language from the "To" dropdown
3. Enter or paste text in the left textarea
4. Click "Translate" or press `Ctrl/Cmd + Enter`

### Additional Features
- **Swap Languages**: Click the exchange button to swap source and target languages
- **Copy Translation**: Click the copy button to copy the translation to clipboard
- **Text-to-Speech**: Click the speaker button to hear the translation
- **Clear Text**: Click the clear button to reset both text areas

### Keyboard Shortcuts
- `Ctrl/Cmd + Enter`: Translate
- `Ctrl/Cmd + Shift + C`: Copy translation
- `Escape`: Clear all text

## API Endpoints

### POST /translate
Translates text from one language to another.

**Request Body:**
```json
{
  "text": "Hello, how are you?",
  "fromLanguage": "English",
  "toLanguage": "Spanish"
}
```

**Response:**
```json
{
  "translation": "Hola, ¿cómo estás?",
  "fromLanguage": "English",
  "toLanguage": "Spanish",
  "originalText": "Hello, how are you?"
}
```

### GET /health
Health check endpoint.

**Response:**
```json
{
  "status": "OK",
  "timestamp": "2024-01-01T12:00:00.000Z",
  "model": "gemini-2.0-flash"
}
```

## Project Structure

```
LangChain/
├── public/            # Static files served to browser
│   ├── index.html     # Main HTML file
│   ├── styles.css     # CSS styling
│   └── app.js        # Frontend JavaScript
├── server.js          # Express server
├── model.js           # LangChain model test
├── package.json       # Dependencies and scripts
├── .env              # Environment variables
└── README.md         # This file
```

## Troubleshooting

### Common Issues

1. **"API key not configured" error**
   - Make sure your `.env` file exists and contains `GOOGLE_API_KEY=your_key`
   - Restart the server after adding the API key

2. **"Translation failed" error**
   - Check your internet connection
   - Verify your API key is valid
   - Check if you've exceeded your API quota

3. **Server won't start**
   - Make sure all dependencies are installed: `npm install`
   - Check if port 3000 is available
   - Try a different port by setting `PORT=3001` in your `.env` file

4. **Frontend not loading**
   - Make sure the server is running
   - Check browser console for errors
   - Verify all files are in the correct location

### Development

To run in development mode with auto-restart:
```bash
npm run dev
```

To test the LangChain model directly:
```bash
npm run test
```

## Technologies Used

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Node.js, Express.js
- **AI**: Google Gemini (via LangChain)
- **Styling**: Custom CSS with responsive design
- **Icons**: Font Awesome

## License

This project is open source and available under the MIT License.

## Contributing

Feel free to submit issues and enhancement requests!

---

**Note**: Make sure to keep your API key secure and never commit it to version control. The `.env` file should be added to your `.gitignore` file. 
>>>>>>> 2fdf437 (Translator App using langchain)
