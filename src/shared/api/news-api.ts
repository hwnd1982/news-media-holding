import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { z } from 'zod';
import type { NewsCardProps } from 'shared/ui/news-card/types';
import { API_BASE_URL } from 'shared/config/api';

export const apiNewsItemSchema = z.object({
  id: z.number(),
  title: z.string(),
  body: z.string(),
  tags: z.array(z.string()),
  reactions: z.object({
    likes: z.number().optional().default(0),
    dislikes: z.number().optional().default(0),
  }).optional().default({ likes: 0, dislikes: 0 }),
  views: z.number().optional().default(0),
});

const responseSchema = z.object({
  posts: z.array(apiNewsItemSchema),
  total: z.number(),
});

export type ApiNewsItem = z.infer<typeof apiNewsItemSchema>;

export const newsApi = createApi({
  reducerPath: 'newsApi',
  baseQuery: fetchBaseQuery({ baseUrl: API_BASE_URL }),
  endpoints: (build) => ({
    getPosts: build.query<NewsCardProps[], { limit: number; skip: number }>({
      query: ({ limit, skip }) => `/posts?limit=${limit}&skip=${skip}`,
      transformResponse: (response: unknown) => {
        const parsed = responseSchema.parse(response);
        return parsed.posts.map((data) => ({
          id: String(data.id),
          title: data.title,
          body: data.body,
          tags: data.tags,
          reactions: {
            likes: data.reactions.likes,
            dislikes: data.reactions.dislikes,
          },
          views: data.views,
        }));
      },
    }),
  }),
});

export const { useGetPostsQuery } = newsApi;
