'use client';

import type { CSSProperties } from 'react';

const PARTICLES = [
  { left: '8%', top: '82%', size: 3, duration: '18s', delay: '0s', color: 'rgba(201,164,92,0.55)' },
  { left: '16%', top: '68%', size: 2, duration: '21s', delay: '3s', color: 'rgba(217,120,37,0.45)' },
  { left: '26%', top: '90%', size: 2.5, duration: '15s', delay: '1.5s', color: 'rgba(201,164,92,0.45)' },
  { left: '38%', top: '76%', size: 2, duration: '19s', delay: '5s', color: 'rgba(248,243,232,0.28)' },
  { left: '52%', top: '86%', size: 3, duration: '17s', delay: '2s', color: 'rgba(201,164,92,0.5)' },
  { left: '64%', top: '72%', size: 2, duration: '22s', delay: '6s', color: 'rgba(217,120,37,0.4)' },
  { left: '74%', top: '88%', size: 2.5, duration: '16s', delay: '4s', color: 'rgba(201,164,92,0.42)' },
  { left: '84%', top: '78%', size: 2, duration: '20s', delay: '1s', color: 'rgba(248,243,232,0.3)' },
  { left: '92%', top: '66%', size: 3, duration: '18s', delay: '7s', color: 'rgba(201,164,92,0.4)' },
  { left: '45%', top: '62%', size: 1.5, duration: '14s', delay: '8s', color: 'rgba(217,120,37,0.45)' },
  { left: '70%', top: '58%', size: 2, duration: '23s', delay: '3.5s', color: 'rgba(201,164,92,0.32)' },
  { left: '22%', top: '52%', size: 1.5, duration: '19s', delay: '9s', color: 'rgba(248,243,232,0.22)' },
];

export function SpiceParticles({ className = '' }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {PARTICLES.map((particle, idx) => (
        <span
          key={idx}
          className={`spice-particle absolute rounded-full ${idx > 5 ? 'hidden md:block' : ''}`}
          style={
            {
              left: particle.left,
              top: particle.top,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              backgroundColor: particle.color,
              boxShadow: `0 0 ${particle.size * 3}px ${particle.color}`,
              '--duration': particle.duration,
              '--delay': particle.delay,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
