# MindfulChat - Promoting Positive Communication for Students 🌸

A beautiful, supportive chatbot application designed to help students communicate mindfully and respectfully using AI-powered toxicity detection.

## Features ✨

### Core Functionality
- **Real-time Chat Interface**: Clean, intuitive chat UI where students can type and send messages
- **AI-Powered Toxicity Detection**: Integrates with Hugging Face's toxic-bert model to detect negative, aggressive, or toxic language
- **Empathetic Responses**: When toxic language is detected, the bot responds with supportive, encouraging messages like a caring friend
- **Chat History**: Clear distinction between student messages and bot replies with timestamps
- **Persistent Storage**: All messages and settings are saved locally using localStorage

### Teacher Dashboard 📊
- **Statistics Overview**: 
  - Total messages sent
  - Number of flagged messages
  - Positive communication rate
  - Bot response count
- **Flagged Messages Review**: Teachers can see recently detected negative messages with toxicity scores
- **Real-time Updates**: Dashboard updates automatically as students chat

### Design & UX 🎨
- **Calming Color Palette**: Soothing purples, blues, and gradients create a supportive atmosphere
- **Modern Glassmorphism**: Beautiful frosted glass effects with smooth animations
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Smooth Animations**: Micro-interactions enhance user engagement
- **Premium Typography**: Uses Inter and Outfit fonts for clarity and modern aesthetics

## Technology Stack 🛠️

- **React 18**: Functional components with hooks (useState, useEffect, useRef)
- **Hugging Face Inference API**: toxic-bert model for toxicity detection
- **Vanilla CSS**: Custom design system with CSS variables
- **localStorage**: Client-side data persistence
- **No build tools required**: Runs directly in the browser using Babel standalone

## Setup Instructions 🚀

### 1. Get a Hugging Face API Key (Free)
1. Go to [Hugging Face](https://huggingface.co/)
2. Create a free account or sign in
3. Navigate to [Settings > Access Tokens](https://huggingface.co/settings/tokens)
4. Click "New token" and create a token with "read" permissions
5. Copy your API key

### 2. Run the Application
1. Open `index.html` in a modern web browser (Chrome, Firefox, Edge, Safari)
2. Enter your Hugging Face API key in the configuration section
3. Click "Save API Key"
4. Start chatting!

**Note**: The app will work with limited functionality without an API key (it won't detect toxicity but will still show the interface).

## How It Works 🔍

### For Students
1. Type a message in the chat input
2. Press Enter or click the send button
3. The message is analyzed for toxic content
4. If toxic language is detected:
   - The bot responds with an empathetic message
   - Suggests calmer ways to communicate
   - The message is flagged for teacher review
5. If the message is positive:
   - The bot acknowledges the respectful communication
   - Encourages continued positive interaction

### For Teachers
1. View the dashboard on the right side
2. Monitor statistics about student communication
3. Review flagged messages with toxicity scores
4. Use insights to guide classroom discussions about respectful communication

## API Integration Details 🔌

The app uses the Hugging Face Inference API with the `unitary/toxic-bert` model:

- **Endpoint**: `https://api-inference.huggingface.co/models/unitary/toxic-bert`
- **Method**: POST
- **Authentication**: Bearer token (your API key)
- **Detection Threshold**: Messages with >50% toxicity score are flagged
- **Labels Detected**: toxic, obscene, threat, insult

## File Structure 📁

```
Project2/
├── index.html      # Main HTML file with React dependencies
├── styles.css      # Complete CSS design system
├── app.js          # React application with all components
└── README.md       # This file
```

## Components Architecture 🏗️

### Main Components
- **App**: Root component managing state and API calls
- **Message**: Individual message bubble component
- **LoadingIndicator**: Animated loading state
- **FlaggedItem**: Flagged message display in teacher panel

### Key Features Implementation
- **State Management**: React hooks (useState for messages, API key, loading states)
- **Side Effects**: useEffect for localStorage persistence and auto-scrolling
- **API Calls**: Async/await pattern for Hugging Face API integration
- **Conditional Rendering**: Different responses based on toxicity detection

## Customization Options 🎨

### Modify Bot Responses
Edit the `generateEmpatheticResponse()` function in `app.js` to customize the supportive messages.

### Adjust Toxicity Threshold
Change the threshold in the `analyzeToxicity()` function:
```javascript
return {
    isToxic: maxScore > 0.5,  // Change 0.5 to your preferred threshold
    score: maxScore
};
```

### Change Color Scheme
Modify CSS variables in `styles.css`:
```css
:root {
    --primary-purple: #667eea;
    --accent-blue: #4facfe;
    /* ... other colors */
}
```

## Browser Compatibility 🌐

- ✅ Chrome/Edge (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Opera

## Privacy & Data 🔒

- All data is stored locally in your browser (localStorage)
- No data is sent to external servers except the Hugging Face API for toxicity analysis
- API key is stored locally and never shared
- Chat history can be cleared by clearing browser data

## Future Enhancements 💡

Potential features to add:
- Export chat history as PDF
- Multiple language support
- Sentiment analysis graphs
- Custom word filters
- Parent/guardian access
- Integration with learning management systems

## Troubleshooting 🔧

### API Key Not Working
- Ensure you copied the entire key
- Check that the token has "read" permissions
- Try generating a new token

### Messages Not Saving
- Check if localStorage is enabled in your browser
- Clear browser cache and try again
- Ensure you're not in private/incognito mode

### Toxicity Detection Not Working
- Verify your API key is saved
- Check browser console for error messages
- The Hugging Face model may need a few seconds to load initially

## Credits 👏

- **AI Model**: Unitary's toxic-bert from Hugging Face
- **Fonts**: Inter and Outfit from Google Fonts
- **Icons**: Unicode emoji characters
- **Design Inspiration**: Modern web design best practices

## License 📄

This project is open source and available for educational purposes.

---

Built with ❤️ to promote positive communication in education.
