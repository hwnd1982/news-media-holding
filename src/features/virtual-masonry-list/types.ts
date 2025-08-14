import type React from 'react';

export interface VirtualMasonryListProps<T> {
  items: T[];
  renderItem: (item: T) => React.ReactNode;
  columnWidth?: number;
  gap?: number;
  overscan?: number;
  height: number;
  onEndReached?: () => void;
  hasMore?: boolean;
  isLoading?: boolean;
  animation?: {
    staggerMs?: number;
    durationMs?: number;
  };
  LoadingElement?: React.ReactNode;
  EndReachedElement?: React.ReactNode;
}
