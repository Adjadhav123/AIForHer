# Women Startup Assistant - AI for Her

An interactive AI-powered chatbot designed to help women entrepreneurs discover personalized startup ideas and business opportunities.

## Features

### 🤖 AI-Powered Suggestions
- **LangChain Integration**: Advanced AI using Google's Gemini models
- **Personalized Recommendations**: Tailored based on user background, skills, and interests
- **Multi-language Support**: English, Hindi, Marathi, Tamil, Telugu, Bengali, Gujarati, Punjabi
- **Smart Fallbacks**: Graceful degradation when services are unavailable

### 👩‍💼 Women-Centric Focus
- **Targeted Opportunities**: Business ideas specifically suitable for women entrepreneurs
- **Work-Life Balance**: Considerations for flexible schedules and family commitments
- **Low-Investment Options**: Ideas that require minimal startup capital
- **Scalable Models**: Businesses that can grow from small beginnings

### 🎯 Personalization Features
- **User Profiles**: Save education, experience, skills, interests, and preferences
- **Budget Considerations**: Ideas based on available investment range
- **Location-Aware**: Regional and local business opportunities
- **Time Commitment**: Part-time, full-time, or flexible schedule options

### 💬 Interactive Chat Interface
- **Modern UI**: Beautiful, responsive design with gradient themes
- **Voice Input**: Speech-to-text for hands-free interaction
- **Text-to-Speech**: Audio responses for accessibility
- **Quick Actions**: Pre-defined prompts for common queries
- **Category Browse**: Explore ideas by industry (Tech, Health, Education, etc.)

### 🔧 Advanced Features
- **Dark Mode**: Eye-friendly interface for extended use
- **Mobile Responsive**: Works perfectly on all devices
- **Conversation History**: Track and review past interactions
- **Export Options**: Copy responses for future reference
- **Settings Management**: Customize behavior and preferences

## Installation

### Prerequisites
```bash
Python 3.8+
pip package manager
```

### Install Dependencies
```bash
pip install flask flask-cors google-generativeai langchain-google-genai deep-translator
```

### Setup
1. Clone or download the project files
2. Ensure all files are in the correct structure:
   ```
   AIForHer/
   ├── app.py
   ├── templates/
   │   └── index.html
   ├── static/
   │   ├── css/
   │   │   └── style.css
   │   └── js/
   │       └── app.js
   └── requirements.txt
   ```

3. The Google API key is already configured in the code:
   - **API Key**: `AIzaSyDIp_PVkNFRHEUuEIGZdZDKGFqWgmiTQDk`
   - No additional configuration needed

## Usage

### Starting the Application
```bash
python app.py
```

The server will start on `http://localhost:5000`

### Using the Chatbot

#### 1. **Quick Start**
- Open the application in your browser
- Click on category buttons (Tech, Health, Education, etc.)
- Or use quick action buttons for common queries

#### 2. **Personalized Experience**
- Click the "Profile" button to add your information:
  - Education background
  - Work experience
  - Industry interests
  - Skills and location
  - Investment budget
  - Time availability

#### 3. **Ask Questions**
Example queries:
- "What startup ideas would work for someone with a marketing background?"
- "I have ₹50,000 to invest and want to start an online business"
- "Suggest part-time business ideas for working mothers"
- "What are some creative business ideas I can start from home?"

#### 4. **Use Voice Features**
- Click the microphone button for voice input
- Toggle text-to-speech for audio responses
- Supports multiple Indian languages

## API Endpoints

### Chat API
```
POST /api/chat
Content-Type: application/json

{
    "message": "Your question here",
    "language": "en",
    "profile": {
        "education": "MBA",
        "experience": "5 years in marketing",
        "interests": "Technology, Health",
        "skills": "Digital marketing, Content creation",
        "location": "Mumbai",
        "budget": "50k-1l",
        "time_commitment": "part-time"
    }
}
```

### Health Check
```
GET /api/health
```

### Clear Conversation
```
POST /api/clear
```

### Supported Languages
```
GET /api/languages
```

## Technology Stack

### Backend
- **Flask**: Web framework
- **LangChain**: AI orchestration
- **Google Generative AI**: Gemini 2.0 Flash model
- **Deep Translator**: Multi-language support

### Frontend
- **HTML5**: Modern semantic markup
- **CSS3**: Advanced styling with gradients, animations
- **JavaScript ES6+**: Interactive functionality
- **Font Awesome**: Icons
- **Google Fonts**: Typography

### AI Features
- **Primary Model**: Gemini 2.0 Flash
- **Fallback Model**: Gemini 1.5 Flash
- **Legacy Support**: Gemini Pro
- **Translation**: Google Translate API
- **Speech**: Web Speech API

## Customization

### Adding New Categories
Edit the `category-grid` in `index.html`:
```html
<button class="category-item" data-category="newcategory">
    <i class="fas fa-icon"></i>
    <span>New Category</span>
</button>
```

Add corresponding message in `app.js`:
```javascript
const messages = {
    newcategory: "Your prompt for the new category"
};
```

### Modifying AI Prompts
Edit the prompts in `app.py` for different response styles:
```python
system_prompt = """You are an expert startup advisor..."""
```

### UI Themes
Modify CSS variables in `style.css`:
```css
:root {
    --primary-color: #667eea;
    --secondary-color: #764ba2;
    --accent-color: #28a745;
}
```

## Troubleshooting

### Common Issues

1. **AI Not Responding**
   - Check internet connection
   - Verify API key is valid
   - Look at browser console for errors

2. **Voice Features Not Working**
   - Ensure microphone permissions
   - Check browser compatibility
   - Test with different browsers

3. **Translation Issues**
   - Some languages may have limited support
   - Check console for translation errors
   - Fallback to English if needed

### Development Mode
Run with debug enabled:
```bash
python app.py
```
Check `debug=True` in the Flask app configuration.

## Browser Compatibility

### Fully Supported
- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

### Partial Support
- Internet Explorer 11 (no voice features)
- Older mobile browsers

## Contributing

### Code Structure
- `app.py`: Backend Flask application and AI logic
- `templates/index.html`: Main HTML template
- `static/css/style.css`: Styling and animations
- `static/js/app.js`: Frontend JavaScript functionality

### Guidelines
1. Follow existing code style
2. Test on multiple browsers
3. Ensure mobile responsiveness
4. Add comments for complex logic
5. Test AI responses for quality

## License

This project is designed for educational and empowerment purposes, specifically to help women entrepreneurs discover business opportunities.

## Support

For issues or questions:
1. Check the browser console for errors
2. Verify all dependencies are installed
3. Ensure the Flask server is running
4. Test with different browsers

## Future Enhancements

### Planned Features
- **Business Plan Generation**: AI-powered business plan creation
- **Market Research**: Automated market analysis
- **Funding Resources**: Information about grants and funding for women
- **Mentor Matching**: Connect with experienced entrepreneurs
- **Progress Tracking**: Track business development milestones
- **Community Features**: Connect with other women entrepreneurs

### Technical Improvements
- **Database Integration**: Store user profiles and conversations
- **Advanced Analytics**: Track usage patterns and success metrics
- **API Rate Limiting**: Prevent abuse and ensure fair usage
- **Caching System**: Improve response times
- **Advanced NLP**: Better understanding of complex queries