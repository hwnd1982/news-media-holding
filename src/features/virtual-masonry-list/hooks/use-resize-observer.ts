import { useRef, useState, useCallback, useEffect } from 'react';

export function useResizeObserver<T extends HTMLElement>() {
  const nodeRef = useRef<T | null>(null);
  const cleanupRef = useRef<() => void>(() => {});
  const [size, setSize] = useState({ width: 0, height: 0 });

  const ref = useCallback((el: T | null) => {
    cleanupRef.current();
    nodeRef.current = el;

    if (!el) {
      setSize({ width: 0, height: 0 });
      cleanupRef.current = () => {};
      return;
    }

    const rect = el.getBoundingClientRect();
    setSize({ width: rect.width, height: rect.height });

    const observer = new ResizeObserver(([entry]) => {
      if (entry.contentRect) {
        setSize({ width: entry.contentRect.width, height: entry.contentRect.height });
      }
    });

    observer.observe(el);
    cleanupRef.current = () => observer.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      cleanupRef.current();
    };
  }, []);

  return { ref, width: size.width, height: size.height };
}
