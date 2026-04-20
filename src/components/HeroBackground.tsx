import React, { useEffect, useRef } from 'react';

export const HeroBackground: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;

    const updateGlow = () => {
      if (!containerRef.current) return;

      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      
      // Progress from 0 to 1 based on how much of the hero section is scrolled
      let progress = scrollY / windowHeight;
      progress = Math.max(0, Math.min(1, progress));

      // Top (0%): y = 0%, width = 100%, height = 40%
      // Mid (50%): y = 50%, width = 30%, height = 60%
      // Bottom (100%): y = 100%, width = 100%, height = 40%

      let width, height, top;

      if (progress < 0.5) {
        // 0 to 0.5
        const normalizedProgress = progress * 2; // 0 to 1
        width = 100 - (normalizedProgress * 70); // 100% to 30%
        height = 40 + (normalizedProgress * 20); // 40% to 60%
        top = progress * 100; // 0% to 50%
      } else {
        // 0.5 to 1
        const normalizedProgress = (progress - 0.5) * 2; // 0 to 1
        width = 30 + (normalizedProgress * 70); // 30% to 100%
        height = 60 - (normalizedProgress * 20); // 60% to 40%
        top = progress * 100; // 50% to 100%
      }

      containerRef.current.style.setProperty('--glow-width', `${width}%`);
      containerRef.current.style.setProperty('--glow-height', `${height}%`);
      containerRef.current.style.setProperty('--glow-top', `${top}%`);

      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(updateGlow);
        ticking = true;
      }
    };

    // Initial call
    updateGlow();

    window.addEventListener('scroll', onScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div 
      ref={containerRef}
      className="absolute inset-0 overflow-hidden pointer-events-none z-0"
      style={{
        '--glow-width': '100%',
        '--glow-height': '40%',
        '--glow-top': '0%',
      } as React.CSSProperties}
    >
      <div 
        className="absolute left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-cyan-400/40 blur-[120px] rounded-[100%]"
        style={{
          top: 'var(--glow-top)',
          width: 'var(--glow-width)',
          height: 'var(--glow-height)',
        }}
      />
    </div>
  );
};
