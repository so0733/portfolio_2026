import { useLayoutEffect, useRef, useSyncExternalStore, type FocusEvent } from 'react';
import { useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';

const query = '(min-width: 48rem) and (min-height: 44rem) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)';
function subscribe(notify: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener('change', notify);
  return () => media.removeEventListener('change', notify);
}

export function useHorizontalScroll() {
  const pinned = useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false);
  const containerRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const distance = useMotionValue(0);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end end'] });
  const target = useTransform(() => -distance.get() * scrollYProgress.get());
  const x = useSpring(target, { stiffness: 110, damping: 23, mass: 0.8 });

  useLayoutEffect(() => {
    const track = trackRef.current;
    const viewport = track?.parentElement;
    if (!track || !viewport) return;
    if (!pinned) {
      distance.set(0);
      x.jump(0);
      return;
    }
    viewport.scrollLeft = 0;
    const measure = () => distance.set(Math.max(0, track.scrollWidth - viewport.clientWidth));
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    observer.observe(track);
    measure();
    return () => observer.disconnect();
  }, [distance, pinned, x]);

  // Keep the focused card in view while tabbing through a translated track.
  function reveal(event: FocusEvent<HTMLDivElement>) {
    const section = containerRef.current;
    const card = event.target.closest<HTMLElement>('[data-card]');
    if (!pinned || !section || !card || !distance.get() || !event.target.matches(':focus-visible')) return;
    const viewport = event.currentTarget.parentElement!;
    const center = card.offsetLeft + (card.offsetWidth - viewport.clientWidth) / 2;
    const fraction = Math.max(0, Math.min(1, center / distance.get()));
    window.scrollBy({ top: section.getBoundingClientRect().top + fraction * (section.offsetHeight - window.innerHeight), behavior: 'instant' });
  }

  return { containerRef, trackRef, pinned, x, reveal };
}
