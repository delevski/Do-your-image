import { test, expect } from '@playwright/test';

/**
 * Simple Test Suite
 * Basic functionality tests for the Do Your Image application
 */

test.describe('Basic Application Tests', () => {
  test('should load the main page', async ({ page }) => {
    await page.goto('/');
    
    // Check page title
    await expect(page).toHaveTitle(/Do Your Image - AI Image Generator/);
    
    // Check main heading
    await expect(page.locator('h1')).toContainText('🎨 Do Your Image');
  });

  test('should display all main sections', async ({ page }) => {
    await page.goto('/');
    
    // Check for main sections
    await expect(page.locator('h2:has-text("📡 API Status")')).toBeVisible();
    await expect(page.locator('h2:has-text("🎨 MCP Image Generator")')).toBeVisible();
  });

  test('should have working form elements', async ({ page }) => {
    await page.goto('/');
    
    // Check for form elements
    await expect(page.locator('select')).toBeVisible();
    await expect(page.locator('textarea')).toBeVisible();
    
    // Check for specific buttons (avoiding strict mode violation)
    await expect(page.locator('button:has-text("✨ Generate Image")')).toBeVisible();
    await expect(page.locator('button:has-text("📊 Get MCP Status")')).toBeVisible();
  });

  test('should have MCP status indicator', async ({ page }) => {
    await page.goto('/');
    
    // Check for MCP enabled indicator
    await expect(page.locator('span:has-text("MCP Enabled")')).toBeVisible();
  });

  test('should have proper form labels', async ({ page }) => {
    await page.goto('/');
    
    // Check for form labels
    await expect(page.locator('label:has-text("Generation Type:")')).toBeVisible();
    await expect(page.locator('label:has-text("Prompt:")')).toBeVisible();
  });
});

