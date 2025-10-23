import { test, expect } from '@playwright/test';

/**
 * Simple Test Suite
 * Basic functionality tests for the React-Node application
 */

test.describe('Basic Application Tests', () => {
  test('should load the main page', async ({ page }) => {
    await page.goto('/');
    
    // Check page title
    await expect(page).toHaveTitle(/React Node App/);
    
    // Check main heading
    await expect(page.locator('h1')).toContainText('React Node App with MCP & Claude Skills Integration');
  });

  test('should display all main sections', async ({ page }) => {
    await page.goto('/');
    
    // Check for main sections
    await expect(page.locator('h2:has-text("API Response")')).toBeVisible();
    await expect(page.locator('h2:has-text("MCP Image Generator")')).toBeVisible();
    await expect(page.locator('h2:has-text("Claude Skills Integration")')).toBeVisible();
  });

  test('should have working skill tabs', async ({ page }) => {
    await page.goto('/');
    
    // Test Documents tab
    await page.click('button:has-text("📄 Documents")');
    await expect(page.locator('h3:has-text("Document Creation Skills")')).toBeVisible();
    
    // Test Creative tab
    await page.click('button:has-text("🎨 Creative")');
    await expect(page.locator('h3:has-text("Creative & Design Skills")')).toBeVisible();
    
    // Test Development tab
    await page.click('button:has-text("💻 Development")');
    await expect(page.locator('h3:has-text("Development & Code Tools")')).toBeVisible();
  });

  test('should have form elements', async ({ page }) => {
    await page.goto('/');
    
    // Check for form elements
    await expect(page.locator('select')).toBeVisible();
    await expect(page.locator('textarea')).toBeVisible();
    await expect(page.locator('button')).toBeVisible();
  });
});

