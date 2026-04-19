// client/src/hooks/useScrollProgress.js
import { useState, useEffect, useRef } from 'react';

export function useScrollProgress(elementRef) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const element = elementRef?.current;

    function handleScroll() {
      if (!element) {
        // Full page progress
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(docHeight > 0 ? scrollTop / docHeight : 0);
      } else {
        const rect = element.getBoundingClientRect();
        const elementTop = rect.top;
        const elementHeight = rect.height;
        const windowHeight = window.innerHeight;

        const rawProgress = (windowHeight - elementTop) / (windowHeight + elementHeight);
        setProgress(Math.max(0, Math.min(1, rawProgress)));
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [elementRef]);

  return progress;
}