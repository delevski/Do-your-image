import { Request, Response } from 'express';
import { 
  createWordDocument, 
  createPDFDocument, 
  createPowerPointPresentation, 
  createExcelSpreadsheet 
} from '../skills/document-skills';
import { 
  generateAlgorithmicArt, 
  createCanvasDesign, 
  applyBrandGuidelines 
} from '../skills/creative-skills';
import { 
  generateUIComponent, 
  generateChangelog, 
  createTDDStructure 
} from '../skills/development-skills';

/**
 * Document Skills Controller
 */

export const createDocument = async (req: Request, res: Response): Promise<void> => {
  const { type, content, options } = req.body;
  
  try {
    let result;
    
    switch (type) {
      case 'docx':
        result = await createWordDocument(content, options);
        break;
      case 'pdf':
        result = await createPDFDocument(content, options);
        break;
      case 'pptx':
        result = await createPowerPointPresentation(content.split('\n'), options);
        break;
      case 'xlsx':
        result = await createExcelSpreadsheet(JSON.parse(content), options);
        break;
      default:
        result = await createWordDocument(content, options);
    }
    
    if (result.success) {
      res.json({
        success: true,
        message: result.message,
        filepath: result.filepath,
        filename: result.filename,
        format: result.format,
        type: type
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

/**
 * Creative Skills Controller
 */

export const createArtwork = async (req: Request, res: Response): Promise<void> => {
  const { type, options } = req.body;
  
  try {
    let result;
    
    switch (type) {
      case 'algorithmic':
        result = await generateAlgorithmicArt(options);
        break;
      case 'canvas':
        result = await createCanvasDesign(options.designType || 'Modern Design', options);
        break;
      case 'brand':
        result = await applyBrandGuidelines(
          options.content || 'Sample content', 
          options.brandName || 'My Brand', 
          options.brandColors || ['#007bff', '#28a745']
        );
        break;
      default:
        result = await generateAlgorithmicArt(options);
    }
    
    if (result.success) {
      res.json({
        success: true,
        message: result.message,
        filepath: result.filepath,
        filename: result.filename,
        format: result.format,
        type: type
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

/**
 * Development Skills Controller
 */

export const createCodeComponent = async (req: Request, res: Response): Promise<void> => {
  const { componentName, componentType, options } = req.body;
  
  try {
    const result = await generateUIComponent(componentName, componentType, options);
    
    if (result.success) {
      res.json({
        success: true,
        message: result.message,
        files: result.files,
        componentName: result.componentName,
        framework: result.framework,
        style: result.style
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

export const createChangelog = async (req: Request, res: Response): Promise<void> => {
  const { commits, version } = req.body;
  
  try {
    const result = await generateChangelog(commits, version);
    
    if (result.success) {
      res.json({
        success: true,
        message: result.message,
        filepath: result.filepath,
        filename: result.filename,
        version: result.version,
        commitCount: result.commitCount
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

export const createTDDProject = async (req: Request, res: Response): Promise<void> => {
  const { projectName, options } = req.body;
  
  try {
    const result = await createTDDStructure(projectName, options);
    
    if (result.success) {
      res.json({
        success: true,
        message: result.message,
        projectPath: result.projectPath,
        files: result.files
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

/**
 * Skills Status Controller
 */

export const getSkillsStatus = (req: Request, res: Response): void => {
  res.json({
    status: 'Claude Skills Integration Ready',
    categories: {
      documents: {
        name: 'Document Skills',
        description: 'Create and manipulate various document formats',
        skills: ['Word (DOCX)', 'PDF', 'PowerPoint (PPTX)', 'Excel (XLSX)'],
        endpoint: '/api/skills/documents'
      },
      creative: {
        name: 'Creative & Design Skills',
        description: 'Generate artwork, designs, and apply branding',
        skills: ['Algorithmic Art', 'Canvas Design', 'Brand Guidelines'],
        endpoint: '/api/skills/creative'
      },
      development: {
        name: 'Development & Code Tools',
        description: 'Generate code components and development structures',
        skills: ['UI Components', 'Changelog Generator', 'TDD Structure'],
        endpoint: '/api/skills/development'
      }
    },
    endpoints: {
      documents: '/api/skills/documents',
      creative: '/api/skills/creative',
      development: '/api/skills/development',
      changelog: '/api/skills/changelog',
      tdd: '/api/skills/tdd',
      status: '/api/skills/status'
    }
  });
};
