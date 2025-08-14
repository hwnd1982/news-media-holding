import { useMemo } from 'react';

export interface MasonryLayoutInput {
  containerWidth: number;
  columnWidth: number;
  gap: number;
  itemHeights: number[];
  itemCount: number;
}

export interface MasonryLayoutResult {
  positions: Array<{ top: number; left: number }>;
  totalHeight: number;
  itemWidth: number;
}

export function useMasonryLayout(input: MasonryLayoutInput): MasonryLayoutResult {
  const { containerWidth, columnWidth, gap, itemHeights, itemCount } = input;

  return useMemo(() => {
    if (!containerWidth || containerWidth <= 0) {
      return { positions: [], totalHeight: 0, itemWidth: Math.max(1, containerWidth) };
    }

    const maxPossible = Math.max(1, Math.floor((containerWidth + gap) / (columnWidth + gap)));
    let cols = maxPossible;
    let width = Math.floor((containerWidth - gap * (cols - 1)) / cols);

    while (cols > 1 && width < columnWidth) {
      cols -= 1;
      width = Math.floor((containerWidth - gap * (cols - 1)) / cols);
    }

    if (cols < 1) cols = 1;

    const colsHeights: number[] = Array(cols).fill(0);
    const positions: Array<{ top: number; left: number }> = [];

    for (let i = 0; i < itemCount; i++) {
      const col = colsHeights.indexOf(Math.min(...colsHeights));
      const h = itemHeights[i] || 0;
      positions[i] = { top: colsHeights[col], left: col * (width + gap) };
      colsHeights[col] += h + gap;
    }

    return {
      positions,
      totalHeight: Math.max(...colsHeights, 0),
      itemWidth: Math.max(1, width),
    };
  }, [containerWidth, columnWidth, gap, itemHeights, itemCount]);
}
