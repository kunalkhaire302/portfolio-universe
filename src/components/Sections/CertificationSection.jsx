import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { FaArrowUpRightFromSquare, FaXmark } from 'react-icons/fa6';
import SectionContainer from '../Layout/SectionContainer';
import portfolioData from '../../data/portfolioData';

const CertificationSection = () => {
    const [selectedCertificate, setSelectedCertificate] = useState(null);
    const closeButtonRef = useRef(null);
    const openerRef = useRef(null);

    useEffect(() => {
        if (!selectedCertificate) return undefined;

        const previousOverflow = document.body.style.overflow;
        const page = document.getElementById('root');
        const wasInert = page?.hasAttribute('inert');
        document.body.style.overflow = 'hidden';
        page?.setAttribute('inert', '');
        closeButtonRef.current?.focus();

        const closeOnEscape = (event) => {
            if (event.key === 'Escape') setSelectedCertificate(null);
            if (event.key === 'Tab') {
                event.preventDefault();
                closeButtonRef.current?.focus();
            }
        };

        document.addEventListener('keydown', closeOnEscape);
        return () => {
            document.removeEventListener('keydown', closeOnEscape);
            document.body.style.overflow = previousOverflow;
            if (!wasInert) page?.removeAttribute('inert');
            openerRef.current?.focus();
        };
    }, [selectedCertificate]);

    return (
        <SectionContainer id="certifications" className="section--certifications">
            <div className="section-heading section-heading--split">
                <div>
                    <h2 className="chapter-title">Beyond the <em>code.</em></h2>
                </div>
                <p>Design, cloud architecture and the communities where I keep learning.</p>
            </div>

            <div className="beyond-grid">
                <article><p className="small-label">Community</p><h3>Techfest, IIT Bombay</h3><p>As a college ambassador, I connect students with competitions, events and opportunities to participate.</p></article>
                <article><p className="small-label">Cloud architecture</p><h3>60 hours</h3><p>AWS Academy Cloud Architecting training, completed in September 2026.</p></article>
            </div>
            <details className="credentials"><summary>Certifications and job simulations <span>{portfolioData.certifications.length} credentials</span></summary><div className="certification-grid">
                {portfolioData.certifications.map((certificate, index) => (
                    <article
                        key={certificate.id}
                        className="certification-card"
                    >
                        <button
                            type="button"
                            aria-label={`Preview ${certificate.title}`}
                            onClick={(event) => {
                                openerRef.current = event.currentTarget;
                                setSelectedCertificate(certificate);
                            }}
                            className="certification-card__image"
                        >
                            <img src={certificate.thumbnail} alt="" loading="lazy" />
                        </button>
                        <div className="certification-card__body">
                            <div className="certification-card__meta">
                                <span>{String(index + 1).padStart(2, '0')}</span>
                                <time>{certificate.date}</time>
                            </div>
                            <p>{certificate.issuer}</p>
                            <h3>{certificate.title}</h3>
                            <div className="certification-card__actions">
                                <button
                                    type="button"
                                    onClick={(event) => {
                                        openerRef.current = event.currentTarget;
                                        setSelectedCertificate(certificate);
                                    }}
                                >
                                    View image
                                </button>
                                {certificate.link && (
                                    <a href={certificate.link} target="_blank" rel="noopener noreferrer">
                                        Verify <FaArrowUpRightFromSquare aria-hidden="true" />
                                    </a>
                                )}
                            </div>
                        </div>
                    </article>
                ))}
            </div>

            </details>
            {createPortal(<>
                {selectedCertificate && (
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-label={`${selectedCertificate.title} preview`}
                        className="certificate-dialog"
                        onClick={() => setSelectedCertificate(null)}
                    >
                        <div
                            className="certificate-dialog__content"
                            onClick={(event) => event.stopPropagation()}
                        >
                            <button ref={closeButtonRef} type="button" onClick={() => setSelectedCertificate(null)} aria-label="Close certificate preview">
                                <FaXmark aria-hidden="true" />
                            </button>
                            <img src={selectedCertificate.image} alt={`${selectedCertificate.title} certificate`} />
                        </div>
                    </div>
                )}
            </>, document.body)}
        </SectionContainer>
    );
};

export default CertificationSection;
