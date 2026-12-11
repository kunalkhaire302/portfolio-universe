import React from 'react';
import { FaArrowRightLong } from 'react-icons/fa6';
import SectionContainer from '../Layout/SectionContainer';
import portfolioData from '../../data/portfolioData';

const ExperienceSection = () => (
    <SectionContainer id="experience" className="section--experience">
        <div className="section-heading section-heading--split">
            <div>
                <h2 className="chapter-title">Professional <em>experience.</em></h2>
            </div>
            <p>From responsive interfaces at NPIT Solutions to a full-stack marketplace at ElevanceSkills.</p>
        </div>

        <div className="experience-timeline">
            <div
                aria-hidden="true"
                className="experience-timeline__line"
            />

            {portfolioData.experience.map((item, index) => (
                <article
                    key={item.id}
                    className="experience-entry"
                >
                    <span className="experience-entry__marker">{String(index + 1).padStart(2, '0')}</span>
                    <div className="experience-entry__meta">
                        <time>{item.duration}</time>
                        <span>{item.type}</span>
                    </div>
                    <div className="experience-entry__content">
                        <p>{item.company}</p>
                        <h3>{item.position}</h3>
                        <ul>
                            {item.achievements.map((achievement) => (
                                <li key={achievement}><FaArrowRightLong aria-hidden="true" /> {achievement}</li>
                            ))}
                        </ul>
                    </div>
                </article>
            ))}
        </div>
    </SectionContainer>
);

export default ExperienceSection;
