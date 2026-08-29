import React, { useEffect, useState } from 'react';

export function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    try {
      // Only enable on non-touch desktop screens
      if (typeof window === 'undefined' || window.matchMedia('(pointer: coarse)').matches) {
        return;
      }

      const handleMouseMove = (e) => {
        try {
          setPosition({ x: e.clientX, y: e.clientY });
          setIsVisible(true);

          const target = e.target;
          const isClickable =
            target &&
            (target.tagName === 'BUTTON' ||
              target.tagName === 'A' ||
              target.closest?.('button') ||
              target.closest?.('a') ||
              (target.getAttribute && target.getAttribute('role') === 'button'));

          setIsHovered(Boolean(isClickable));
        } catch {
          // ignore mouse movement errors
        }
      };

      const handleMouseLeave = () => setIsVisible(false);

      window.addEventListener('mousemove', handleMouseMove, { passive: true });
      document.addEventListener('mouseleave', handleMouseLeave);

      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseleave', handleMouseLeave);
      };
    } catch {
      // ignore
    }
  }, []);

  if (!isVisible) return null;

  return (
    <>
      {/* Center dot */}
      <div
        className="fixed top-0 left-0 pointer-events-none z-50 -translate-x-1/2 -translate-y-1/2 rounded-full bg-aere-caramel transition-transform duration-75 ease-out"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          width: isHovered ? '8px' : '5px',
          height: isHovered ? '8px' : '5px',
        }}
      />
      {/* Outer soft ring */}
      <div
        className="fixed top-0 left-0 pointer-events-none z-50 -translate-x-1/2 -translate-y-1/2 rounded-full border border-aere-caramel/40 transition-all duration-300 ease-out"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          width: isHovered ? '44px' : '26px',
          height: isHovered ? '44px' : '26px',
          backgroundColor: isHovered ? 'rgba(212, 163, 115, 0.08)' : 'transparent',
        }}
      />
    </>
  );
}
