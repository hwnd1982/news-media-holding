import { useEffect, useRef, useState } from 'react';

export function useStaggerAnimation(
  itemsLength: number,
  positions: { top: number; left: number }[],
  staggerMs: number,
  animDurationMs: number
) {
  const [justMounted, setJustMounted] = useState<Set<number>>(new Set());
  const delayRef = useRef<Map<number, number>>(new Map());
  const prevItemsLenRef = useRef(0);
  const clearTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const prevLen = prevItemsLenRef.current;
    const curLen = itemsLength;

    if (curLen > prevLen) {
      const newIdxs: number[] = [];
      for (let i = prevLen; i < curLen; i++) {
        if (positions[i]) newIdxs.push(i);
      }

      if (newIdxs.length) {
        newIdxs.forEach((idx, batchIdx) =>
          delayRef.current.set(idx, batchIdx * staggerMs)
        );
        setJustMounted((prev) => {
          const s = new Set(prev);
          newIdxs.forEach((i) => s.add(i));
          return s;
        });

        const maxDelay = (newIdxs.length - 1) * staggerMs;
        const total = maxDelay + animDurationMs + 80;

        if (clearTimeoutRef.current)
          window.clearTimeout(clearTimeoutRef.current);
        clearTimeoutRef.current = window.setTimeout(() => {
          setJustMounted((prev) => {
            const s = new Set(prev);
            newIdxs.forEach((i) => s.delete(i));
            return s;
          });
          newIdxs.forEach((i) => delayRef.current.delete(i));
          clearTimeoutRef.current = null;
        }, total);
      }
    }

    prevItemsLenRef.current = curLen;
  }, [itemsLength, positions, staggerMs, animDurationMs]);

  useEffect(
    () => () => {
      if (clearTimeoutRef.current)
        window.clearTimeout(clearTimeoutRef.current);
    },
    []
  );

  return { justMounted, delayRef };
}
