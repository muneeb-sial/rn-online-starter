import { useRef } from 'react';

export function useDebounce<T extends (...args: any[]) => void>(fn: T, delay: number) {
  const timer = useRef<NodeJS.Timeout | null | any>(null);

  return (...args: Parameters<T>) => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => fn(...args), delay);
  };
}
