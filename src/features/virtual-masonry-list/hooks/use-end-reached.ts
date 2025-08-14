import { type RefObject } from 'react';
import { useScrollEffect } from './use-scroll-effect';

interface UseEndReachedProps {
  containerRef: RefObject<HTMLDivElement | null>;
  totalHeight: number;
  onEndReached?: () => void;
  hasMore?: boolean;
  isLoading?: boolean;
  threshold?: number;
}

export function useEndReached({
  containerRef,
  totalHeight,
  onEndReached,
  hasMore,
  isLoading,
  threshold = 200,
}: UseEndReachedProps) {
  useScrollEffect(
    containerRef,
    [totalHeight, onEndReached, hasMore, isLoading, threshold],
    ({ el, useContainerScroll, scrollTop, viewportHeight, containerTopGlobal }) => {
      if (!onEndReached || !hasMore || isLoading) return;

      if (useContainerScroll && el) {
        if (el.scrollTop + el.clientHeight + threshold >= totalHeight) onEndReached();
      } else {
        if (scrollTop + viewportHeight + threshold >= containerTopGlobal + totalHeight) {
          onEndReached();
        }
      }
    }
  );
}
