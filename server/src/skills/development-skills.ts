import * as fs from 'node:fs';
import * as path from 'node:path';

/**
 * Development & Code Tools Skills
 * Based on Claude Skills collection
 */

export interface CodeOptions {
  language?: string;
  framework?: string;
  style?: 'clean' | 'minimal' | 'modern' | 'enterprise';
  includeTests?: boolean;
  includeDocumentation?: boolean;
}

/**
 * Generate clean HTML/CSS/React UI components
 */
export async function generateUIComponent(componentName: string, componentType: string, options: CodeOptions = {}) {
  try {
    const outputDir = path.join(process.cwd(), "generated-code");
    
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }
    
    const style = options.style || 'modern';
    const framework = options.framework || 'react';
    
    let componentCode = '';
    let cssCode = '';
    let testCode = '';
    
    if (framework === 'react') {
      componentCode = generateReactComponent(componentName, componentType, style);
      cssCode = generateCSS(componentName, style);
      if (options.includeTests) {
        testCode = generateReactTests(componentName);
      }
    } else if (framework === 'html') {
      componentCode = generateHTMLComponent(componentName, componentType, style);
      cssCode = generateCSS(componentName, style);
    }
    
    // Save component files
    const componentFile = path.join(outputDir, `${componentName}.${framework === 'react' ? 'tsx' : 'html'}`);
    await fs.promises.writeFile(componentFile, componentCode, 'utf8');
    
    const cssFile = path.join(outputDir, `${componentName}.css`);
    await fs.promises.writeFile(cssFile, cssCode, 'utf8');
    
    let testFile = '';
    if (options.includeTests && testCode) {
      testFile = path.join(outputDir, `${componentName}.test.${framework === 'react' ? 'tsx' : 'js'}`);
      await fs.promises.writeFile(testFile, testCode, 'utf8');
    }
    
    return {
      success: true,
      message: 'UI component generated successfully!',
      files: {
        component: componentFile,
        css: cssFile,
        test: testFile || null
      },
      componentName: componentName,
      framework: framework,
      style: style
    };
    
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : String(error)
    };
  }
}

function generateReactComponent(name: string, type: string, style: string): string {
  const componentName = name.charAt(0).toUpperCase() + name.slice(1);
  
  return `import React from 'react';
import './${name}.css';

interface ${componentName}Props {
  className?: string;
  children?: React.ReactNode;
  onClick?: () => void;
}

const ${componentName}: React.FC<${componentName}Props> = ({ 
  className = '', 
  children, 
  onClick 
}) => {
  return (
    <div 
      className={\`${name.toLowerCase()}-container \${className}\`}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

export default ${componentName};`;
}

function generateHTMLComponent(name: string, type: string, style: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${name}</title>
    <link rel="stylesheet" href="./${name}.css">
</head>
<body>
    <div class="${name.toLowerCase()}-container">
        <h1>${name}</h1>
        <p>This is a ${type} component with ${style} styling.</p>
    </div>
</body>
</html>`;
}

function generateCSS(name: string, style: string): string {
  const baseName = name.toLowerCase();
  
  const styles = {
    modern: `
.${baseName}-container {
  padding: 20px;
  border-radius: 8px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
}

.${baseName}-container:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
}`,
    minimal: `
.${baseName}-container {
  padding: 20px;
  border: 1px solid #e0e0e0;
  background: white;
  color: #333;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
}

.${baseName}-container:hover {
  border-color: #007bff;
}`,
    clean: `
.${baseName}-container {
  padding: 24px;
  background: #f8f9fa;
  border-left: 4px solid #007bff;
  border-radius: 4px;
  color: #333;
  line-height: 1.6;
}

.${baseName}-container h1 {
  margin: 0 0 16px 0;
  color: #007bff;
  font-size: 1.5em;
}`,
    enterprise: `
.${baseName}-container {
  padding: 32px;
  background: white;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  color: #374151;
  font-family: 'Inter', -apple-system, sans-serif;
}

