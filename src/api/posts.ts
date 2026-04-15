import type { Post } from '../types/post';

const BASE_URL = 'https://jsonplaceholder.typicode.com';

export interface PostsPageResponse {
  posts: Post[];
  totalCount: number;
}

const fetchJson = async <T>(url: string): Promise<{ data: T; response: Response }> => {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  const data = (await response.json()) as T;
  return { data, response };
};

export const fetchPostsPage = async (
  page: number,
  limit: number,
): Promise<PostsPageResponse> => {
  const query = new URLSearchParams({
    _limit: String(limit),
    _page: String(page),
  });

  const { data, response } = await fetchJson<Post[]>(`${BASE_URL}/posts?${query.toString()}`);
  const totalCountHeader = response.headers.get('x-total-count');
  const totalCount = totalCountHeader ? Number(totalCountHeader) : data.length;

  return {
    posts: data,
    totalCount: Number.isNaN(totalCount) ? data.length : totalCount,
  };
};

export const fetchPostById = async (id: number): Promise<Post> => {
  const { data } = await fetchJson<Post>(`${BASE_URL}/posts/${id}`);
  return data;
};
