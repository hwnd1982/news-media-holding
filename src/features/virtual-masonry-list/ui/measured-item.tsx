import React, { forwardRef, useEffect, useCallback } from 'react';
import { useResizeObserver } from '../hooks/use-resize-observer';

interface MeasuredItemProps<T> {
  item: T;
  index: number;
  renderItem: (item: T) => React.ReactNode;
  onHeightChange: (index: number, height: number) => void;
}

export const MeasuredItem = forwardRef<HTMLDivElement, MeasuredItemProps<any>>(
  ({ item, index, renderItem, onHeightChange }, forwardedRef) => {
    const { ref: measureRef, height } = useResizeObserver<HTMLDivElement>();

    useEffect(() => {
      if (height) onHeightChange(index, height);
    }, [height, index, onHeightChange]);

    const setRefs = useCallback(
      (el: HTMLDivElement | null) => {
        measureRef(el);
        if (!forwardedRef) return;
        if (typeof forwardedRef === 'function') {
          forwardedRef(el);
          return;
        }
        if (typeof forwardedRef === 'object' && 'current' in forwardedRef) {
          (forwardedRef as React.MutableRefObject<HTMLDivElement | null>).current = el;
        }
      },
      [measureRef, forwardedRef]
    );

    return <div ref={setRefs}>{renderItem(item)}</div>;
  }
);

MeasuredItem.displayName = 'MeasuredItem';
