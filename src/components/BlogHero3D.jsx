import React, { useEffect, useRef, useState } from 'react';

// Live 3D blog hero: mouse tilt + layered parallax + floating glass cards
// + shine sweep + scroll drift. Lightweight CSS transforms only.
// Touch devices get gentle CSS float; reduced-motion turns motion off.
export default function BlogHero3D({ post, large = false }) {
  const ref = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0, px: 50, py: 50 });
  const [scrollY, setScrollY] = useState(0);
  const reduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (reduced) return;
    const onScroll = () => setScrollY(Math.min(window.scrollY, 600));
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [reduced]);

  const onMove = (e) => {
    if (reduced || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    setTilt({ x: (0.5 - py) * 10, y: (px - 0.5) * 14, px: px * 100, py: py * 100 });
  };
  const reset = () => setTilt({ x: 0, y: 0, px: 50, py: 50 });
  const drift = reduced ? 0 : scrollY * 0.06;

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      className="blog3d"
      style={{ perspective: '1100px' }}
      aria-label={post.imageAlt}
      role="img"
    >
      <div
        className="blog3d-stage"
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateY(${-drift}px)`,
        }}
      >
        <img
          src={post.image}
          alt={post.imageAlt}
          width={1600}
          height={900}
          loading={large ? 'eager' : 'lazy'}
          className="blog3d-img"
          style={{ transform: `scale(1.04) translate(${(tilt.px - 50) * -0.18}px, ${(tilt.py - 50) * -0.12}px)` }}
        />
        <div className="blog3d-shade" />
        <div
          className="blog3d-shine"
          style={{ background: `radial-gradient(circle at ${tilt.px}% ${tilt.py}%, rgba(255,255,255,.28), transparent 42%)` }}
        />
        <div className="blog3d-chip blog3d-chip-a" style={{ transform: `translateZ(70px) translate(${(tilt.px - 50) * 0.35}px, ${(tilt.py - 50) * 0.25}px)` }}>
          {post.chips?.[0] || 'Delivered profit'}
        </div>
        <div className="blog3d-chip blog3d-chip-b" style={{ transform: `translateZ(90px) translate(${(tilt.px - 50) * -0.3}px, ${(tilt.py - 50) * -0.2}px)` }}>
          {post.chips?.[1] || 'Minus return loss'}
        </div>
        <div className="blog3d-chip blog3d-chip-c" style={{ transform: `translateZ(55px) translate(${(tilt.px - 50) * 0.2}px, ${(tilt.py - 50) * -0.3}px)` }}>
          {post.chips?.[2] || 'Real profit'}
        </div>
      </div>
    </div>
  );
}
