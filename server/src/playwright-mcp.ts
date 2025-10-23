import { chromium, firefox, webkit, Browser, Page, BrowserContext } from 'playwright';
import * as fs from 'node:fs';
import * as path from 'node:path';

/**
 * Playwright MCP Integration
 * Provides automated testing capabilities for the application
 */

export interface TestOptions {
  browser?: 'chromium' | 'firefox' | 'webkit';
  headless?: boolean;
  viewport?: { width: number; height: number };
  timeout?: number;
  screenshot?: boolean;
  video?: boolean;
}

export interface TestResult {
  success: boolean;
  message: string;
  screenshots?: string[];
  videos?: string[];
  errors?: string[];
  duration?: number;
  testData?: any;
}

/**
 * Initialize Playwright browser
 */
export async function initializeBrowser(options: TestOptions = {}): Promise<{ browser: Browser; context: BrowserContext; page: Page }> {
  const browserType = options.browser || 'chromium';
  const headless = options.headless !== false;
  const viewport = options.viewport || { width: 1280, height: 720 };
  
  let browser: Browser;
  
  switch (browserType) {
    case 'firefox':
      browser = await firefox.launch({ headless });
      break;
    case 'webkit':
      browser = await webkit.launch({ headless });
      break;
    default:
      browser = await chromium.launch({ headless });
  }
  
  const context = await browser.newContext({
    viewport,
    recordVideo: options.video ? { dir: path.join(process.cwd(), 'test-videos') } : undefined
  });
  
  const page = await context.newPage();
  
  return { browser, context, page };
}

/**
 * Test API endpoints
 */
export async function testAPIEndpoints(baseUrl: string = 'http://localhost:5000'): Promise<TestResult> {
  const startTime = Date.now();
  const errors: string[] = [];
  const screenshots: string[] = [];
  
  try {
    const { browser, context, page } = await initializeBrowser({ headless: true });
    
    // Test basic API endpoint
    try {
      const response = await page.goto(`${baseUrl}/api/example`);
      if (!response?.ok()) {
        errors.push(`API example endpoint failed: ${response?.status()}`);
      }
    } catch (error) {
      errors.push(`Failed to reach API example endpoint: ${error}`);
    }
    
    // Test MCP status endpoint
    try {
      const response = await page.goto(`${baseUrl}/api/mcp-status`);
      if (!response?.ok()) {
        errors.push(`MCP status endpoint failed: ${response?.status()}`);
      }
    } catch (error) {
      errors.push(`Failed to reach MCP status endpoint: ${error}`);
    }
    
    // Test Skills status endpoint
    try {
      const response = await page.goto(`${baseUrl}/api/skills/status`);
      if (!response?.ok()) {
        errors.push(`Skills status endpoint failed: ${response?.status()}`);
      }
    } catch (error) {
      errors.push(`Failed to reach Skills status endpoint: ${error}`);
    }
    
    await browser.close();
    
    const duration = Date.now() - startTime;
    
    return {
      success: errors.length === 0,
      message: errors.length === 0 ? 'All API endpoints are working correctly' : `Found ${errors.length} API issues`,
      errors: errors.length > 0 ? errors : undefined,
      duration
    };
    
  } catch (error) {
    return {
      success: false,
      message: 'API testing failed',
      errors: [error instanceof Error ? error.message : String(error)],
      duration: Date.now() - startTime
    };
  }
}

/**
 * Test frontend application
 */
