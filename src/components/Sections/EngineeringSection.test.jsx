import { fireEvent, render, screen } from '@testing-library/react';
import EngineeringSection from './EngineeringSection';
import SkillsSection from './SkillsSection';

test('changing architecture resets the step and shows evidence for the selected system', () => {
  render(<EngineeringSection />);
  fireEvent.click(screen.getByRole('button', { name: /bullmq/i }));
  expect(
    screen.getByText(/background workers process eligibility/i),
  ).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'CapstoneX' }));
  expect(screen.getByRole('button', { name: /next.js/i })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  expect(
    screen.getByRole('link', { name: /engineering decisions/i }),
  ).toHaveAttribute('href', '/projects/capstonex#decisions');
});

test('technology selection links to the project that uses the model', () => {
  render(<SkillsSection />);
  fireEvent.click(screen.getByRole('button', { name: /AI \/ ML/i }));
  fireEvent.click(screen.getByRole('button', { name: 'XGBoost' }));
  expect(
    screen.getByRole('link', { name: /carbon footprint ai/i }),
  ).toHaveAttribute('href', '/projects/carbon-footprint-ai');
});
