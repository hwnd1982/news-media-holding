import { useEffect, type RefObject } from 'react';
import { computeScrollState } from './compute-scroll-state';

interface ScrollEffectParams {
  el: HTMLDivElement | null;
  useContainerScroll: boolean;
  scrollTop: number;
  viewportHeight: number;
  containerTopGlobal: number;
}

export function useScrollEffect(
  containerRef: RefObject<HTMLDivElement | null>,
  deps: any[],
  onScroll: (params: ScrollEffectParams) => void
) {
  useEffect(() => {
    const el = containerRef.current;

    const handler = () => {
      const { useContainerScroll, scrollTop, viewportHeight, containerTopGlobal } =
        computeScrollState(el);
      onScroll({ el, useContainerScroll, scrollTop, viewportHeight, containerTopGlobal });
    };

    handler();

    const hasOwnScroll = el && el.scrollHeight > el.clientHeight;

    if (hasOwnScroll) {
      el!.addEventListener('scroll', handler, { passive: true });
      window.addEventListener('resize', handler);
      return () => {
        el!.removeEventListener('scroll', handler);
        window.removeEventListener('resize', handler);
      };
    }

    window.addEventListener('scroll', handler, { passive: true });
    window.addEventListener('resize', handler);
    return () => {
      window.removeEventListener('scroll', handler);
      window.removeEventListener('resize', handler);
    };
  }, [containerRef, ...deps]);
}
