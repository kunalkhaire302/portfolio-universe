import React, { useState } from 'react';
import { FaArrowRight, FaEnvelope, FaGithub, FaLinkedin, FaMapMarkerAlt, FaPhone } from 'react-icons/fa';
import SectionContainer from '../Layout/SectionContainer';
import portfolioData from '../../data/portfolioData';

const ContactSection = () => {
    const { personalInfo } = portfolioData;
    const [copyStatus, setCopyStatus] = useState('');

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(personalInfo.email);
            setCopyStatus('Email copied.');
        } catch {
            setCopyStatus('Could not copy automatically. Select the email address to copy it.');
        }
    };

    return (
        <SectionContainer id="contact" className="section--contact">
            <div aria-hidden="true" className="contact-aura" />
            <div className="contact-layout">
                <div className="contact-copy">
                    <h2>My next chapter could be <em>with you.</em></h2>
                    <p>I’m looking for opportunities to build intelligent software, solve meaningful problems and contribute to an ambitious engineering team.</p>
                    <a href={`mailto:${personalInfo.email}`} className="button button--primary contact-cta">
                        Contact me <FaArrowRight aria-hidden="true" />
                    </a>
                    <a className="cta contact-resume" href={portfolioData.resume} download>Download résumé ↓</a>
                </div>

                <div className="contact-panel">
                    <div className="contact-panel__header">
                        <span>Direct channels</span>
                        <i><span /> Available by email</i>
                    </div>
                    <ul>
                        <li>
                            <FaEnvelope aria-hidden="true" />
                            <span>Email</span>
                            <div className="contact-email">
                                <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
                                <button type="button" className="button button--secondary" onClick={copyEmail}>Copy Email</button>
                            </div>
                        </li>
                        <li>
                            <FaPhone aria-hidden="true" />
                            <span>Phone</span>
                            <a href={`tel:${personalInfo.phone}`}>{personalInfo.phone}</a>
                        </li>
                        <li>
                            <FaMapMarkerAlt aria-hidden="true" />
                            <span>Location</span>
                            <strong>{personalInfo.location}</strong>
                        </li>
                    </ul>
                    <p className="contact-copy-status" role="status">{copyStatus}</p>
                    <div className="contact-socials">
                        <a href={personalInfo.github} target="_blank" rel="noopener noreferrer"><FaGithub aria-hidden="true" /> GitHub</a>
                        <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer"><FaLinkedin aria-hidden="true" /> LinkedIn</a>
                    </div>
                </div>
            </div>
        </SectionContainer>
    );
};

export default ContactSection;
