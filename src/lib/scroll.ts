/**
 * Global smooth scroll and Lenis integration utilities
 */

declare global {
  interface Window {
    __lenis?: any;
  }
}

export function smoothScrollTo(target: string | number | HTMLElement, offset = -80) {
  if (typeof window === 'undefined') return;

  // 1. Lenis Smooth Scroll
  if (window.__lenis) {
    try {
      window.__lenis.scrollTo(target, {
        offset,
        duration: 1.2,
        immediate: false
      });
      return;
    } catch {
      // fallback to native
    }
  }

  // 2. Native smooth scroll fallback
  if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: 'smooth' });
    return;
  }

  const element = typeof target === 'string' 
    ? (target.startsWith('#') ? document.querySelector(target) : document.getElementById(target))
    : target;

  if (element) {
    const y = element.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top: y, behavior: 'smooth' });
  }
}

export function lockScroll(locked: boolean) {
  if (typeof document === 'undefined') return;

  if (locked) {
    document.body.style.overflow = 'hidden';
    if (window.__lenis) {
      window.__lenis.stop();
    }
  } else {
    document.body.style.overflow = '';
    if (window.__lenis) {
      window.__lenis.start();
    }
  }
}
