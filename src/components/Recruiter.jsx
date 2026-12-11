import React from 'react';
import data from '../data/portfolioData';
import { ProjectLinks } from './Sections/ProjectsSection';
import { FiDownload } from 'react-icons/fi';

export default function Recruiter() {
  const person = data.personalInfo;
  return (
    <main id="content" className="frame recruiter" tabIndex="-1">
      <header>
        <p className="kicker">
          <i />
          Recruiter profile
        </p>
        <h1>{person.name}</h1>
        <p className="intro-role">{person.title}</p>
        <p className="availability">
          <i />
          {data.availability}
        </p>
        <p>
          {person.summary} {data.objective}
        </p>
        <div className="recruit-contact">
          <a className="cta primary" href={data.resume} download>
            Download résumé <FiDownload />
          </a>
          <a href={'mailto:' + person.email}>{person.email}</a>
          <a href={person.github}>GitHub ↗</a>
          <a href={person.linkedin}>LinkedIn ↗</a>
        </div>
        <p className="recruit-skills">
          <strong>Core skills</strong> ·{' '}
          {Object.values(data.skills)
            .map((group) => group.slice(0, 2).join(', '))
            .join(' · ')}
        </p>
      </header>
      <div className="recruit-grid">
        <div>
          <section>
            <h2>Flagship projects</h2>
            {data.projects
              .filter((p) => p.featured)
              .map((p) => (
                <article key={p.slug}>
                  <small>
                    {p.category} · {p.status}
                  </small>
                  <h3>{p.title}</h3>
                  <p>{p.contribution}</p>
                  <ProjectLinks project={p} />
                </article>
              ))}
          </section>
        </div>
        <div>
          <section>
            <h2>Education</h2>
            {data.education.map((e) => (
              <article key={e.degree}>
                <small>{e.duration}</small>
                <h3>{e.degree}</h3>
                <p>
                  {e.institution}, {e.location}
                </p>
              </article>
            ))}
          </section>
          <section>
            <h2>Experience</h2>
            {data.experience.map((e) => (
              <article key={e.id}>
                <small>{e.duration}</small>
                <h3>{e.company}</h3>
                <p>{e.position}</p>
              </article>
            ))}
          </section>
        </div>
      </div>
    </main>
  );
}
