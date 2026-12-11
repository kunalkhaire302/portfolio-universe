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
            <li key={layer}>
              <button aria-pressed={step === i} onClick={() => setStep(i)}>
                <small>0{i + 1}</small>
                {layer}
              </button>
            </li>
          ))}
        </ol>
        <div className="flow-note" aria-live="polite">
          <strong>{project.flow[step]}</strong>
          <p>{project.flowDetails[step]}</p>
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
