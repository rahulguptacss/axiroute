'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';

export function gsapScrollTo(target: string | number | HTMLElement, offsetY = 76, duration = 1.0) {
  if (typeof window === 'undefined') return;
  gsap.registerPlugin(ScrollToPlugin);

  gsap.killTweensOf(window);

  const cancelOnUserInput = () => {
    gsap.killTweensOf(window);
    window.removeEventListener('wheel', cancelOnUserInput);
    window.removeEventListener('touchstart', cancelOnUserInput);
  };

  window.addEventListener('wheel', cancelOnUserInput, { passive: true, once: true });
  window.addEventListener('touchstart', cancelOnUserInput, { passive: true, once: true });

  if (target === '#home' || target === '#' || target === 0) {
    gsap.to(window, {
      duration,
      scrollTo: { y: 0, autoKill: false },
      ease: 'power3.inOut',
      onComplete: () => {
        window.removeEventListener('wheel', cancelOnUserInput);
        window.removeEventListener('touchstart', cancelOnUserInput);
      },
    });
    return;
  }

  const targetY =
    typeof target === 'number'
      ? Math.max(0, target)
      : (() => {
          const el =
            typeof target === 'string'
              ? document.getElementById(target.replace('#', ''))
              : target;
          return el ? Math.max(0, el.getBoundingClientRect().top + window.scrollY - offsetY) : null;
        })();

  if (targetY !== null) {
    gsap.to(window, {
      duration,
      scrollTo: {
        y: targetY,
        autoKill: false,
      },
      ease: 'power3.inOut',
      onComplete: () => {
        window.removeEventListener('wheel', cancelOnUserInput);
        window.removeEventListener('touchstart', cancelOnUserInput);
      },
    });
  } else {
    window.removeEventListener('wheel', cancelOnUserInput);
    window.removeEventListener('touchstart', cancelOnUserInput);
  }
}

export default function SmoothScroll() {
  useEffect(() => {
    gsap.registerPlugin(ScrollToPlugin);

    const handleAnchorClick = (e: MouseEvent) => {
      if (e.defaultPrevented) return;

      const target = (e.target as HTMLElement).closest('a[href^="#"]');
      if (!target) return;

      const href = target.getAttribute('href');
      if (!href) return;

      const id = href.replace('#', '');
      if (id === 'home' || id === '') {
        e.preventDefault();
        gsapScrollTo('#home', 76, 1.0);
        window.history.replaceState(null, '', '#home');
        return;
      }

      const el = document.getElementById(id);
      if (el) {
        e.preventDefault();
        gsapScrollTo(el, 76, 1.0);
        window.history.replaceState(null, '', href);
      }
    };

    document.addEventListener('click', handleAnchorClick);
    return () => {
      document.removeEventListener('click', handleAnchorClick);
    };
  }, []);

  return null;
}
