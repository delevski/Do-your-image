import { Router } from 'express';
import { getExample, generateImage, getMCPStatus } from '../controllers';
import { 
  createDocument, 
  createArtwork, 
  createCodeComponent, 
  createChangelog, 
  createTDDProject, 
  getSkillsStatus 
} from '../controllers/skills-controller';
import { 
  testAPI, 
  testFrontendApp, 
  testMCP, 
  testSkills, 
  runTests, 
  getTestStatus 
} from '../controllers/test-controller';

const router = Router();

// Original endpoints
router.get('/example', getExample);
router.post('/generate-image', generateImage);
router.get('/mcp-status', getMCPStatus);

// Skills endpoints
router.post('/skills/documents', createDocument);
router.post('/skills/creative', createArtwork);
router.post('/skills/development', createCodeComponent);
router.post('/skills/changelog', createChangelog);
router.post('/skills/tdd', createTDDProject);
router.get('/skills/status', getSkillsStatus);

// Testing endpoints
router.post('/tests/api', testAPI);
router.post('/tests/frontend', testFrontendApp);
router.post('/tests/mcp', testMCP);
router.post('/tests/skills', testSkills);
router.post('/tests/suite', runTests);
router.get('/tests/status', getTestStatus);

export default router;