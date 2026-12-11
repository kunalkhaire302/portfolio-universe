import React, { useState } from 'react';
import data from '../../data/portfolioData';
import SectionContainer from '../Layout/SectionContainer';

export default function EngineeringSection() {
  const systems = data.projects.filter((p) => p.flow);
  const [project, setProject] = useState(systems[0]);
  const [step, setStep] = useState(0);
  return (
    <SectionContainer id="engineering">
      <h2 className="chapter-title">
        Inside my <em>engineering.</em>
      </h2>
      <div className="system-sheet">
        <div className="system-bar">
          <span className="small-label">System architecture</span>
          <div className="switch-group">
            {systems.map((p) => (
              <button
                key={p.slug}
                aria-pressed={project === p}
                onClick={() => {
                  setProject(p);
                  setStep(0);
                }}
              >
                {p.title}
              </button>
            ))}
          </div>
        </div>
        <p className="system-overview">{project.architecture}</p>
        <ol className="flow" key={project.slug}>
          {project.flow.map((layer, i) => (
            <li key={layer} data-flow-current={step === i}>
              {i > 0 && (
                <svg
                  aria-hidden="true"
                  className="flow-connector"
                  viewBox="0 0 36 10"
                >
                  <path d="M0 5H34m-5-4 5 4-5 4" pathLength="1" />
                  <circle cy="5" cx="4" r="2" />
                </svg>
              )}
              <button aria-pressed={step === i} onClick={() => setStep(i)}>
                <small>0{i + 1}</small>
                {layer}
              </button>
            </li>
          ))}
        </ol>
        <div className="flow-note" aria-live="polite">
          <div key={project.slug + step}>
            <strong>{project.flow[step]}</strong>
            <p>{project.flowDetails[step]}</p>
          </div>
        </div>
        <a
          className="text-link"
          href={'/projects/' + project.slug + '#decisions'}
        >
          Read the engineering decisions →
        </a>
      </div>
    </SectionContainer>
  );
}
