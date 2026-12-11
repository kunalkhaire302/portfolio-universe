import { useEffect } from 'react';

const entrances = [
  '.section-container__inner > .kicker',
  '.chapter-title',
  '.journey-list li',
  '.dna',
  '.product-stage',
  '.archive > a',
  '.system-sheet',
  '.experience-entry',
  '.beyond-grid article',
  '.certification-card',
  '.value-list article',
  '.contact-layout',
  '.study-section',
  '.study-media',
  '.study-pagination',
].join(',');
const clamp = (value) => Math.min(1, Math.max(0, value));

export default function useCinematicMotion(root) {
  useEffect(() => {
    const page = root.current;
    if (!page || !window.IntersectionObserver || !window.matchMedia) return;
    const preference = window.matchMedia(
      '(prefers-reduced-motion: no-preference)',
    );
    const desktop = window.matchMedia(
      '(min-width: 941px) and (min-height: 650px)',
    );
    const progress = document.querySelector('.reading-progress');
    const hero = page.querySelector('.opening');
    const rails = [
      ...page.querySelectorAll('.journey-rail, .experience-timeline'),
    ].map((element) => ({
      element,
      rows: [
        ...element.querySelectorAll('.journey-list > li, .experience-entry'),
      ],
      active: null,
    }));
    let frame = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.dataset.arrived = '';
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.07 },
    );
    const entranceTargets = page.querySelectorAll(entrances);

    function update() {
      frame = 0;
      const height = window.innerHeight;
      const readingLine = height * 0.55;
      const scrollMax = document.documentElement.scrollHeight - height;
      const scroll = window.scrollY;
      const heroHeight = hero?.offsetHeight;
      const visibleRails = rails.map((rail) => {
        const box = rail.element.getBoundingClientRect();
        if (box.bottom < 0 || box.top > height) return null;
        const positions = rail.rows.map(
          (row) => row.getBoundingClientRect().top,
        );
        const index = positions.reduce(
          (current, y, i) => (y <= readingLine ? i : current),
          0,
        );
        return {
          rail,
          index,
          distance: clamp((readingLine - box.top) / box.height),
        };
      });

      if (progress)
        progress.style.transform =
          'scaleX(' + clamp(scroll / Math.max(1, scrollMax)) + ')';
      if (hero && desktop.matches && heroHeight) {
        const amount = clamp(scroll / heroHeight);
        hero.style.setProperty('--orbit-exit', amount.toFixed(3));
      } else {
        hero?.style.removeProperty('--orbit-exit');
      }
      for (const state of visibleRails) {
        if (!state) continue;
        const { rail, index, distance } = state;
        rail.element.style.setProperty('--rail-fill', distance.toFixed(3));
        if (rail.active !== rail.rows[index]) {
          rail.active?.removeAttribute('data-reading');
          rail.active = rail.rows[index];
          rail.active.dataset.reading = '';
        }
      }
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    function stop() {
      observer.disconnect();
      cancelAnimationFrame(frame);
      frame = 0;
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      document.removeEventListener('toggle', schedule, true);
      progress?.style.removeProperty('transform');
      hero?.style.removeProperty('--orbit-exit');
      for (const rail of rails) {
        rail.element.style.removeProperty('--rail-fill');
        rail.active?.removeAttribute('data-reading');
        rail.active = null;
      }
    }

    function configure() {
      stop();
      if (!preference.matches) return;
      entranceTargets.forEach((element) => {
        if (!element.hasAttribute('data-arrived')) observer.observe(element);
      });
      window.addEventListener('scroll', schedule, { passive: true });
      window.addEventListener('resize', schedule);
      document.addEventListener('toggle', schedule, true);
      if (window.scrollY > 0) schedule();
    }
    preference.addEventListener('change', configure);
    configure();
    return () => {
      stop();
      preference.removeEventListener('change', configure);
    };
  }, [root]);
}
