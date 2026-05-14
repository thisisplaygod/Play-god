'use client';

import { useEffect, useRef } from 'react';

const CHARS = ['✦', '✧', '⋆', '·'];
const COUNT = 38;

export default function Starfield() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    for (let i = 0; i < COUNT; i++) {
      const span = document.createElement('span');
      span.textContent = CHARS[Math.floor(Math.random() * CHARS.length)];
      const size = 5 + Math.random() * 9;
      const duration = 14 + Math.random() * 22;
      const delay = -(Math.random() * duration);
      const left = Math.random() * 100;
      const color = i % 2 === 0 ? '#c8ccd4' : '#e0e4f0';

      span.style.cssText = `
        position: absolute;
        left: ${left}%;
        bottom: -20px;
        font-size: ${size}px;
        color: ${color};
        animation: starFloat ${duration}s ${delay}s linear infinite;
        pointer-events: none;
        user-select: none;
      `;
      container.appendChild(span);
    }

    return () => {
      while (container.firstChild) container.removeChild(container.firstChild);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
    />
  );
}
