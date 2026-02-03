import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const LumosCursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const posRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // Check if device is touch-based
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
    if (isTouchDevice) return;

    const cursor = cursorRef.current;
    if (!cursor) return;

    // QuickTo for smooth, performant cursor following
    const xTo = gsap.quickTo(cursor, 'x', { duration: 0.1, ease: 'power2.out' });
    const yTo = gsap.quickTo(cursor, 'y', { duration: 0.1, ease: 'power2.out' });

    const handleMouseMove = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY };
      xTo(e.clientX);
      yTo(e.clientY);
    };

    // Only show cursor in dark sections
    const handleSectionEnter = () => {
      gsap.to(cursor, { opacity: 1, duration: 0.3 });
    };

    const handleSectionLeave = () => {
      gsap.to(cursor, { opacity: 0, duration: 0.3 });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Observe dark sections
    const darkSections = document.querySelectorAll('.dark-section');
    darkSections.forEach((section) => {
      section.addEventListener('mouseenter', handleSectionEnter);
      section.addEventListener('mouseleave', handleSectionLeave);
    });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      darkSections.forEach((section) => {
        section.removeEventListener('mouseenter', handleSectionEnter);
        section.removeEventListener('mouseleave', handleSectionLeave);
      });
    };
  }, []);

  // Don't render on touch devices
  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
    return null;
  }

  return (
    <div
      ref={cursorRef}
      className="fixed pointer-events-none z-[9999] opacity-0"
      style={{
        width: '300px',
        height: '300px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(201, 162, 39, 0.15) 0%, rgba(201, 162, 39, 0.05) 40%, transparent 70%)',
        transform: 'translate(-50%, -50%)',
        filter: 'blur(20px)',
        mixBlendMode: 'screen',
      }}
    />
  );
};

export default LumosCursor;
