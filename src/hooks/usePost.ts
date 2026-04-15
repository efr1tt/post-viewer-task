import { useEffect, useState } from 'react';
import { fetchPostById } from '../api/posts';
import { postCache } from './cache';
import type { Post } from '../types/post';

interface UsePostResult {
  post: Post | null;
  isLoading: boolean;
  errorMessage: string | null;
}

interface RequestState {
  id: number;
  post: Post | null;
  errorMessage: string | null;
}

export const usePost = (postId: number): UsePostResult => {
  const cachedPost = postCache.get(postId) ?? null;
  const [requestState, setRequestState] = useState<RequestState>({
    id: -1,
    post: null,
    errorMessage: null,
  });

  useEffect(() => {
    if (cachedPost) {
      return;
    }

    let isCancelled = false;

    const load = async (): Promise<void> => {
      try {
        const response = await fetchPostById(postId);
        postCache.set(postId, response);

        if (!isCancelled) {
          setRequestState({
            id: postId,
            post: response,
            errorMessage: null,
          });
        }
      } catch (error) {
        if (!isCancelled) {
          setRequestState({
            id: postId,
            post: null,
            errorMessage: error instanceof Error ? error.message : 'Unknown error',
          });
        }
      }
    };

    void load();

    return () => {
      isCancelled = true;
    };
  }, [cachedPost, postId]);

  if (cachedPost) {
    return {
      post: cachedPost,
      isLoading: false,
      errorMessage: null,
    };
  }

  if (requestState.id === postId) {
    return {
      post: requestState.post,
      isLoading: false,
      errorMessage: requestState.errorMessage,
    };
  }

  return {
    post: null,
    isLoading: true,
    errorMessage: null,
  };
};
