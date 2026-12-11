import React from 'react';
import useProductScene from '../UI/useProductScene';
import { FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import data from '../../data/portfolioData';
import SectionContainer from '../Layout/SectionContainer';

export function ProjectLinks({ project }) {
  return (
    <div className="product-links">
      <a href={'/projects/' + project.slug}>
        Case study <FiArrowRight />
      </a>
      {project.live && (
        <a href={project.live}>
          Live demo <FiArrowUpRight />
        </a>
      )}
      <a href={project.github}>
        GitHub <FiArrowUpRight />
      </a>
    </div>
  );
}

function Product({ project: p, index }) {
  const scenes = [
    ['Problem', p.problem],
    ['Solution', p.solution],
    ['Workflow', p.journey.join(' ')],
    ['Engineering', p.decision],
    ['My contribution', p.contribution],
    ['Result', p.results],
  ];
  const [stage, scene, setScene] = useProductScene(scenes.length);
  const image =
    scene >= 2 && p.screenshots?.length ? p.screenshots[0] : p.heroImage;
  return (
    <div ref={stage} id={'project-' + p.id} className="product-stage">
      <article className="product-spread" style={{ '--stack-index': index }}>
        <div className="product-copy">
          <p className="small-label">
            0{index + 1} <b>/</b> {p.category}
          </p>
          <h3>{p.title}</h3>
          <p className="product-description">{p.description}</p>
          <ul className="stack-labels">
            {p.technologies.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <div
            className="scene-switch"
            aria-label={p.title + ' product scenes'}
          >
            {scenes.map(([name], i) => (
              <button
                aria-pressed={i === scene}
                key={name}
                onClick={() => setScene(i)}
              >
                {name}
              </button>
            ))}
          </div>
          <p className="scene-copy" key={scene} aria-live="polite">
            {scenes[scene][1]}
          </p>
          <ProjectLinks project={p} />
        </div>
        <figure className={'product-plate plate-' + p.slug}>
          <div className="plate-head">
            <span>Product view</span>
            <span>{p.status}</span>
          </div>
          <img
            loading="lazy"
            src={image.src}
            width={image.width}
            height={image.height}
            alt={image.alt}
          />
          <figcaption>{image.caption}</figcaption>
        </figure>
      </article>
    </div>
  );
}

export default function ProjectsSection() {
  return (
    <SectionContainer id="projects">
      <h2 className="chapter-title">
        Selected <em>work.</em>
      </h2>
      <div className="product-stack">
        {data.projects
          .filter((p) => p.featured)
          .map((p, i) => (
            <Product key={p.slug} project={p} index={i} />
          ))}
      </div>
      <div className="archive">
        <h3>Project archive</h3>
        {data.projects
          .filter((p) => !p.featured)
          .map((p) => (
            <a id={'project-' + p.id} href={'/projects/' + p.slug} key={p.slug}>
              <strong>{p.title}</strong>
              <span>{p.category}</span>
              <FiArrowUpRight />
            </a>
          ))}
      </div>
    </SectionContainer>
  );
}
