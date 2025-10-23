import { GoogleGenerativeAI } from "@google/generative-ai";
import * as fs from "node:fs";
import * as path from "node:path";

// Initialize Gemini AI
const API_KEY = process.env.GOOGLE_API_KEY || 'AIzaSyDNtYoW3xB4tVbodF2G5e51zV8GgcoCjoc';
const ai = new GoogleGenerativeAI(API_KEY);
const model = ai.getGenerativeModel({ model: "gemini-2.5-flash-image-preview" });

/**
 * Save generated image to disk
 */
async function saveGeneratedImage(imageData: string, filename: string): Promise<string> {
  try {
    const outputDir = path.join(process.cwd(), "generated-images");
    
    // Create output directory if it doesn't exist
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }
    
    const filepath = path.join(outputDir, filename);
    const buffer = Buffer.from(imageData, "base64");
    
    // Validate image size (limit to 50MB)
    if (buffer.length > 50 * 1024 * 1024) {
      throw new Error("Generated image exceeds 50MB limit");
    }
    
    await fs.promises.writeFile(filepath, buffer);
    
    return filepath;
  } catch (error) {
    throw new Error(`Failed to save image: ${error instanceof Error ? error.message : String(error)}`);
  }
}

/**
 * Generate marketing image
 */
export async function generateMarketingImage(prompt: string, options: any = {}) {
  try {
    const fullPrompt = `A professional marketing image: ${prompt}. ` +
      `High-quality commercial photography with professional lighting, ` +
      `sharp focus, and business-appropriate styling. ` +
      `Ultra-high resolution suitable for marketing materials.`;

    const response = await model.generateContent(fullPrompt);
    
    for (const part of response.response.candidates?.[0]?.content.parts || []) {
      if (part.inlineData?.data) {
        const filename = `marketing-${Date.now()}.png`;
        const filepath = await saveGeneratedImage(part.inlineData.data, filename);
        
        return {
          success: true,
          message: 'Marketing image generated successfully!',
          filepath: filepath,
          filename: filename
        };
      }
    }
    
    throw new Error("No image data received from Gemini API");
    
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : String(error)
    };
  }
}

/**
 * Generate business logo
 */
export async function generateBusinessLogo(businessName: string, style: string = "modern") {
  try {
    const prompt = `Create a professional ${style} logo for "${businessName}". ` +
      `Clean, modern design with excellent typography. ` +
      `High-resolution vector-style logo suitable for business use. ` +
      `Professional branding quality with perfect text clarity.`;

    const response = await model.generateContent(prompt);
    
    for (const part of response.response.candidates?.[0]?.content.parts || []) {
      if (part.inlineData?.data) {
        const filename = `logo-${businessName.replace(/[^a-z0-9]/gi, '-').toLowerCase()}-${Date.now()}.png`;
        const filepath = await saveGeneratedImage(part.inlineData.data, filename);
        
        return {
          success: true,
          message: 'Business logo generated successfully!',
          filepath: filepath,
          filename: filename
        };
      }
    }
    
    throw new Error("No image data received from Gemini API");
    
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : String(error)
    };
  }
}

/**
 * Generate product mockup
 */
export async function generateProductMockup(productName: string, description: string) {
  try {
    const prompt = `Create a professional product mockup of ${productName}. ` +
      `${description}. ` +
      `Clean studio photography with professional lighting. ` +
      `High-resolution commercial quality suitable for e-commerce.`;

    const response = await model.generateContent(prompt);
    
    for (const part of response.response.candidates?.[0]?.content.parts || []) {
      if (part.inlineData?.data) {
        const filename = `product-${productName.replace(/[^a-z0-9]/gi, '-').toLowerCase()}-${Date.now()}.png`;
        const filepath = await saveGeneratedImage(part.inlineData.data, filename);
        
        return {
          success: true,
          message: 'Product mockup generated successfully!',
          filepath: filepath,
          filename: filename
        };
      }
    }
    
    throw new Error("No image data received from Gemini API");
    
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : String(error)
    };
  }
}
