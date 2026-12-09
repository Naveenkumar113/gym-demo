import { useEffect, useRef, useState } from 'react';

let lastScrollY = typeof window !== 'undefined' ? window.scrollY : 0;
let scrollDir = 'down';

if (typeof window !== 'undefined') {
  window.addEventListener(
    'scroll',
    () => {
      const currentY = window.scrollY;
      scrollDir = currentY >= lastScrollY ? 'down' : 'up';
      lastScrollY = currentY;
    },
    { passive: true }
  );
}

/**
 * Scroll-triggered 3D perspective reveal supporting both downward and upward scroll choreography.
 */
export default function ScrollReveal3D({
  children,
  delay = 0,
  className = '',
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const [direction, setDirection] = useState('down');

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setDirection(scrollDir);
            setVisible(true);
          } else {
            // Reset when scrolled completely past so re-entering from either direction re-animates smoothly
            const rect = entry.boundingClientRect;
            if (rect.top > window.innerHeight + 90) {
              setDirection('down');
              setVisible(false);
            } else if (rect.bottom < -90) {
              setDirection('up');
              setVisible(false);
            }
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -30px 0px',
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-dir={direction}
      className={`reveal-3d ${visible ? 'is-visible' : ''} ${className}`}
      style={{ transitionDelay: visible ? `${delay}ms` : '0ms' }}
    >
      {children}
    </div>
  );
}
