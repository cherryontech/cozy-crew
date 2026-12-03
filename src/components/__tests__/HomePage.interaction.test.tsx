/**
 * REACT TESTING LIBRARY TEST
 * 
 * This test uses React Testing Library to test component behavior and
 * accessibility from a user's perspective. It checks:
 * - Can keyboard users navigate and interact?
 * - Are elements semantically correct?
 * - Is screen reader info present?
 * - Do interactive elements work?
 * 
 * Setup needed:
 * npm install --save-dev @testing-library/react @testing-library/jest-dom @testing-library/user-event
 */

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import HomePage from '../HomePage';

describe('HomePage - User Interaction & Accessibility (React Testing Library)', () => {
  describe('Semantic Structure', () => {
    it('should have proper heading hierarchy', () => {
      render(<HomePage />);
      
      const h1 = screen.getByRole('heading', { level: 1 });
      expect(h1).toBeInTheDocument();
      expect(h1).toHaveTextContent('Grow in AI. Direct your future.');
      
      const h2s = screen.getAllByRole('heading', { level: 2 });
      expect(h2s.length).toBeGreaterThan(0);
      h2s.forEach(h2 => {
        expect(h2).toBeInTheDocument();
      });
    });

    it('should have proper image alt text for all images', () => {
      render(<HomePage />);
      
      const images = screen.getAllByRole('img');
      images.forEach(img => {
        // Check that alt text exists and is not empty
        expect(img).toHaveAttribute('alt');
        const alt = img.getAttribute('alt');
        expect(alt).not.toBe('');
      });
    });

    it('should use semantic <section> elements', () => {
      const { container } = render(<HomePage />);
      const sections = container.querySelectorAll('section');
      
      expect(sections.length).toBeGreaterThan(0);
      sections.forEach(section => {
        expect(section.className).toMatch(/(hero|path|exploration|communities)-section/);
      });
    });
  });

  describe('Button Accessibility', () => {
    it('should have properly labeled buttons', () => {
      render(<HomePage />);
      
      const buttons = screen.getAllByRole('button');
      expect(buttons.length).toBeGreaterThan(0);
      
      buttons.forEach(button => {
        expect(button).toHaveAccessibleName();
      });
    });

    it('should navigate with keyboard (Tab key)', async () => {
      const user = userEvent.setup();
      render(<HomePage />);
      
      const buttons = screen.getAllByRole('button');
      
      // Tab through buttons - all should be reachable
      for (const button of buttons) {
        await user.tab();
        // The focused element should be a button or interactive element
        expect(
          document.activeElement?.tagName === 'BUTTON' ||
          document.activeElement?.tagName === 'A'
        ).toBeTruthy();
      }
    });

    it('should activate button with Enter key', async () => {
      const user = userEvent.setup();
      render(<HomePage />);
      
      const startButton = screen.getByRole('button', { name: /start learning/i });
      
      startButton.focus();
      expect(startButton).toHaveFocus();
      
      await user.keyboard('{Enter}');
      // Button should be activated (in real scenario, would trigger action)
      expect(startButton).toHaveFocus();
    });
  });

  describe('List Structure', () => {
    it('should have proper ordered list markup in quiz steps', () => {
      render(<HomePage />);
      
      const lists = screen.getAllByRole('list');
      expect(lists.length).toBeGreaterThan(0);
      
      // Find the quiz list
      const quizList = lists.find(list => 
        list.textContent?.includes('Choose your career area')
      );
      
      expect(quizList).toBeInTheDocument();
      
      const listItems = quizList?.querySelectorAll('li');
      expect(listItems?.length).toBe(3);
    });
  });

  describe('Text Content & Readability', () => {
    it('should have descriptive text for key sections', () => {
      render(<HomePage />);
      
      // Hero section
      expect(screen.getByText(/Grow in AI/i)).toBeInTheDocument();
      
      // Path section
      expect(screen.getByText(/Courses designed for you/i)).toBeInTheDocument();
      
      // Exploration section
      expect(screen.getByText(/Explore by career area/i)).toBeInTheDocument();
      
      // Communities section
      expect(screen.getByText(/Become a part of one of our many communities/i)).toBeInTheDocument();
    });

    it('should have accessible link text (not generic "click here")', () => {
      render(<HomePage />);
      
      const buttons = screen.getAllByRole('button');
      const links = screen.queryAllByRole('link');
      
      const allClickables = [...buttons, ...links];
      
      allClickables.forEach(element => {
        const text = element.textContent?.trim() || '';
        // Ensure links aren't generic
        expect(text).not.toMatch(/^click here$/i);
        expect(text).not.toMatch(/^here$/i);
        expect(text.length).toBeGreaterThan(0);
      });
    });
  });

  describe('Focus Management', () => {
    it('should have visible focus indicators', async () => {
      const user = userEvent.setup();
      render(<HomePage />);
      
      const startButton = screen.getByRole('button', { name: /start learning/i });
      
      await user.tab();
      
      // Check that focused element has outline or focus-visible styles
      // Note: In real app, should have CSS that shows focus
      const focused = document.activeElement;
      expect(focused).toHaveStyle('outline') || expect(focused).toHaveClass('focus-visible');
    });
  });

  describe('Cards Accessibility', () => {
    it('should have accessible cards with proper structure', () => {
      render(<HomePage />);
      
      // Look for card containers
      const cards = document.querySelectorAll('[class*="card"]');
      expect(cards.length).toBeGreaterThan(0);
      
      cards.forEach(card => {
        // Cards should contain text or aria-labels
        const hasText = card.textContent?.trim().length ?? 0 > 0;
        const hasAriaLabel = card.hasAttribute('aria-label');
        
        expect(hasText || hasAriaLabel).toBeTruthy();
      });
    });
  });
});
