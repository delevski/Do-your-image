# MCP Integration Guide

**Do Your Image** now includes integration with the nanobananaMCP server for AI-powered image generation.

## Setup Instructions

### 1. Get Google AI API Key
1. Visit [Google AI Studio](https://aistudio.google.com/apikey)
2. Create a new API key
3. Copy the API key

### 2. Set Environment Variable
```bash
export GOOGLE_API_KEY='your-google-ai-api-key-here'
```

### 3. Install Dependencies
The MCP server dependencies are already installed in the `nanobananaMCP` directory.

### 4. Start the Application
```bash
npm run dev
```

## Available Endpoints

### Server Endpoints
- `GET /api/example` - Basic API test
- `GET /api/mcp-status` - Get MCP server status and capabilities
- `POST /api/generate-image` - Generate images using MCP server

### MCP Image Generation Types
- **Marketing Image** - Professional marketing visuals and hero images
- **Business Logo** - Create logos with accurate text rendering
- **Product Mockup** - Design realistic product mockups for e-commerce
- **Food Photography** - Appetite-appealing food photography
- **Business Portrait** - Professional headshots and business portraits
- **Commercial Product** - E-commerce product photography

## Usage

### Using the Web Interface
1. Open http://localhost:3000
2. Use the "MCP Image Generator" section
3. Select generation type
4. Enter your prompt
5. Click "Generate Image"

### Using the API Directly
```bash
# Get MCP status
curl http://localhost:5000/api/mcp-status

# Generate an image
curl -X POST http://localhost:5000/api/generate-image \
  -H "Content-Type: application/json" \
  -d '{
    "type": "marketing",
    "prompt": "A professional coffee shop interior with warm lighting",
    "options": {}
  }'
```

## Generated Images
Images are saved to the `generated-images/` directory in the project root.

## Troubleshooting

### Common Issues
1. **"GOOGLE_API_KEY not found"** - Make sure you've set the environment variable
2. **"MCP server failed"** - Check that the API key is valid and has sufficient quota
3. **Images not generating** - Verify the API key has image generation permissions

### Debug Mode
To see detailed MCP server output, check the server console logs.

## Features

### Business-Focused Tools
- Marketing image generation with professional quality
- Logo creation with accurate text rendering
- Product mockups for e-commerce
- Food photography for restaurants
- Business portraits for professional use
- Commercial product photography

### Advanced Photography Techniques
- Professional lighting setups
- Camera specifications (lens, aperture, focus)
- Composition techniques
- Business context optimization
- Brand consistency guidelines

## Next Steps
1. Set your Google AI API key
2. Restart the application
3. Test image generation through the web interface
4. Check the `generated-images/` folder for your created images
