import React from 'react';
import SectionContainer from '../Layout/SectionContainer';
import data from '../../data/portfolioData';

const evidence = [
  [
    'End-to-end development',
    'automarket',
    'A vehicle search connects a responsive catalogue to inventory, seller review and a booking API.',
  ],
  [
    'Intelligent applications',
    'carbon-footprint-ai',
    'A model estimates annual emissions. A separate breakdown helps a reader decide what to change.',
  ],
  [
    'Product thinking',
    'placementx',
    'A scoped link lets an occasional recruiter submit a drive brief without a college account.',
  ],
  [
    'System-level engineering',
    'placementx',
    'Background jobs and live updates connect placement records to the students who need them.',
  ],
  [
    'Continuous improvement',
    'capstonex',
    'A readiness matrix tracks tested workflows and identifies the checks still needed before release.',
  ],
];
export default function ValueSection() {
  return (
    <SectionContainer id="value">
      <div className="editorial-split">
        <div className="sticky-heading">
          <h2 className="chapter-title">
            A product-minded <em>engineer.</em>
          </h2>
          <p className="lede">
            Five ways my engineering decisions show up in the product.
          </p>
        </div>
        <div className="value-list">
          {evidence.map(([title, slug, copy]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{copy}</p>
              <a className="text-link" href={'/projects/' + slug}>
                {data.projects.find((p) => p.slug === slug).title} case study ↗
              </a>
            </article>
          ))}
        </div>
      </div>
    </SectionContainer>
  );
}
