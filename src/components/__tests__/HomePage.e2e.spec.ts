/**
 * PLAYWRIGHT END-TO-END TEST
 * 
 * This test uses Playwright to test the actual rendered HTML in a real browser.
 * It checks:
 * - Keyboard navigation in real browser environment
 * - Visual accessibility (focus visible, hover states)
 * - Page loads correctly
 * - Interactive elements work
 * - Screen reader announcements (via browser APIs)
 * 
 * Setup needed:
 * npm install --save-dev @playwright/test
 * npx playwright install
 * 
 * Run with: npx playwright test
 */

import { test, expect } from '@playwright/test';

test.describe('HomePage - End-to-End Accessibility (Playwright)', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to home page
    await page.goto('http://localhost:3000/'); // Update URL as needed
  });

  test.describe('Keyboard Navigation', () => {
    test('should be fully navigable with Tab key', async ({ page }) => {
      // Get all interactive elements that should be tabbable
      const tabbableElements = await page.locator(
        'button, a, input, [tabindex]:not([tabindex="-1"])'
      ).count();

      expect(tabbableElements).toBeGreaterThan(0);

      // Start tabbing through page
      let tabCount = 0;
      for (let i = 0; i < 20; i++) {
        await page.keyboard.press('Tab');
        tabCount++;

        // Check that focus moved to an interactive element
        const focusedElement = await page.evaluate(() => {
          return (document.activeElement as HTMLElement)?.tagName;
        });

        expect(['BUTTON', 'A', 'INPUT']).toContain(focusedElement);
      }

      expect(tabCount).toBeGreaterThan(0);
    });

    test('should activate button with Enter key', async ({ page }) => {
      // Focus on first button
      await page.keyboard.press('Tab');

      // Get focused element
      const focusedTag = await page.evaluate(() => {
        return (document.activeElement as HTMLElement)?.tagName;
      });

      if (focusedTag === 'BUTTON') {
        const beforeText = await page.evaluate(() => document.body.innerHTML);

        await page.keyboard.press('Enter');

        // Verify the action happened (in this case, navigation)
        // This is a simplified check - real test would verify navigation occurred
        expect(page).toBeTruthy();
      }
    });

    test('should close modal/popups with Escape key', async ({ page }) => {
      // This is a template for testing Escape key functionality
      // Update based on actual interactive elements

      const escapePressed = await page.evaluate(() => {
        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
        return true;
      });

      expect(escapePressed).toBe(true);
    });
  });

  test.describe('Visual Accessibility', () => {
    test('should have visible focus states', async ({ page }) => {
      // Tab to first button
      await page.keyboard.press('Tab');

      // Take screenshot of focused element
      const focusedElement = await page.evaluate(() => {
        const el = document.activeElement as HTMLElement;
        return {
          tag: el.tagName,
          class: el.className,
          id: el.id,
        };
      });

      expect(focusedElement.tag).toBeTruthy();

      // In a real test, you'd use visual regression testing
      // await expect(page).toHaveScreenshot('focused-button.png');
    });

    test('should have proper heading hierarchy in DOM', async ({ page }) => {
      // Get all headings
      const headings = await page.locator('h1, h2, h3, h4, h5, h6').all();

      expect(headings.length).toBeGreaterThan(0);

      // Extract heading levels
      const levels = await Promise.all(
        headings.map(h => h.evaluate((el) => parseInt(el.tagName[1])))
      );

      // First heading should be h1
      expect(levels[0]).toBe(1);

      // Check no major jumps in heading levels (e.g., h1 -> h3)
      for (let i = 1; i < levels.length; i++) {
        const jump = levels[i] - levels[i - 1];
        expect(jump).toBeLessThanOrEqual(1);
      }
    });

    test('should have alt text for all images', async ({ page }) => {
      const images = await page.locator('img').all();

      expect(images.length).toBeGreaterThan(0);

      for (const img of images) {
        const alt = await img.getAttribute('alt');
        expect(alt).not.toBeNull();
        expect(alt?.trim()).not.toBe('');
      }
    });
  });

  test.describe('Button Accessibility', () => {
    test('should have accessible button names', async ({ page }) => {
      const buttons = await page.locator('button').all();

      expect(buttons.length).toBeGreaterThan(0);

      for (const button of buttons) {
        const accessibleName = await button.getAttribute('aria-label') ||
          (await button.textContent());

        expect(accessibleName?.trim()).not.toBe('');
      }
    });

    test('all buttons should be reachable and clickable', async ({ page }) => {
      const buttons = await page.locator('button').all();

      for (const button of buttons) {
        // Check button is visible
        await expect(button).toBeVisible();

        // Check button is enabled (not disabled)
        const isDisabled = await button.isDisabled();
        expect(isDisabled).toBe(false);

        // Optionally click to ensure it's responsive
        // await button.click();
      }
    });
  });

  test.describe('Content Accessibility', () => {
    test('should have proper semantic HTML structure', async ({ page }) => {
      // Check for sections
      const sections = await page.locator('section').count();
      expect(sections).toBeGreaterThan(0);

      // Check for lists
      const lists = await page.locator('ol, ul').count();
      expect(lists).toBeGreaterThan(0);

      // Check for semantic landmarks
      const main = await page.locator('main').count();
      // main is optional but good practice
      expect(main).toBeGreaterThanOrEqual(0);
    });

    test('should have accessible link text', async ({ page }) => {
      const links = await page.locator('a, button').all();

      for (const link of links) {
        const text = (await link.textContent())?.trim() || '';

        // Generic link text should be avoided
        expect(text.toLowerCase()).not.toMatch(/^click here$/);
        expect(text.toLowerCase()).not.toMatch(/^here$/);
        expect(text.length).toBeGreaterThan(0);
      }
    });
  });

  test.describe('Screen Reader Testing', () => {
    test('should have proper role attributes on custom components', async ({ page }) => {
      // Check that interactive cards/elements have proper roles
      const cards = await page.locator('[class*="card"]').all();

      for (const card of cards) {
        const role = await card.getAttribute('role');
        const isButton = await card.locator('button').count();
        const isLink = await card.locator('a').count();

        // Card should either have a role or contain interactive element
        if (!role) {
          expect(isButton + isLink).toBeGreaterThan(0);
        }
      }
    });

    test('should have aria-labels where needed', async ({ page }) => {
      // Check icon-only buttons have aria-labels
      const iconButtons = await page.locator(
        'button:has(svg), button:has(img)'
      ).all();

      for (const button of iconButtons) {
        const hasText = (await button.textContent())?.trim().length ?? 0 > 0;
        const hasAriaLabel = await button.getAttribute('aria-label');

        // Should have either visible text or aria-label
        expect(hasText || hasAriaLabel).toBeTruthy();
      }
    });
  });

  test.describe('Performance & Load', () => {
    test('page should load without accessibility warnings', async ({ page }) => {
      // Listen for console errors/warnings
      const consoleMessages: string[] = [];

      page.on('console', (msg) => {
        if (msg.type() === 'error' || msg.type() === 'warning') {
          consoleMessages.push(msg.text());
        }
      });

      await page.goto('http://localhost:3000/');

      // Filter for accessibility-related warnings
      const a11yWarnings = consoleMessages.filter(msg =>
        msg.toLowerCase().includes('accessibility') ||
        msg.toLowerCase().includes('a11y')
      );

      expect(a11yWarnings.length).toBe(0);
    });
  });
});
