import type { ReactNode } from 'react';
import * as S from '../styles';
import { MeasuredItem } from './measured-item';

interface VirtualItemProps<T> {
  index: number;
  pos: { top: number; left: number };
  item: T;
  renderItem: (item: T) => ReactNode;
  itemWidth: number;
  animate?: boolean;
  delay?: number;
  animDurationMs: number;
  onHeightChange: (index: number, height: number) => void;
}

export function VirtualItem<T>({
  index,
  pos,
  item,
  renderItem,
  itemWidth,
  animate,
  delay,
  animDurationMs = 300,
  onHeightChange
}: VirtualItemProps<T>) {
  return (
    <S.Item
      top={pos.top}
      left={pos.left}
      widthPx={itemWidth}
      animate={animate}
      delayMs={delay}
      animDurationMs={animDurationMs}
    >
      <MeasuredItem
        item={item}
        index={index}
        renderItem={renderItem}
        onHeightChange={onHeightChange}
      />
    </S.Item>
  );
}
