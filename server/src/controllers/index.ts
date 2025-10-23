// This file exports controller functions that handle incoming requests.
// You can define your controller functions here and export them for use in your routes.

import { Request, Response } from 'express';
import { generateMarketingImage, generateBusinessLogo, generateProductMockup } from '../mcp-integration';

export const getExample = (req: Request, res: Response): void => {
  res.json({ message: 'Hello from the server!' });
};

// MCP Image Generation Controller
export const generateImage = async (req: Request, res: Response): Promise<void> => {
  const { type, prompt, options } = req.body;
  
  try {
    let result;
    
    switch (type) {
      case 'marketing':
        result = await generateMarketingImage(prompt, options);
        break;
      case 'logo':
        result = await generateBusinessLogo(prompt, options?.style || 'modern');
        break;
      case 'product':
        result = await generateProductMockup(prompt, options?.description || 'Professional product');
        break;
      default:
        result = await generateMarketingImage(prompt, options);
    }
    
    if (result.success) {
      res.json({
        success: true,
        message: result.message,
        filepath: result.filepath,
        filename: result.filename,
        type: type,
        prompt: prompt
      });
    } else {
      res.status(500).json({
        success: false,
        error: result.error
      });
    }
    
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      details: error instanceof Error ? error.message : 'Unknown error'
    });
  }
};

// Get MCP Server Status
export const getMCPStatus = (req: Request, res: Response): void => {
  res.json({
    status: 'MCP Server Integration Ready',
    capabilities: [
      'Marketing Image Generation',
      'Business Logo Creation', 
      'Product Mockup Generation',
      'Food Photography',
      'Business Portraits',
      'Commercial Product Photography'
    ],
    endpoints: {
      generateImage: '/api/generate-image',
      status: '/api/mcp-status'
    }
  });
};

// Add more controller functions as needed.