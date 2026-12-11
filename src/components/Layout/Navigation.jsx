import React, { useEffect, useRef, useState } from 'react';
import {
  FiArrowUpRight,
  FiBriefcase,
  FiDownload,
  FiMenu,
  FiX,
} from 'react-icons/fi';
import { chapters, rememberMode } from '../../data/chapters';
import data from '../../data/portfolioData';

const links = [
  ['home', 'Home'],
  ['projects', 'Work'],
  ['experience', 'Experience'],
  ['about', 'About'],
  ['contact', 'Contact'],
];
export default function Navigation({ projectPage, recruiter }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(projectPage ? 'projects' : 'home');
  const menu = useRef(null);
  const toggle = useRef(null);
  useEffect(() => {
    if (projectPage || !window.IntersectionObserver) return;
    let observer;
    const sections = document.querySelectorAll('main > section[id]');
    function observe() {
      observer?.disconnect();
      const guide = Math.round(window.innerHeight * 0.25);
      observer = new IntersectionObserver(
        (entries) => {
          const current = entries.find(({ isIntersecting }) => isIntersecting);
          if (current) setActive(current.target.id);
        },
        {
          rootMargin: `-${guide}px 0px -${window.innerHeight - guide - 1}px 0px`,
        },
      );
      sections.forEach((element) => observer.observe(element));
    }
    observe();
    window.addEventListener('resize', observe);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', observe);
    };
  }, [projectPage]);
  useEffect(() => {
    if (!open) return;
    const overflow = document.body.style.overflow;
    const opener = toggle.current;
    const background = Array.from(
      document.querySelectorAll('main, footer, .skip'),
    );
    const enabled = background.filter((el) => !el.inert);
    enabled.forEach((el) => {
      el.inert = true;
    });
    document.body.style.overflow = 'hidden';
    const items = menu.current.querySelectorAll('button, a[href]');
    items[0].focus();
    function key(event) {
      if (event.key === 'Escape') setOpen(false);
      if (event.key === 'Tab') {
        const end = event.shiftKey ? items[0] : items[items.length - 1];
        if (document.activeElement === end) {
          event.preventDefault();
          (event.shiftKey ? items[items.length - 1] : items[0]).focus();
        }
      }
    }
    const resize = () => {
      if (window.innerWidth >= 940) setOpen(false);
    };
    window.addEventListener('resize', resize);
    document.addEventListener('keydown', key);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener('resize', resize);
      document.removeEventListener('keydown', key);
      enabled.forEach((el) => {
        el.inert = false;
      });
      opener?.focus({ preventScroll: true });
    };
  }, [open]);
  function link(id, label) {
    return (
      <a
        key={id}
        href={(projectPage ? '/' : '') + '#' + id}
        aria-current={
          !recruiter &&
          (active === id ||
            (!open &&
              id === 'about' &&
              ['skills', 'certifications', 'value'].includes(active)) ||
            (!open && id === 'projects' && active === 'engineering'))
            ? 'location'
            : undefined
        }
        onClick={() => {
          rememberMode('cinematic');
          setOpen(false);
        }}
      >
        {label}
      </a>
    );
  }
  const mode = (
    <a
      className="mode-link"
      href={recruiter ? '/#home' : '/recruiter'}
      onClick={() => rememberMode(recruiter ? 'cinematic' : 'recruiter')}
    >
      <FiBriefcase aria-hidden="true" />
      {recruiter ? 'Cinematic mode' : 'Recruiter mode'}
    </a>
  );
  return (
    <>
      <header
        className="masthead"
        data-scrolled={active !== 'home' && !recruiter}
      >
        {!recruiter && <span className="reading-progress" aria-hidden="true" />}
        <nav
          aria-label="Primary navigation"
          inert={open}
          className="frame mast-inner"
        >
          <a
            href="/#home"
            className="wordmark"
            onClick={() => rememberMode('cinematic')}
            aria-label="KunalUniverse home"
          >
            <svg
              aria-hidden="true"
              width="34"
              height="34"
              viewBox="0 0 40 40"
              fill="none"
            >
              <circle cx="20" cy="20" r="13" stroke="currentColor" />
              <ellipse
                cx="20"
                cy="20"
                rx="20"
                ry="6"
                transform="rotate(-37 20 20)"
                stroke="currentColor"
              />
              <circle cx="30" cy="10" r="3" fill="currentColor" />
            </svg>
            <span>
              Kunal<span>Universe</span>
            </span>
          </a>
          <div className="mast-links">
            {links.map(([id, label]) => link(id, label))}
          </div>
          <div className="mast-actions">
            {mode}
            <a className="nav-resume" href={data.resume} download>
              Résumé <FiDownload aria-hidden="true" />
            </a>
            <button
              className="menu-toggle"
              ref={toggle}
              onClick={() => setOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              <FiMenu />
            </button>
          </div>
        </nav>
      </header>
      {open && (
        <div
          className="menu-sheet"
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          ref={menu}
        >
          <button
            onClick={() => setOpen(false)}
            aria-label="Close navigation menu"
          >
            <FiX /> Close
          </button>
          {chapters.map(([id, label]) => link(id, label))}
          {mode}
          <a
            href={data.resume}
            aria-label="Download résumé (PDF resume)"
            download
          >
            Download résumé <FiArrowUpRight />
          </a>
        </div>
      )}
    </>
  );
}