.${baseName}-container h1 {
  font-size: 1.25rem;
  font-weight: 600;
  margin: 0 0 16px 0;
  color: #111827;
}`
  };
  
  return styles[style as keyof typeof styles] || styles.modern;
}

function generateReactTests(name: string): string {
  const componentName = name.charAt(0).toUpperCase() + name.slice(1);
  
  return `import React from 'react';
import { render, screen } from '@testing-library/react';
import ${componentName} from './${componentName}';

describe('${componentName}', () => {
  it('renders without crashing', () => {
    render(<${componentName} />);
    expect(screen.getByRole('generic')).toBeInTheDocument();
  });

  it('renders children when provided', () => {
    render(
      <${componentName}>
        <span>Test content</span>
      </${componentName}>
    );
    expect(screen.getByText('Test content')).toBeInTheDocument();
  });

  it('applies custom className', () => {
    render(<${componentName} className="custom-class" />);
    expect(screen.getByRole('generic')).toHaveClass('custom-class');
  });
});`;
}

/**
 * Generate changelog from commit history
 */
export async function generateChangelog(commits: string[], version: string = '1.0.0') {
  try {
    const outputDir = path.join(process.cwd(), "generated-documents");
    
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }
    
    const filename = `CHANGELOG-${Date.now()}.md`;
    const filepath = path.join(outputDir, filename);
    
    const changelog = `# Changelog

All notable changes to this project will be documented in this file.

## [${version}] - ${new Date().toISOString().split('T')[0]}

### Added
- Initial release
- Core functionality implementation

### Changed
${commits.map(commit => `- ${commit}`).join('\n')}

### Fixed
- Various bug fixes and improvements

---

Generated by Claude Skills - Changelog Generator
`;
    
    await fs.promises.writeFile(filepath, changelog, 'utf8');
    
    return {
      success: true,
      message: 'Changelog generated successfully!',
      filepath: filepath,
      filename: filename,
      version: version,
      commitCount: commits.length
    };
    
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : String(error)
    };
  }
}

/**
 * Create test-driven development structure
 */
export async function createTDDStructure(projectName: string, options: CodeOptions = {}) {
  try {
    const outputDir = path.join(process.cwd(), "generated-code", projectName);
    
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }
    
    // Create test structure
    const testDir = path.join(outputDir, 'tests');
    if (!fs.existsSync(testDir)) {
      fs.mkdirSync(testDir, { recursive: true });
    }
    
    // Create package.json for test setup
    const packageJson = {
      name: projectName,
      version: "1.0.0",
      scripts: {
        test: "jest",
        "test:watch": "jest --watch",
        "test:coverage": "jest --coverage"
      },
      devDependencies: {
        jest: "^29.0.0",
        "@types/jest": "^29.0.0"
      }
    };
    
    await fs.promises.writeFile(
      path.join(outputDir, 'package.json'), 
      JSON.stringify(packageJson, null, 2)
    );
    
    // Create Jest configuration
    const jestConfig = `module.exports = {
  testEnvironment: 'node',
  collectCoverage: true,
  coverageDirectory: 'coverage',
  testMatch: ['**/tests/**/*.test.js']
};`;
    
    await fs.promises.writeFile(
      path.join(outputDir, 'jest.config.js'), 
      jestConfig
    );
    
    // Create sample test
    const sampleTest = `describe('${projectName}', () => {
  it('should pass basic test', () => {
    expect(true).toBe(true);
  });
  
  it('should have proper structure', () => {
    // Add your tests here
    expect(1 + 1).toBe(2);
  });
});`;
    
    await fs.promises.writeFile(
      path.join(testDir, 'sample.test.js'), 
      sampleTest
    );
    
    return {
      success: true,
      message: 'TDD structure created successfully!',
      projectPath: outputDir,
      files: {
        packageJson: path.join(outputDir, 'package.json'),
        jestConfig: path.join(outputDir, 'jest.config.js'),
        sampleTest: path.join(testDir, 'sample.test.js')
      }
    };
    
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : String(error)
    };
  }
}
