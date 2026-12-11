import React from 'react';
import {
  FiArrowDownRight,
  FiDownload,
  FiGithub,
  FiLinkedin,
  FiMail,
} from 'react-icons/fi';
import data from '../../../data/portfolioData';

export default function HeroContent({ personalInfo: p }) {
  const [first, last] = p.name.split(' ');
  return (
    <div className="intro-copy">
      <p className="kicker">
        <i />
        Chapter 01<b>/</b>Introduction
      </p>
      <h1 aria-label={p.name}>
        <span className="intro-first">{first}</span>{' '}
        <em>
          {last}
          <span>.</span>
        </em>
      </h1>
      <p className="intro-role">{p.title}</p>
      <p className="intro-summary">{p.summary}</p>
      <p className="availability">
        <i />
        {data.availability}
      </p>
      <div className="intro-actions">
        <a
          href="#projects"
          aria-label="Explore my work — view projects"
          className="cta primary"
        >
          Explore my work <FiArrowDownRight />
        </a>
        <a href={data.resume} download className="cta">
          Download résumé <FiDownload />
        </a>
      </div>
      <div className="intro-social">
        <a href={p.github}>
          <FiGithub />
          GitHub
        </a>
        <a href={p.linkedin}>
          <FiLinkedin />
          LinkedIn
        </a>
        <a href={'mailto:' + p.email} aria-label="Email Me">
          <FiMail />
          Email
        </a>
      </div>
    </div>
  );
}
