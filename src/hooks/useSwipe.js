import { useRef, useCallback } from 'react';

const DEFAULT_SWIPE_THRESHOLD = 45;

export const useSwipe = ({ onSwipeLeft, onSwipeRight, enabled = true, threshold = DEFAULT_SWIPE_THRESHOLD }) => {
  const touchStartX = useRef(null);

  const onTouchStart = useCallback(
    (e) => {
      if (!enabled) return;
      touchStartX.current = e.touches[0].clientX;
    },
    [enabled]
  );

  const onTouchEnd = useCallback(
    (e) => {
      if (!enabled || touchStartX.current === null) return;
      const deltaX = e.changedTouches[0].clientX - touchStartX.current;
      touchStartX.current = null;
      if (Math.abs(deltaX) < threshold) return;
      if (deltaX < 0) onSwipeLeft?.();
      else onSwipeRight?.();
    },
    [enabled, threshold, onSwipeLeft, onSwipeRight]
  );

  return { onTouchStart, onTouchEnd };
};
