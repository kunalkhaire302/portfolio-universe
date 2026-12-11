import React from 'react';
import SectionContainer from '../Layout/SectionContainer';
import data from '../../data/portfolioData';

export default function AboutSection() {
  const [degree, diploma] = data.education;
  const marketplace = data.projects.find((p) => p.slug === 'automarket');
  const events = [
    ['2021', diploma.degree, diploma.institution + ' · ' + diploma.duration],
    [
      '2023',
      'First industry experience',
      'Designed responsive interfaces during an internship at NPIT Solutions.',
    ],
    [
      '2024',
      degree.degree,
      degree.institution + ', Shirpur · Expected graduation in 2027.',
    ],
    [
      '2025',
      'Building for the browser',
      'Developed responsive components for EazyByts Web Solutions.',
    ],
    [
      '2026',
      'From interfaces to systems',
      'Built marketplace workflows at ElevanceSkills and developed AI-assisted academic tools.',
    ],
    [
      'Next',
      'Software engineering',
      'Seeking an engineering team where I can take a product from an idea to working software.',
    ],
  ];
  return (
    <SectionContainer id="about">
      <div className="editorial-split">
        <div className="sticky-heading">
          <h2 className="chapter-title">
            My engineering <em>journey.</em>
          </h2>
          <p className="lede">
            From my first interfaces in Shirpur to the systems behind them.
          </p>
        </div>
        <div className="journey-rail">
          <svg
            viewBox="0 0 2 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path pathLength="1" d="M1 0V100" />
          </svg>
          <ol className="journey-list">
            {events.map(([year, title, detail]) => (
              <li key={year}>
                <span>{year}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                  {year === '2026' && (
                    <a
                      className="journey-preview"
                      href={'/projects/' + marketplace.slug}
                    >
                      <img
                        src={marketplace.heroImage.src}
                        alt=""
                        loading="lazy"
                        width="96"
                        height="60"
                      />
                      AutoMarket case study ↗
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </SectionContainer>
  );
}
