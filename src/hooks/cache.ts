import type { Post } from '../types/post';

export interface PostsPageCacheValue {
  posts: Post[];
  totalCount: number;
}

export const postsPageCache = new Map<string, PostsPageCacheValue>();
export const postCache = new Map<number, Post>();
