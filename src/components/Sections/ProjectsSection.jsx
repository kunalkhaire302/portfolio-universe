import React, { useState } from 'react';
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
  const [announcement, setAnnouncement] = useState('');
  const alternate = p.screenshots?.[0];
  const showAlternate = Boolean(alternate && scene >= 2);
  const image = showAlternate ? alternate : p.heroImage;
  function chooseScene(index) {
    setScene(index);
    setAnnouncement(scenes[index].join('. '));
  }
  return (
    <div
      ref={stage}
      id={'project-' + p.id}
      className="product-stage"
      data-product={p.slug}
    >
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
                onClick={() => chooseScene(i)}
              >
                {name}
              </button>
            ))}
          </div>
          <div className="scene-meter" aria-hidden="true">
            {scenes.map(([name], i) => (
              <span key={name} data-filled={i <= scene} />
            ))}
          </div>
          <div className="scene-text">
            {scenes.map(([name, copy], i) => (
              <p
                key={name}
                className="scene-copy"
                data-current={scene === i}
                aria-hidden={scene !== i}
              >
                {copy}
              </p>
            ))}
          </div>
          <span className="sr-only" role="status">
            {announcement}
          </span>
          <ProjectLinks project={p} />
        </div>
        <figure className={'product-plate plate-' + p.slug}>
          <div className="plate-head">
            <span>Product view</span>
            <span>{p.status}</span>
          </div>
          <div
            className="product-image"
            style={{
              aspectRatio: p.heroImage.width + ' / ' + p.heroImage.height,
            }}
          >
            <img
              loading="lazy"
              src={p.heroImage.src}
              width={p.heroImage.width}
              height={p.heroImage.height}
              alt={showAlternate ? '' : p.heroImage.alt}
            />
            {alternate && (
              <img
                loading="lazy"
                className="product-image-alt"
                data-current={showAlternate}
                src={alternate.src}
                width={alternate.width}
                height={alternate.height}
                alt={showAlternate ? alternate.alt : ''}
              />
            )}
          </div>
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
