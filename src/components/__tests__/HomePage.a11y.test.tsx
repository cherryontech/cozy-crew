/**
 * JEST-AXE ACCESSIBILITY TEST
 * 
 * This test uses axe-core (via jest-axe) to automatically scan the component
 * for common accessibility violations. It's a broad, automated check.
 * 
 * What it does:
 * - Runs the axe accessibility engine against rendered component
 * - Checks for WCAG violations (color contrast, aria attributes, semantics, etc)
 * - Reports any violations found
 * 
 * Setup needed:
 * npm install --save-dev jest-axe @testing-library/react @testing-library/jest-dom
 */

import { render } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import HomePage from '../HomePage';

expect.extend(toHaveNoViolations);

describe('HomePage - Automated Accessibility Scanning (jest-axe)', () => {
  it('should not have any accessibility violations', async () => {
    const { container } = render(<HomePage />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('should have accessible heading structure', async () => {
    const { container } = render(<HomePage />);
    const results = await axe(container, {
      rules: {
        'heading-order': { enabled: true },
      },
    });
    expect(results).toHaveNoViolations();
  });

  it('should have sufficient color contrast', async () => {
    const { container } = render(<HomePage />);
    const results = await axe(container, {
      rules: {
        'color-contrast': { enabled: true },
      },
    });
    expect(results).toHaveNoViolations();
  });

  it('should have proper image alt text', async () => {
    const { container } = render(<HomePage />);
    const results = await axe(container, {
      rules: {
        'image-alt': { enabled: true },
      },
    });
    expect(results).toHaveNoViolations();
  });

  it('should have proper ARIA attributes', async () => {
    const { container } = render(<HomePage />);
    const results = await axe(container, {
      rules: {
        'aria-required-attr': { enabled: true },
        'aria-valid-attr': { enabled: true },
      },
    });
    expect(results).toHaveNoViolations();
  });
});
