# 🎨 Do Your Image - AI Image Generator

**Do Your Image** is a professional full-stack application that combines React frontend with Node.js backend, featuring AI-powered image generation capabilities. Create stunning professional images with advanced AI technology and MCP (Model Context Protocol) integration.

![Do Your Image Application Screenshot](app-screenshot.png)

## ✨ Features

- **AI-Powered Image Generation**: Generate professional images using advanced AI technology
- **Multiple Image Types**: Support for marketing images, business logos, product mockups, food photography, business portraits, and commercial products
- **MCP Integration**: Built with Model Context Protocol for enhanced AI capabilities
- **Modern UI/UX**: Beautiful, responsive interface with gradient backgrounds and smooth animations
- **Real-time API Status**: Monitor API connectivity and response status
- **Professional Design**: Clean, modern interface designed for professional use

## 🚀 Technology Stack

- **Frontend**: React 19, TypeScript, Modern CSS
- **Backend**: Node.js, Express, TypeScript
- **AI Integration**: Google Generative AI, MCP Protocol
- **Testing**: Playwright for end-to-end testing
- **Development**: Hot reload, concurrent development servers

## 📁 Project Structure

```
do-your-image/
├── client/                 # React frontend application
│   ├── src/
│   │   ├── components/     # React components
│   │   │   ├── App.tsx    # Main application component
│   │   │   └── ImageGenerator.tsx  # Image generation interface
│   │   ├── hooks/         # Custom React hooks
│   │   └── index.tsx      # Application entry point
│   ├── public/            # Static assets
│   └── package.json       # Frontend dependencies
├── server/                # Node.js backend API
│   ├── src/
│   │   ├── controllers/   # API controllers
│   │   ├── routes/       # API routes
│   │   ├── skills/       # MCP skills implementation
│   │   ├── types/        # TypeScript type definitions
│   │   └── app.ts        # Express server setup
│   └── package.json      # Backend dependencies
├── tests/                 # Playwright test suite
│   └── simple.spec.ts     # End-to-end tests
├── nanobananaMCP/         # MCP integration package
└── README.md             # This file
```

## 🛠️ Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Google AI API key (for image generation)

### Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd do-your-image
   ```

2. **Install all dependencies:**
   ```bash
   npm run install-all
   ```

3. **Set up environment variables:**
   ```bash
   # Create .env file in the root directory
   echo "GOOGLE_AI_API_KEY=your_api_key_here" > .env
   ```

### 🚀 Running the Application

**Option 1: Run both client and server concurrently**
```bash
npm run dev
```

**Option 2: Run separately**
```bash
# Terminal 1 - Start the server
npm run server

# Terminal 2 - Start the client
npm run client
```

### 📱 Usage

1. **Open your browser** and navigate to `http://localhost:3000`
2. **Select image type** from the dropdown (Marketing, Logo, Product, etc.)
3. **Enter your prompt** describing the image you want to generate
4. **Click "✨ Generate Image"** to create your AI-generated image
5. **Monitor API status** using the "📊 Get MCP Status" button

### 🧪 Testing

Run the Playwright test suite:
```bash
npm test
```

Run tests with visual debugging:
```bash
npm run test:headed
```

## 🔧 API Endpoints

- `GET /api/example` - Test API connectivity
- `POST /api/generate-image` - Generate AI images
- `GET /api/mcp-status` - Get MCP integration status

## 🎯 Key Features Explained

### AI Image Generation
The application uses Google's Generative AI to create professional images based on your prompts. Simply describe what you want, and the AI will generate a high-quality image.

### MCP Integration
Model Context Protocol (MCP) integration provides enhanced AI capabilities and seamless communication between the frontend and AI services.

### Responsive Design
The application features a modern, responsive design with:
- Gradient backgrounds
- Smooth animations
- Professional typography
- Mobile-friendly interface

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with React and Node.js
- Powered by Google Generative AI
- Enhanced with MCP Protocol
- Tested with Playwright

---

**Ready to create amazing images?** 🎨 Start the application and let AI help you bring your ideas to life!