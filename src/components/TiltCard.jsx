import { useRef } from 'react';

/**
 * Interactive 3D perspective tilt card with dynamic radial light sheen on mouse/touch move.
 */
export default function TiltCard({
  children,
  className = '',
  maxTilt = 8,
  lift = 8,
}) {
  const innerRef = useRef(null);

  const applyTilt = (clientX, clientY) => {
    const el = innerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const px = Math.min(Math.max(x / rect.width, 0), 1);
    const py = Math.min(Math.max(y / rect.height, 0), 1);

    const rotateY = (px - 0.5) * (maxTilt * 2);
    const rotateX = (0.5 - py) * (maxTilt * 2);

    el.style.transform = `perspective(1050px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(0, -${lift}px, 12px)`;
    el.style.setProperty('--sheen-x', `${(px * 100).toFixed(1)}%`);
    el.style.setProperty('--sheen-y', `${(py * 100).toFixed(1)}%`);
    el.style.setProperty('--sheen-opacity', '1');
  };

  const resetTilt = () => {
    const el = innerRef.current;
    if (!el) return;
    el.style.transform = 'perspective(1050px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)';
    el.style.setProperty('--sheen-opacity', '0');
  };

  return (
    <div className="tilt-card-outer">
      <div
        ref={innerRef}
        className={`tilt-card-inner ${className}`}
        onMouseMove={(e) => applyTilt(e.clientX, e.clientY)}
        onMouseLeave={resetTilt}
        onTouchMove={(e) => {
          if (e.touches && e.touches[0]) {
            applyTilt(e.touches[0].clientX, e.touches[0].clientY);
          }
        }}
        onTouchEnd={resetTilt}
      >
        <div className="tilt-sheen" aria-hidden="true" />
        {children}
      </div>
    </div>
  );
}
