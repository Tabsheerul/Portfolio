'use client';

import { useAppStore } from '@/lib/store';

/**
 * Custom easeInOutCubic curve
 * Starts gently without sudden acceleration, cruises smoothly across
 * intermediate sections so that users can clearly see the visual animations,
 * and decelerates gently into the target section.
 */
export const easeInOutCubic = (t) => {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
};

/**
 * Dynamic cinematic duration calculation based on distance.
 * Nearby sections: ~1.8s
 * Mid-distance: ~2.1s - 2.3s
 * Far sections: ~2.5s
 */
export const getScrollDuration = (distance) => {
  const d = Math.abs(distance);
  return Math.min(2.5, Math.max(1.8, 1.6 + (d / 5000) * 0.9));
};

/**
 * Smoothly scrolls to target with a gentle, luxurious pace.
 * @param {string|number|HTMLElement} target - Target element selector, pixel position, or node.
 * @param {object} options - Optional overrides (duration, offset, easing, onComplete, etc.)
 */
export function scrollToSection(target, options = {}) {
  if (typeof window === 'undefined') return;

  const defaultOffset = -80;
  const offset = options.offset !== undefined ? options.offset : defaultOffset;

  // Resolve target vertical position in pixels
  let targetY = 0;
  if (typeof target === 'number') {
    targetY = target;
  } else if (typeof target === 'string') {
    if (target === '#' || target === '#top' || target === '') {
      targetY = 0;
    } else {
      const el = document.querySelector(target);
      if (el) {
        targetY = el.getBoundingClientRect().top + window.scrollY;
      }
    }
  } else if (target instanceof HTMLElement) {
    targetY = target.getBoundingClientRect().top + window.scrollY;
  }

  const distance = Math.abs(targetY + offset - window.scrollY);
  const duration = options.duration !== undefined ? options.duration : getScrollDuration(distance);
  const easing = options.easing || easeInOutCubic;

  if (window.appLenis) {
    window.appLenis.scrollTo(target, {
      offset,
      duration,
      easing,
      lock: false,
      onComplete: (lenis) => {
        // Ensure navbar reveals smoothly after arriving at destination
        try {
          useAppStore.getState().setScrollDirection('up');
        } catch (_) {}
        if (options.onComplete) options.onComplete(lenis);
      },
      ...options,
    });
  } else {
    // Graceful fallback using requestAnimationFrame with same easing
    const startY = window.scrollY;
    const finalY = Math.max(0, targetY + offset);
    const diff = finalY - startY;
    const startTime = performance.now();
    const durationMs = duration * 1000;

    const step = (now) => {
      const elapsed = (now - startTime) / durationMs;
      if (elapsed >= 1) {
        window.scrollTo(0, finalY);
        try {
          useAppStore.getState().setScrollDirection('up');
        } catch (_) {}
        if (options.onComplete) options.onComplete();
        return;
      }
      const progress = easing(elapsed);
      window.scrollTo(0, startY + diff * progress);
      requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  }
}
