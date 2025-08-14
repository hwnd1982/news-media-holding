import { useState, useEffect, useCallback } from 'react';
import { NewsList } from 'widgets/news-list';
import type { NewsCardProps } from 'shared/ui/news-card/types';
import { useGetPostsQuery } from 'shared/api/news-api';
import { NEWS_PAGE_LIMIT } from 'shared/config/api';

export const HomePage = () => {
  const [page, setPage] = useState(0);
  const [news, setNews] = useState<NewsCardProps[]>([]);
  const [hasMore, setHasMore] = useState(true);

  const { data, isFetching, error } = useGetPostsQuery({ limit: NEWS_PAGE_LIMIT, skip: page * NEWS_PAGE_LIMIT });

  useEffect(() => {
    if (!data) return;

    if (data.length < NEWS_PAGE_LIMIT) setHasMore(false);
    setNews((prev) => [...prev, ...data]);
  }, [data]);

  const loadMore = useCallback(() => {
    if (!isFetching && hasMore) {
      setPage((p) => p + 1);
    }
  }, [isFetching, hasMore]);

  return (
    <main aria-label="Лента новостей">
      <NewsList
        news={news}
        isLoading={isFetching}
        hasMore={hasMore}
        onLoadMore={loadMore}
        height={window.innerHeight}
      />
      {error && <div>Ошибка загрузки новостей</div>}
    </main>
  );
};


// import { useState, useEffect, useCallback } from 'react';
// import { NewsList } from 'entities/news/ui/news-list';
// import type { NewsCardProps } from 'entities/news/ui/news-card/types';
// import { useGetPostsQuery } from 'shared/api/news-api';
// import { mapApiNewsItemToNewsCardProps } from 'entities/news/model/mapper';

// const PAGE_LIMIT = 30;

// export const HomePage = () => {
//   const [page, setPage] = useState(0);
//   const [news, setNews] = useState<NewsCardProps[]>([]);
//   const [hasMore, setHasMore] = useState(true);

//   const { data, isFetching, error } = useGetPostsQuery({ limit: PAGE_LIMIT, skip: page * PAGE_LIMIT });

//   useEffect(() => {
//     if (!data) return;
//     const mapped = data.posts
//       .map(mapApiNewsItemToNewsCardProps)
//       .filter((item): item is NewsCardProps => item !== null);

//     if (mapped.length < PAGE_LIMIT) setHasMore(false);
//     setNews((prev) => [...prev, ...mapped]);
//   }, [data]);

//   const loadMore = useCallback(() => {
//     if (!isFetching && hasMore) {
//       setPage((p) => p + 1);
//     }
//   }, [isFetching, hasMore]);

//   return (
//     <main aria-label="Лента новостей">
//       <NewsList
//         news={news}
//         isLoading={isFetching}
//         hasMore={hasMore}
//         onLoadMore={loadMore}
//         height={window.innerHeight}
//       />
//       {error && <div>Ошибка загрузки новостей</div>}
//     </main>
//   );
// };

// export default HomePage;


// import { useState, useEffect, useCallback } from 'react';
// import { NewsList } from 'entities/news/ui/news-list';
// import type { NewsCardProps } from 'entities/news/ui/news-card/types';
// import { useGetPostsQuery } from 'shared/api/news-api';
// import { mapApiNewsItemToNewsCardProps } from 'entities/news/model/mapper';

// const PAGE_LIMIT = 30;

// export const HomePage = () => {
//   const [page, setPage] = useState(0);
//   const [news, setNews] = useState<NewsCardProps[]>([]);
//   const [hasMore, setHasMore] = useState(true);

//   const { data, isFetching, error } = useGetPostsQuery({ limit: PAGE_LIMIT, skip: page * PAGE_LIMIT });

//   // Добавляем новые новости в список, если успешно загрузились
//   useEffect(() => {
//     if (!data) return;
//     const mapped = data.posts
//       .map(mapApiNewsItemToNewsCardProps)
//       .filter((item): item is NewsCardProps => item !== null);

//     if (mapped.length < PAGE_LIMIT) setHasMore(false);
//     setNews((prev) => [...prev, ...mapped]);
//   }, [data]);

//   // Загрузить следующую страницу
//   const loadMore = useCallback(() => {
//     if (!isFetching && hasMore) {
//       setPage((p) => p + 1);
//     }
//   }, [isFetching, hasMore]);

//   return (
//     <main aria-label="Лента новостей">
//       <NewsList
//         news={news}
//         isLoading={isFetching}
//         hasMore={hasMore}
//         onLoadMore={loadMore}
//         height={window.innerHeight}       // или динамически
//       />
//       {error && <div>Ошибка загрузки новостей</div>}
//     </main>
//   );
// };



// import { useState, useEffect, useCallback } from 'react';
// import { NewsList } from 'entities/news/ui/news-list';
// import type { NewsCardProps } from 'entities/news/ui/news-card/types';

// // Пример API вызова (замени на свой)
// async function fetchNews(page: number, limit = 10): Promise<NewsCardProps[]> {
//   const response = await fetch(`https://dummyjson.com/posts?limit=${limit}&skip=${page * limit}`);
//   const data = await response.json();

//   // Маппим данные в NewsCardProps (обязательно проверь соответствие типов)
//   return data.posts.map((post: any) => ({
//     id: String(post.id),              // id должен быть string, если у тебя так в типах
//     title: post.title,
//     body: post.body,
//     tags: post.tags,
//     reactionsCount: post.reactions?.likes ?? 0,  // из твоей структуры
//     views: post.views ?? 0,
//   }));
// }

// export const HomePage = () => {
//   const [news, setNews] = useState<NewsCardProps[]>([]);
//   const [page, setPage] = useState(0);
//   const [isLoading, setIsLoading] = useState(false);
//   const [hasMore, setHasMore] = useState(true);

//   // Функция подгрузки следующей страницы
//   const loadMore = useCallback(async () => {
//     if (isLoading || !hasMore) return;

//     setIsLoading(true);
//     try {
//       const newNews = await fetchNews(page);
//       if (newNews.length === 0) {
//         setHasMore(false);
//       } else {
//         setNews((prev) => [...prev, ...newNews]);
//         setPage((prev) => prev + 1);
//       }
//     } catch (e) {
//       console.error('Ошибка загрузки новостей', e);
//       setHasMore(false);
//     } finally {
//       setIsLoading(false);
//     }
//   }, [page, isLoading, hasMore]);

//   // Начальная загрузка
//   useEffect(() => {
//     loadMore();
//   }, []); // eslint-disable-line react-hooks/exhaustive-deps

//   return (
//     <main aria-label="Лента новостей" style={{ padding: 24 }}>
//       <NewsList
//         news={news}
//         isLoading={isLoading}
//         hasMore={hasMore}
//         onLoadMore={loadMore}
//         height={600}      // или вычислить динамически
//         itemSize={160}    // высота одной карточки в px
//       />
//     </main>
//   );
// };
