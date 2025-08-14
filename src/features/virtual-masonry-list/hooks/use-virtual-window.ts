import { useState, type RefObject } from 'react';
import { useScrollEffect } from './use-scroll-effect';
import { DEFAULT_ITEM_FALLBACK_HEIGHT } from '../config';

interface UseVirtualWindowProps {
  containerRef: RefObject<HTMLDivElement | null>;
  positions: { top: number; left: number }[];
  itemHeights: number[];
  overscan: number;
}

export function useVirtualWindow({
  containerRef,
  positions,
  itemHeights,
  overscan,
}: UseVirtualWindowProps) {
  const [visibleIndices, setVisibleIndices] = useState<number[]>([]);

  useScrollEffect(
    containerRef,
    [positions, itemHeights, overscan],
    ({ useContainerScroll, scrollTop, viewportHeight, containerTopGlobal }) => {
      const next: number[] = [];

      for (let i = 0; i < positions.length; i++) {
        const itemTopLocal = positions[i]?.top ?? 0;
        const itemHeight = itemHeights[i] || DEFAULT_ITEM_FALLBACK_HEIGHT;
        const itemTopGlobal = useContainerScroll
          ? itemTopLocal
          : containerTopGlobal + itemTopLocal;
        const itemBottomGlobal = itemTopGlobal + itemHeight;

        if (
          itemBottomGlobal + overscan >= scrollTop &&
          itemTopGlobal - overscan <= scrollTop + viewportHeight
        ) {
          next.push(i);
        }
      }

      setVisibleIndices(next);
    }
  );

  return { visibleIndices };
}
