import { Request, Response } from 'express';
import { 
  testAPIEndpoints, 
  testFrontend, 
  testMCPImageGeneration, 
  testClaudeSkills, 
  runTestSuite 
} from '../playwright-mcp';

/**
 * Test API endpoints
 */
export const testAPI = async (req: Request, res: Response): Promise<void> => {
  try {
    const { baseUrl } = req.body;
    const result = await testAPIEndpoints(baseUrl);
    
    res.json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'API testing failed',
      details: error instanceof Error ? error.message : 'Unknown error'
    });
  }
};

/**
 * Test frontend application
 */
export const testFrontendApp = async (req: Request, res: Response): Promise<void> => {
  try {
    const { baseUrl } = req.body;
    const result = await testFrontend(baseUrl);
    
    res.json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Frontend testing failed',
      details: error instanceof Error ? error.message : 'Unknown error'
    });
  }
};

/**
 * Test MCP Image Generation
 */
export const testMCP = async (req: Request, res: Response): Promise<void> => {
  try {
    const { baseUrl } = req.body;
    const result = await testMCPImageGeneration(baseUrl);
    
    res.json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'MCP testing failed',
      details: error instanceof Error ? error.message : 'Unknown error'
    });
  }
};

/**
 * Test Claude Skills
 */
export const testSkills = async (req: Request, res: Response): Promise<void> => {
  try {
    const { baseUrl } = req.body;
    const result = await testClaudeSkills(baseUrl);
    
    res.json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Skills testing failed',
      details: error instanceof Error ? error.message : 'Unknown error'
    });
  }
};

/**
 * Run comprehensive test suite
 */
export const runTests = async (req: Request, res: Response): Promise<void> => {
  try {
    const result = await runTestSuite();
    
    res.json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Test suite failed',
      details: error instanceof Error ? error.message : 'Unknown error'
    });
  }
};

/**
 * Get testing status and capabilities
 */
export const getTestStatus = (req: Request, res: Response): void => {
  res.json({
    status: 'Playwright MCP Testing Ready',
    capabilities: {
      apiTesting: {
        name: 'API Endpoint Testing',
        description: 'Test all API endpoints for functionality and response',
        endpoint: '/api/tests/api'
      },
      frontendTesting: {
        name: 'Frontend Application Testing',
        description: 'Test React frontend with automated browser interactions',
        endpoint: '/api/tests/frontend'
      },
      mcpTesting: {
        name: 'MCP Image Generation Testing',
        description: 'Test MCP image generation functionality',
        endpoint: '/api/tests/mcp'
      },
      skillsTesting: {
        name: 'Claude Skills Testing',
        description: 'Test all Claude Skills functionality',
        endpoint: '/api/tests/skills'
      },
      fullSuite: {
        name: 'Comprehensive Test Suite',
        description: 'Run all tests in sequence with detailed reporting',
        endpoint: '/api/tests/suite'
      }
    },
    features: [
      'Automated browser testing with Playwright',
      'API endpoint validation',
      'Frontend UI testing',
      'Screenshot capture',
      'Video recording',
      'Error reporting and logging',
      'Performance metrics',
      'Cross-browser testing (Chromium, Firefox, WebKit)'
    ],
    endpoints: {
      api: '/api/tests/api',
      frontend: '/api/tests/frontend',
      mcp: '/api/tests/mcp',
      skills: '/api/tests/skills',
      suite: '/api/tests/suite',
      status: '/api/tests/status'
    }
  });
};

