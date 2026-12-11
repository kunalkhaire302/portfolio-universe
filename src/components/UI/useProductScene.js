import { useEffect, useRef, useState } from 'react';

const desktop =
  '(min-width: 1000px) and (min-height: 720px) and (prefers-reduced-motion: no-preference)';

// Native scrolling advances a sticky spread. Its buttons always offer direct access.
export default function useProductScene(count) {
  const stage = useRef(null);
  const [scene, select] = useState(0);
  useEffect(() => {
    if (!window.matchMedia || !window.IntersectionObserver) return;
    const media = window.matchMedia(desktop);
    const el = stage.current;
    let frame = 0;
    let last = -1;
    let visible = false;
    function measure() {
      frame = 0;
      const card = el.firstElementChild;
      const distance = el.offsetHeight - card.offsetHeight;
      if (distance <= 0) return;
      const top = parseFloat(getComputedStyle(card).top);
      const progress = (top - el.getBoundingClientRect().top) / distance;
      const current = Math.min(
        count - 1,
        Math.max(0, Math.floor(progress * count)),
      );
      if (current !== last) {
        last = current;
        if (!el.contains(document.activeElement)) select(current);
      }
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(measure);
    }
    function sync() {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
      frame = 0;
      if (media.matches && visible) {
        window.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', schedule);
        schedule();
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(el);
    media.addEventListener('change', sync);
    return () => {
      observer.disconnect();
      media.removeEventListener('change', sync);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
    };
  }, [count]);
  return [stage, scene, select];
}
