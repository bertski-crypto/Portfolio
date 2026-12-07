import { useState, useEffect } from 'react';

/**
 * Returns a responsive card width for the 3D circular carousel
 * so it fits accurately across desktop, tablet, and mobile phone screens.
 */
export function useCarouselCardWidth(desktopWidth = 560) {
  const getWidth = () => {
    if (typeof window === 'undefined') return desktopWidth;
    const w = window.innerWidth;
    if (w < 480) return Math.min(Math.round(w * 0.82), 300);
    if (w < 768) return 380;
    if (w < 1024) return 460;
    return desktopWidth;
  };

  const [width, setWidth] = useState(getWidth);

  useEffect(() => {
    const onResize = () => setWidth(getWidth());
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, [desktopWidth]);

  return width;
}
