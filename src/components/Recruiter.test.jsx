import { render, screen } from '@testing-library/react';
import Recruiter from './Recruiter';
import data from '../data/portfolioData';

test('every flagship contribution, demo and repository is accessible in the compact profile', () => {
  render(<Recruiter />);
  for (const project of data.projects.filter((p) => p.featured)) {
    expect(screen.getByText(project.contribution)).toBeVisible();
    for (const href of [
      project.github,
      project.live,
      '/projects/' + project.slug,
    ]) {
      expect(
        document.querySelector('a[href="' + href + '"]'),
      ).toBeInTheDocument();
    }
  }
  expect(
    screen.getByRole('link', { name: /download résumé/i }),
  ).toHaveAttribute('download');
});
