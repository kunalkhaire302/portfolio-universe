import React, { useState } from 'react';
import SectionContainer from '../Layout/SectionContainer';
import data from '../../data/portfolioData';

const normalise = (name) =>
  name
    .toLowerCase()
    .replace(/\.js|\s*\(es6\+\)/g, '')
    .trim();
const groups = data.skills;
const contextual = {
  bullmq: ['placementx'],
  'socket.io': ['placementx'],
  firebase: ['placementx'],
  vercel: ['automarket', 'capstonex'],
  render: ['carbon-footprint-ai'],
  github: ['placementx', 'capstonex', 'automarket', 'carbon-footprint-ai'],
  git: ['placementx', 'capstonex', 'automarket', 'carbon-footprint-ai'],
};
function matches(technology) {
  return data.projects.filter(
    (p) =>
      p.technologies.some((t) => normalise(t) === normalise(technology)) ||
      contextual[normalise(technology)]?.includes(p.slug),
  );
}
export default function SkillsSection() {
  const [category, setCategory] = useState('Frontend');
  const [technology, setTechnology] = useState('React');
  const related = matches(technology);
  return (
    <SectionContainer id="skills">
      <h2 className="chapter-title">
        Technical <em>DNA.</em>
      </h2>
      <div className="dna">
        <div className="dna-select">
          {Object.keys(groups).map((name) => (
            <button
              key={name}
              aria-pressed={category === name}
              onClick={() => {
                setCategory(name);
                setTechnology(groups[name][0]);
              }}
            >
              {name}
              <span aria-hidden="true">↗</span>
            </button>
          ))}
        </div>
        <svg
          className="dna-wires"
          viewBox="0 0 80 120"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {Object.keys(groups).map((name, i) => (
            <path
              key={name}
              className={name === category ? 'selected' : ''}
              pathLength="1"
              d={`M0 ${10 + i * 20} C40 ${10 + i * 20}, 34 60, 80 60`}
            />
          ))}
          <circle cx="75" cy="60" r="2" />
        </svg>
        <div className="dna-panel">
          <p className="small-label">Connected technologies</p>
          <h3>{category}</h3>
          <div className="tech-choices" key={category}>
            {groups[category].map((t) => (
              <button
                aria-pressed={technology === t}
                onClick={() => setTechnology(t)}
                key={t}
              >
                {t}
              </button>
            ))}
          </div>
          <div className="evidence" aria-live="polite">
            <div className="evidence-copy" key={technology}>
              <strong>{technology}</strong>
              {related.length ? (
                <ul>
                  {related.map((p) => (
                    <li key={p.slug}>
                      <a href={'/projects/' + p.slug}>{p.title} ↗</a>{' '}
                      <span>{p.category}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p>
                  Listed in Kunal’s technical skills.{' '}
                  <a href={data.resume} download>
                    View résumé ↗
                  </a>
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
