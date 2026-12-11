import React, { useEffect, useRef } from 'react';
import { FiArrowDown, FiMapPin } from 'react-icons/fi';
import HeroContent from './Hero/HeroContent';
import data from '../../data/portfolioData';

function OrbitFigure() {
  const figure = useRef(null);
  useEffect(() => {
    const el = figure.current;
    const finePointer = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
    );
    function move(event) {
      if (!finePointer.matches) return;
      const box = el.getBoundingClientRect();
      el.style.setProperty('--spot-x', event.clientX - box.left + 'px');
      el.style.setProperty('--spot-y', event.clientY - box.top + 'px');
    }
    el.addEventListener('pointermove', move, { passive: true });
    return () => el.removeEventListener('pointermove', move);
  }, []);
  return (
    <figure
      ref={figure}
      className="orbit-figure"
      aria-label="Earth seen from space, with an orbit marking Kunal's home in India"
    >
      <div className="orbital-field" aria-hidden="true">
        <svg className="sky-chart" viewBox="0 0 600 540" fill="none">
          <defs>
            <pattern
              id="dots"
              width="35"
              height="35"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="1" cy="1" r=".85" fill="#c4b5fd" opacity=".35" />
            </pattern>
          </defs>
          <rect width="600" height="540" fill="url(#dots)" />
          <g stroke="currentColor">
            <circle cx="300" cy="258" r="201" strokeDasharray="1 7" />
            <circle cx="300" cy="258" r="224" opacity=".34" />
            <path
              d="M14 258h572 M300 14v488"
              opacity=".26"
              strokeDasharray="3 6"
            />
          </g>
          <g fill="#e4d6ff">
            {[
              [87, 99],
              [489, 108],
              [532, 221],
              [103, 428],
              [322, 49],
              [240, 453],
              [124, 230],
              [432, 438],
              [68, 309],
            ].map(([x, y]) => (
              <path
                key={x}
                transform={'translate(' + x + ' ' + y + ')'}
                d="M0-4 1-1 4 0 1 1 0 4 -1 1 -4 0 -1-1Z"
              />
            ))}
          </g>
        </svg>
        <img
          className="earth"
          src="/orbit/earth-850.webp"
          srcSet="/orbit/earth-240.webp 240w, /orbit/earth-420.webp 420w, /orbit/earth-850.webp 850w"
          sizes="(max-width: 700px) 211px, (max-width: 1440px) 28vw, 420px"
          width="850"
          height="850"
          alt=""
          fetchPriority="high"
        />
        <svg className="orbit-track" viewBox="0 0 600 540" fill="none">
          <g transform="rotate(-28 300 258)" stroke="#bda1e6">
            <path
              className="orbit-draw"
              pathLength="1"
              d="M52 258a248 64 0 0 0 496 0"
              strokeWidth="1.4"
            />
            <path
              d="M52 258a248 64 0 0 1 95-50 M500 220q50 16 48 38"
              opacity=".7"
            />
            <circle cx="85" cy="290" r="4" fill="#ff9d8c" stroke="none" />
          </g>
          <path
            className="orbit-pin orbit-draw"
            pathLength="1"
            d="M312 251l60 59h121"
            stroke="#e4d6ff"
            strokeWidth=".9"
          />
          <circle cx="312" cy="251" r="4" fill="#ffb09d" />
          <circle cx="312" cy="251" r="9" stroke="#ffb09d" opacity=".6" />
          <text
            x="409"
            y="300"
            fill="#eee1ff"
            fontFamily="monospace"
            fontSize="11"
            letterSpacing="2"
          >
            SHIRPUR, IN
          </text>
        </svg>
      </div>
      <figcaption>
        <span className="figure-key" />
        Fig. 01 <b>/</b> Home orbit
      </figcaption>
    </figure>
  );
}

export default function HeroSection() {
  return (
    <section id="home" className="opening">
      <div className="frame opening-layout">
        <HeroContent personalInfo={data.personalInfo} />
        <OrbitFigure />
      </div>
      <div className="frame opening-foot">
        <span>
          <FiMapPin />
          Shirpur, India
        </span>
        <a href="#about">
          <FiArrowDown />
          Scroll to explore
        </a>
        <span>
          Portfolio <b>/</b> 2026
        </span>
      </div>
    </section>
  );
}
