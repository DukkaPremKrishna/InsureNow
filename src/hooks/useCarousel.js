import { useState, useEffect, useCallback } from 'react';

export function useCarousel(length, interval = 5000) {
  const [index, setIndex]         = useState(0);
  const [animating, setAnimating] = useState(false);
  const [direction, setDirection] = useState(1);

  const go = useCallback((dir) => {
    if (animating) return;
    setDirection(dir);
    setAnimating(true);
    setTimeout(() => {
      setIndex((p) => (p + dir + length) % length);
      setAnimating(false);
    }, 320);
  }, [animating, length]);

  useEffect(() => {
    const id = setInterval(() => go(1), interval);
    return () => clearInterval(id);
  }, [go, interval]);

  return { index, animating, direction, go };
}
