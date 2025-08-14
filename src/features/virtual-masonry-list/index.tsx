import { useRef, useState, useCallback } from 'react';
import * as S from './styles';
import { VirtualItem } from './ui/virtual-item';
import { 
  useResizeObserver,
  useMasonryLayout,
  useVirtualWindow,
  useEndReached, 
  useStaggerAnimation
} from './hooks';
import { DEFAULT_STAGGER_MS, DEFAULT_ANIM_DURATION_MS } from './config';
import type { VirtualMasonryListProps } from './types';

export function VirtualMasonryList<T>({
  items,
  renderItem,
  columnWidth = 300,
  gap = 16,
  height,
  overscan = 300,
  onEndReached,
  hasMore,
  isLoading,
  animation,
  LoadingElement,
  EndReachedElement,
}: VirtualMasonryListProps<T>) {
  const staggerMs = animation?.staggerMs ?? DEFAULT_STAGGER_MS;
  const animDurationMs = animation?.durationMs ?? DEFAULT_ANIM_DURATION_MS;

  const containerRef = useRef<HTMLDivElement>(null);
  const { ref: sizeRef, width: containerWidth } = useResizeObserver<HTMLDivElement>();
  const mergedRef = useCallback((el: HTMLDivElement | null) => {
    sizeRef(el);
    containerRef.current = el;
  }, [sizeRef]);

  const [itemHeights, setItemHeights] = useState<number[]>([]);
  const handleHeightChange = useCallback((index: number, heightVal: number) => {
    setItemHeights((prev) => {
      if (prev[index] === heightVal) return prev;
      const copy = prev.slice();
      copy[index] = heightVal;
      return copy;
    });
  }, []);

  const { positions, totalHeight, itemWidth } = useMasonryLayout({
    containerWidth, columnWidth, gap, itemHeights, itemCount: items.length,
  });

  const { justMounted, delayRef } = useStaggerAnimation(items.length, positions, staggerMs, animDurationMs);
  const { visibleIndices } = useVirtualWindow({ containerRef, positions, itemHeights, overscan });
  useEndReached({ containerRef, totalHeight, onEndReached, hasMore, isLoading });

  return (
    <S.Container ref={mergedRef} height={height}>
      <S.Inner heightPx={totalHeight}>
        {visibleIndices.map((i) => (
          <VirtualItem
            key={i}
            index={i}
            pos={positions[i]}
            item={items[i]}
            renderItem={renderItem}
            itemWidth={itemWidth}
            animate={justMounted.has(i)}
            delay={delayRef.current.get(i) ?? 0}
            animDurationMs={animDurationMs}
            onHeightChange={handleHeightChange}
          />
        ))}
      </S.Inner>
      {LoadingElement}
      {!hasMore && EndReachedElement}
    </S.Container>
  );
}