export async function testFrontend(baseUrl: string = 'http://localhost:3000'): Promise<TestResult> {
  const startTime = Date.now();
  const errors: string[] = [];
  const screenshots: string[] = [];
  
  try {
    const { browser, context, page } = await initializeBrowser({ 
      headless: false,
      screenshot: true 
    });
    
    // Navigate to frontend
    await page.goto(baseUrl);
    await page.waitForLoadState('networkidle');
    
    // Take initial screenshot
    const screenshotPath = path.join(process.cwd(), 'test-screenshots', `frontend-${Date.now()}.png`);
    await fs.promises.mkdir(path.dirname(screenshotPath), { recursive: true });
    await page.screenshot({ path: screenshotPath });
    screenshots.push(screenshotPath);
    
    // Test page title
    const title = await page.title();
    if (!title.includes('React Node App')) {
      errors.push(`Unexpected page title: ${title}`);
    }
    
    // Test main heading
    const heading = await page.locator('h1').first();
    if (!await heading.isVisible()) {
      errors.push('Main heading not found');
    }
    
    // Test API response section
    const apiSection = await page.locator('h2:has-text("API Response")');
    if (!await apiSection.isVisible()) {
      errors.push('API Response section not found');
    }
    
    // Test MCP Image Generator
    const imageGenerator = await page.locator('h2:has-text("MCP Image Generator")');
    if (!await imageGenerator.isVisible()) {
      errors.push('MCP Image Generator section not found');
    }
    
    // Test Claude Skills section
    const claudeSkills = await page.locator('h2:has-text("Claude Skills Integration")');
    if (!await claudeSkills.isVisible()) {
      errors.push('Claude Skills section not found');
    }
    
    // Test skills tabs
    const documentsTab = await page.locator('button:has-text("📄 Documents")');
    if (await documentsTab.isVisible()) {
      await documentsTab.click();
      await page.waitForTimeout(500);
    }
    
    const creativeTab = await page.locator('button:has-text("🎨 Creative")');
    if (await creativeTab.isVisible()) {
      await creativeTab.click();
      await page.waitForTimeout(500);
    }
    
    const developmentTab = await page.locator('button:has-text("💻 Development")');
    if (await developmentTab.isVisible()) {
      await developmentTab.click();
      await page.waitForTimeout(500);
    }
    
    // Take final screenshot
    const finalScreenshotPath = path.join(process.cwd(), 'test-screenshots', `frontend-final-${Date.now()}.png`);
    await page.screenshot({ path: finalScreenshotPath });
    screenshots.push(finalScreenshotPath);
    
    await browser.close();
    
    const duration = Date.now() - startTime;
    
    return {
      success: errors.length === 0,
      message: errors.length === 0 ? 'Frontend application is working correctly' : `Found ${errors.length} frontend issues`,
      errors: errors.length > 0 ? errors : undefined,
      screenshots,
      duration
    };
    
  } catch (error) {
    return {
      success: false,
      message: 'Frontend testing failed',
      errors: [error instanceof Error ? error.message : String(error)],
      duration: Date.now() - startTime
    };
  }
}

/**
 * Test MCP Image Generation
 */
export async function testMCPImageGeneration(baseUrl: string = 'http://localhost:5000'): Promise<TestResult> {
  const startTime = Date.now();
  const errors: string[] = [];
  
  try {
    // Test MCP status
    const statusResponse = await fetch(`${baseUrl}/api/mcp-status`);
    if (!statusResponse.ok) {
      errors.push(`MCP status check failed: ${statusResponse.status}`);
    }
    
    // Test image generation
    const imageResponse = await fetch(`${baseUrl}/api/generate-image`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        type: 'marketing',
        prompt: 'A test image for automated testing',
        options: {}
      })
    });
    
    if (!imageResponse.ok) {
      errors.push(`Image generation failed: ${imageResponse.status}`);
    } else {
      const result = await imageResponse.json();
      if (!result.success) {
        errors.push(`Image generation returned error: ${result.error}`);
      }
    }
    
    const duration = Date.now() - startTime;
    
    return {
      success: errors.length === 0,
      message: errors.length === 0 ? 'MCP Image Generation is working correctly' : `Found ${errors.length} MCP issues`,
      errors: errors.length > 0 ? errors : undefined,
      duration
    };
    
  } catch (error) {
    return {
      success: false,
      message: 'MCP Image Generation testing failed',
      errors: [error instanceof Error ? error.message : String(error)],
      duration: Date.now() - startTime
    };
  }
}

/**
 * Test Claude Skills
 */
