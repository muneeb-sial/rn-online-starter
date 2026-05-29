import { useRef } from 'react';

export function useThrottle<T extends (...args: any[]) => void>(fn: T, delay: number) {
  const lastCall = useRef(0);

  return (...args: Parameters<T>) => {
    const now = Date.now();
    if (now - lastCall.current < delay) return;
    lastCall.current = now;
    fn(...args);
  };
}
