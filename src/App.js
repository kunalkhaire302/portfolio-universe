import React, { lazy, Suspense, useEffect, useRef } from 'react';
import Navigation from './components/Layout/Navigation';
import Footer from './components/Layout/Footer';
import HeroSection from './components/Sections/HeroSection';
import AboutSection from './components/Sections/AboutSection';
import SkillsSection from './components/Sections/SkillsSection';
import ProjectsSection from './components/Sections/ProjectsSection';
import EngineeringSection from './components/Sections/EngineeringSection';
import ExperienceSection from './components/Sections/ExperienceSection';
import CertificationSection from './components/Sections/CertificationSection';
import ValueSection from './components/Sections/ValueSection';
import ContactSection from './components/Sections/ContactSection';
import { prefersRecruiter, rememberMode } from './data/chapters';
import resolveProject from './data/resolveProject';
import './story.css';
import './motion/cinematic.css';
import useCinematicMotion from './motion/useCinematicMotion';

const Recruiter = lazy(() => import('./components/Recruiter'));
const Study = lazy(() => import('./components/ProjectStudy'));

export default function App() {
  const path = window.location.pathname;
  const home = path === '/';
  const cinematic = useRef(null);
  useCinematicMotion(cinematic);
  const recruiter = /^\/recruiter\/?$/.test(path);
  useEffect(() => {
    if (recruiter) {
      rememberMode('recruiter');
      document.title = 'Recruiter profile | Kunal Khaire';
    } else if (home && !window.location.hash && prefersRecruiter()) {
      window.location.replace('/recruiter');
    }
  }, [home, recruiter]);
  useEffect(() => {
    // A fragment may target content inside a lazy-loaded case study.
    const id = window.location.hash.slice(1);
    if (!id) return;
    function jump() {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'instant' });
      return Boolean(el);
    }
    if (jump()) return;
    const observer = new MutationObserver(() => {
      if (jump()) observer.disconnect();
    });
    observer.observe(document.getElementById('root'), {
      childList: true,
      subtree: true,
    });
    return () => observer.disconnect();
  }, []);
  return (
    <>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <Navigation projectPage={!home} recruiter={recruiter} />
      {home ? (
        <main id="content" className="cinematic" ref={cinematic} tabIndex="-1">
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <EngineeringSection />
          <ExperienceSection />
          <CertificationSection />
          <ValueSection />
          <ContactSection />
        </main>
      ) : (
        <Suspense
          fallback={
            <main className="frame loading-route" aria-busy="true">
              Opening {recruiter ? 'profile' : 'case study'}…
            </main>
          }
        >
          {recruiter ? <Recruiter /> : <Study project={resolveProject(path)} />}
        </Suspense>
      )}
      <Footer />
    </>
  );
}