export async function testClaudeSkills(baseUrl: string = 'http://localhost:5000'): Promise<TestResult> {
  const startTime = Date.now();
  const errors: string[] = [];
  
  try {
    // Test skills status
    const statusResponse = await fetch(`${baseUrl}/api/skills/status`);
    if (!statusResponse.ok) {
      errors.push(`Skills status check failed: ${statusResponse.status}`);
    }
    
    // Test document creation
    const documentResponse = await fetch(`${baseUrl}/api/skills/documents`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        type: 'docx',
        content: 'Test document for automated testing',
        options: {
          title: 'Test Document',
          author: 'Automated Test'
        }
      })
    });
    
    if (!documentResponse.ok) {
      errors.push(`Document creation failed: ${documentResponse.status}`);
    } else {
      const result = await documentResponse.json();
      if (!result.success) {
        errors.push(`Document creation returned error: ${result.error}`);
      }
    }
    
    // Test creative skills
    const creativeResponse = await fetch(`${baseUrl}/api/skills/creative`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        type: 'algorithmic',
        options: {
          width: 400,
          height: 300,
          backgroundColor: '#1a1a1a'
        }
      })
    });
    
    if (!creativeResponse.ok) {
      errors.push(`Creative skills failed: ${creativeResponse.status}`);
    } else {
      const result = await creativeResponse.json();
      if (!result.success) {
        errors.push(`Creative skills returned error: ${result.error}`);
      }
    }
    
    // Test development skills
    const developmentResponse = await fetch(`${baseUrl}/api/skills/development`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        componentName: 'TestComponent',
        componentType: 'Test',
        options: {
          framework: 'react',
          style: 'modern',
          includeTests: true
        }
      })
    });
    
    if (!developmentResponse.ok) {
      errors.push(`Development skills failed: ${developmentResponse.status}`);
    } else {
      const result = await developmentResponse.json();
      if (!result.success) {
        errors.push(`Development skills returned error: ${result.error}`);
      }
    }
    
    const duration = Date.now() - startTime;
    
    return {
      success: errors.length === 0,
      message: errors.length === 0 ? 'Claude Skills are working correctly' : `Found ${errors.length} skills issues`,
      errors: errors.length > 0 ? errors : undefined,
      duration
    };
    
  } catch (error) {
    return {
      success: false,
      message: 'Claude Skills testing failed',
      errors: [error instanceof Error ? error.message : String(error)],
      duration: Date.now() - startTime
    };
  }
}

/**
 * Run comprehensive test suite
 */
export async function runTestSuite(): Promise<TestResult> {
  const startTime = Date.now();
  const results: TestResult[] = [];
  
  console.log('🧪 Starting comprehensive test suite...');
  
  // Test API endpoints
  console.log('📡 Testing API endpoints...');
  const apiResult = await testAPIEndpoints();
  results.push(apiResult);
  
  // Test MCP Image Generation
  console.log('🎨 Testing MCP Image Generation...');
  const mcpResult = await testMCPImageGeneration();
  results.push(mcpResult);
  
  // Test Claude Skills
  console.log('🎯 Testing Claude Skills...');
  const skillsResult = await testClaudeSkills();
  results.push(skillsResult);
  
  // Test Frontend (only if server is running)
  console.log('🌐 Testing Frontend...');
  try {
    const frontendResult = await testFrontend();
    results.push(frontendResult);
  } catch (error) {
    results.push({
      success: false,
      message: 'Frontend testing skipped (server not running)',
      errors: [error instanceof Error ? error.message : String(error)]
    });
  }
  
  const totalDuration = Date.now() - startTime;
  const successCount = results.filter(r => r.success).length;
  const totalTests = results.length;
  
  return {
    success: successCount === totalTests,
    message: `Test suite completed: ${successCount}/${totalTests} tests passed`,
    testData: {
      results,
      summary: {
        total: totalTests,
        passed: successCount,
        failed: totalTests - successCount,
        duration: totalDuration
      }
    },
    duration: totalDuration
  };
}

