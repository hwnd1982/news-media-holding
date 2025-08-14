import { useState, useEffect } from 'react';

export function useDebouncedLoading(isLoading: boolean, delay = 200) {
  const [debounced, setDebounced] = useState(false);

  useEffect(() => {
    let timer: number;
    if (isLoading) {
      setDebounced(true);
    } else {
      timer = window.setTimeout(() => setDebounced(false), delay);
    }

    return () => {
      if (timer) window.clearTimeout(timer);
    };
  }, [isLoading, delay]);

  return debounced;
}
