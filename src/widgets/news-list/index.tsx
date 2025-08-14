import React from 'react';
import type { NewsCardProps } from 'shared/ui/news-card/types';
import { NewsCard } from 'shared/ui/news-card';
import { VirtualMasonryList } from 'features/virtual-masonry-list';
import { EndMessage } from 'shared/ui/loaders';
import { ListLoader } from 'shared/ui/list-loader';

interface AdapterProps {
  news: NewsCardProps[];
  isLoading: boolean;
  hasMore: boolean;
  onLoadMore: () => void;
  height: number;
  columnWidth?: number;
  gap?: number;
}

export const NewsList: React.FC<AdapterProps> = ({
  news,
  isLoading,
  hasMore,
  onLoadMore,
  height,
  columnWidth = 320,
  gap = 16,
}) => {
  return (
    <VirtualMasonryList
      items={news}
      renderItem={(item: NewsCardProps) => <NewsCard {...item} />}
      columnWidth={columnWidth}
      gap={gap}
      height={height}
      onEndReached={onLoadMore}
      hasMore={hasMore}
      isLoading={isLoading}
      LoadingElement={<ListLoader isLoading={isLoading} />}
      EndReachedElement={<EndMessage>No more news for today...</EndMessage>}
    />
  );
};

export default NewsList;
