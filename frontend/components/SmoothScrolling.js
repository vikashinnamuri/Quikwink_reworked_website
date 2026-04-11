"use client";
import { ReactLenis, useLenis } from 'lenis/react';
import { useEffect } from 'react';

function LenisInner({ children }) {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;

    const handleAnchorClick = (e) => {
      const anchor = e.target.closest('a');
      if (!anchor || !anchor.hash) return;

      const id = anchor.hash.slice(1);
      const target = document.getElementById(id);
      if (!target) return;

      e.preventDefault();
      lenis.scrollTo(target, {
        offset: -90,          // clear the fixed 80px navbar
        duration: 1.4,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // expo ease-out
      });
    };

    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, [lenis]);

  return children;
}

export default function SmoothScrolling({ children }) {
  return (
    <ReactLenis root options={{ lerp: 0.07, duration: 1.4, smoothTouch: false }}>
      <LenisInner>{children}</LenisInner>
    </ReactLenis>
  );
}

