import { useEffect, useMemo, useState } from 'react';
import { fetchPostsPage } from '../api/posts';
import { postCache, postsPageCache } from './cache';
import type { Post } from '../types/post';

interface UsePaginatedPostsResult {
  posts: Post[];
  totalCount: number;
  isLoading: boolean;
  errorMessage: string | null;
}

interface RequestState {
  key: string;
  posts: Post[];
  totalCount: number;
  errorMessage: string | null;
}

export const usePaginatedPosts = (
  page: number,
  limit: number,
): UsePaginatedPostsResult => {
  const cacheKey = useMemo(() => `${page}:${limit}`, [page, limit]);
  const cachedPage = postsPageCache.get(cacheKey);

  const [requestState, setRequestState] = useState<RequestState>({
    key: '',
    posts: [],
    totalCount: 0,
    errorMessage: null,
  });

  useEffect(() => {
    if (cachedPage) {
      return;
    }

    let isCancelled = false;

    const load = async (): Promise<void> => {
      try {
        const response = await fetchPostsPage(page, limit);
        postsPageCache.set(cacheKey, response);
        response.posts.forEach((post) => {
          postCache.set(post.id, post);
        });

        if (!isCancelled) {
          setRequestState({
            key: cacheKey,
            posts: response.posts,
            totalCount: response.totalCount,
            errorMessage: null,
          });
        }
      } catch (error) {
        if (!isCancelled) {
          setRequestState({
            key: cacheKey,
            posts: [],
            totalCount: 0,
            errorMessage: error instanceof Error ? error.message : 'Unknown error',
          });
        }
      }
    };

    void load();

    return () => {
      isCancelled = true;
    };
  }, [cacheKey, cachedPage, page, limit]);

  if (cachedPage) {
    return {
      posts: cachedPage.posts,
      totalCount: cachedPage.totalCount,
      isLoading: false,
      errorMessage: null,
    };
  }

  if (requestState.key === cacheKey) {
    return {
      posts: requestState.posts,
      totalCount: requestState.totalCount,
      isLoading: false,
      errorMessage: requestState.errorMessage,
    };
  }

  return {
    posts: [],
    totalCount: 0,
    isLoading: true,
    errorMessage: null,
  };
};
