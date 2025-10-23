import * as fs from 'node:fs';
import * as path from 'node:path';

/**
 * Creative & Design Skills
 * Based on Claude Skills collection
 */

export interface CreativeOptions {
  width?: number;
  height?: number;
  backgroundColor?: string;
  textColor?: string;
  fontFamily?: string;
  theme?: 'modern' | 'classic' | 'minimal' | 'colorful';
}

/**
 * Generate algorithmic art using HTML5 Canvas
 */
export async function generateAlgorithmicArt(options: CreativeOptions = {}) {
  try {
    const outputDir = path.join(process.cwd(), "generated-creative");
    
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }
    
    const filename = `algorithmic-art-${Date.now()}.html`;
    const filepath = path.join(outputDir, filename);
    
    const width = options.width || 800;
    const height = options.height || 600;
    const bgColor = options.backgroundColor || '#1a1a1a';
    const textColor = options.textColor || '#ffffff';
    
    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Algorithmic Art</title>
        <meta charset="utf-8">
        <style>
          body { margin: 0; padding: 20px; background: #000; color: ${textColor}; font-family: Arial, sans-serif; }
          canvas { border: 1px solid #333; display: block; margin: 20px auto; }
          .controls { text-align: center; margin: 20px; }
          button { padding: 10px 20px; margin: 5px; background: #333; color: white; border: none; cursor: pointer; }
          button:hover { background: #555; }
        </style>
      </head>
      <body>
        <h1 style="text-align: center;">Algorithmic Art Generator</h1>
        <div class="controls">
          <button onclick="generateArt()">Generate New Art</button>
          <button onclick="downloadCanvas()">Download Image</button>
        </div>
        <canvas id="artCanvas" width="${width}" height="${height}"></canvas>
        
        <script>
          const canvas = document.getElementById('artCanvas');
          const ctx = canvas.getContext('2d');
          
          function generateArt() {
            ctx.fillStyle = '${bgColor}';
            ctx.fillRect(0, 0, ${width}, ${height});
            
            // Generate algorithmic patterns
            for (let i = 0; i < 1000; i++) {
              const x = Math.random() * ${width};
              const y = Math.random() * ${height};
              const radius = Math.random() * 20 + 5;
              const hue = (Math.random() * 360 + Date.now() / 100) % 360;
              
              ctx.beginPath();
              ctx.arc(x, y, radius, 0, Math.PI * 2);
              ctx.fillStyle = \`hsl(\${hue}, 70%, 50%)\`;
              ctx.fill();
            }
            
            // Add some geometric patterns
            for (let i = 0; i < 50; i++) {
              const x = Math.random() * ${width};
              const y = Math.random() * ${height};
              const size = Math.random() * 30 + 10;
              
              ctx.strokeStyle = \`hsl(\${Math.random() * 360}, 60%, 60%)\`;
              ctx.lineWidth = Math.random() * 3 + 1;
              ctx.beginPath();
              ctx.rect(x, y, size, size);
              ctx.stroke();
            }
          }
          
          function downloadCanvas() {
            const link = document.createElement('a');
            link.download = 'algorithmic-art.png';
            link.href = canvas.toDataURL();
            link.click();
          }
          
          // Generate initial art
          generateArt();
        </script>
      </body>
      </html>
    `;
    
    await fs.promises.writeFile(filepath, htmlContent, 'utf8');
    
    return {
      success: true,
      message: 'Algorithmic art generated successfully!',
      filepath: filepath,
      filename: filename,
      format: 'html',
      dimensions: { width, height }
    };
    
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : String(error)
    };
  }
}

/**
 * Create canvas-based visual designs
 */
export async function createCanvasDesign(designType: string, options: CreativeOptions = {}) {
  try {
    const outputDir = path.join(process.cwd(), "generated-creative");
    
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }
    
    const filename = `canvas-design-${Date.now()}.html`;
    const filepath = path.join(outputDir, filename);
    
    const width = options.width || 800;
    const height = options.height || 600;
    const theme = options.theme || 'modern';
    
    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Canvas Design - ${designType}</title>
        <meta charset="utf-8">
        <style>
          body { margin: 0; padding: 20px; background: #f5f5f5; font-family: Arial, sans-serif; }
          canvas { border: 1px solid #ddd; display: block; margin: 20px auto; background: white; }
          .controls { text-align: center; margin: 20px; }
          button { padding: 10px 20px; margin: 5px; background: #007bff; color: white; border: none; cursor: pointer; border-radius: 4px; }
          button:hover { background: #0056b3; }
        </style>
      </head>
      <body>
        <h1 style="text-align: center;">Canvas Design: ${designType}</h1>
        <div class="controls">
          <button onclick="generateDesign()">Generate Design</button>
          <button onclick="downloadCanvas()">Download PNG</button>
        </div>
        <canvas id="designCanvas" width="${width}" height="${height}"></canvas>
        
        <script>
          const canvas = document.getElementById('designCanvas');
          const ctx = canvas.getContext('2d');
          
          function generateDesign() {
            ctx.clearRect(0, 0, ${width}, ${height});
            
            // Apply theme-based styling
            const themeColors = {
              modern: ['#007bff', '#28a745', '#ffc107', '#dc3545'],
              classic: ['#8b4513', '#2f4f4f', '#800080', '#ff6347'],
              minimal: ['#000000', '#666666', '#cccccc', '#ffffff'],
              colorful: ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57']
            };
            
            const colors = themeColors['${theme}'] || themeColors.modern;
            
            // Generate design based on type
            if ('${designType}'.toLowerCase().includes('geometric')) {
              generateGeometricDesign(colors);
            } else if ('${designType}'.toLowerCase().includes('abstract')) {
              generateAbstractDesign(colors);
            } else {
              generateModernDesign(colors);
            }
          }
          
          function generateGeometricDesign(colors) {
            for (let i = 0; i < 20; i++) {
              const x = Math.random() * ${width};
              const y = Math.random() * ${height};
              const size = Math.random() * 100 + 20;
              const color = colors[Math.floor(Math.random() * colors.length)];
              
              ctx.fillStyle = color;
              ctx.globalAlpha = 0.7;
              
              if (Math.random() > 0.5) {
                ctx.fillRect(x, y, size, size);
              } else {
                ctx.beginPath();
                ctx.arc(x + size/2, y + size/2, size/2, 0, Math.PI * 2);
                ctx.fill();
              }
            }
          }
          
          function generateAbstractDesign(colors) {
            for (let i = 0; i < 50; i++) {
              const x = Math.random() * ${width};
              const y = Math.random() * ${height};
              const radius = Math.random() * 50 + 10;
              const color = colors[Math.floor(Math.random() * colors.length)];
              
              ctx.beginPath();
              ctx.arc(x, y, radius, 0, Math.PI * 2);
              ctx.fillStyle = color;
              ctx.globalAlpha = Math.random() * 0.8 + 0.2;
              ctx.fill();
            }
          }
          
          function generateModernDesign(colors) {
            // Create gradient background
            const gradient = ctx.createLinearGradient(0, 0, ${width}, ${height});
            gradient.addColorStop(0, colors[0]);
            gradient.addColorStop(1, colors[1]);
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, ${width}, ${height});
            
            // Add modern elements
            for (let i = 0; i < 30; i++) {
              const x = Math.random() * ${width};
              const y = Math.random() * ${height};
              const size = Math.random() * 40 + 10;
              const color = colors[Math.floor(Math.random() * colors.length)];
              
              ctx.fillStyle = color;
              ctx.globalAlpha = 0.6;
              ctx.fillRect(x, y, size, size);
            }
          }
          
          function downloadCanvas() {
            const link = document.createElement('a');
            link.download = 'canvas-design.png';
            link.href = canvas.toDataURL();
            link.click();
          }
          
          // Generate initial design
          generateDesign();
        </script>
      </body>
      </html>
    `;
    
    await fs.promises.writeFile(filepath, htmlContent, 'utf8');
    
    return {
      success: true,
      message: 'Canvas design created successfully!',
      filepath: filepath,
      filename: filename,
      format: 'html',
      designType: designType,
      theme: theme
    };
    
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : String(error)
    };
  }
}

/**
 * Apply brand guidelines to content
 */
export async function applyBrandGuidelines(content: string, brandName: string, brandColors: string[] = ['#007bff', '#28a745']) {
  try {
    const outputDir = path.join(process.cwd(), "generated-creative");
    
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }
    
    const filename = `brand-guidelines-${Date.now()}.html`;
    const filepath = path.join(outputDir, filename);
    
    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>${brandName} Brand Guidelines</title>
        <meta charset="utf-8">
        <style>
          body { 
            font-family: 'Arial', sans-serif; 
            margin: 0; 
            padding: 40px; 
            background: linear-gradient(135deg, ${brandColors[0]}20, ${brandColors[1]}20);
            color: #333;
          }
          .brand-header {
            background: linear-gradient(135deg, ${brandColors[0]}, ${brandColors[1]});
            color: white;
            padding: 40px;
            margin: -40px -40px 40px -40px;
            text-align: center;
          }
          .brand-header h1 {
            margin: 0;
            font-size: 2.5em;
            font-weight: bold;
          }
          .content {
            background: white;
            padding: 40px;
            border-radius: 8px;
            box-shadow: 0 4px 20px rgba(0,0,0,0.1);
            line-height: 1.6;
          }
          .brand-colors {
            display: flex;
            gap: 20px;
            margin: 20px 0;
          }
          .color-swatch {
            width: 60px;
            height: 60px;
            border-radius: 8px;
            border: 2px solid #fff;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
          }
          .highlight {
            background: ${brandColors[0]}20;
            padding: 2px 6px;
            border-radius: 4px;
            border-left: 4px solid ${brandColors[0]};
          }
        </style>
      </head>
      <body>
        <div class="brand-header">
          <h1>${brandName}</h1>
          <p>Brand Guidelines Applied</p>
        </div>
        
        <div class="content">
          <h2>Brand Colors</h2>
          <div class="brand-colors">
            ${brandColors.map(color => `
              <div class="color-swatch" style="background-color: ${color};" title="${color}"></div>
            `).join('')}
          </div>
          
          <h2>Content</h2>
          <div>${content}</div>
        </div>
      </body>
      </html>
    `;
    
    await fs.promises.writeFile(filepath, htmlContent, 'utf8');
    
    return {
      success: true,
      message: 'Brand guidelines applied successfully!',
      filepath: filepath,
      filename: filename,
      format: 'html',
      brandName: brandName,
      brandColors: brandColors
    };
    
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : String(error)
    };
  }
}
