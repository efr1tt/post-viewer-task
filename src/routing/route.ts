export type Route =
  | {
      name: 'posts';
      page: number;
    }
  | {
      name: 'post';
      postId: number;
      fromPage: number;
    };

const parsePositiveNumber = (value: string | null, fallback: number): number => {
  const parsed = Number(value);

  if (!Number.isInteger(parsed) || parsed < 1) {
    return fallback;
  }

  return parsed;
};

export const parseRoute = (location: Location): Route => {
  const searchParams = new URLSearchParams(location.search);
  const postPathMatch = location.pathname.match(/^\/posts\/(\d+)$/);

  if (postPathMatch) {
    return {
      name: 'post',
      postId: Number(postPathMatch[1]),
      fromPage: parsePositiveNumber(searchParams.get('from'), 1),
    };
  }

  return {
    name: 'posts',
    page: parsePositiveNumber(searchParams.get('page'), 1),
  };
};

export const buildPostsUrl = (page: number): string => {
  const query = new URLSearchParams({ page: String(page) });
  return `/?${query.toString()}`;
};

export const buildPostUrl = (postId: number, fromPage: number): string => {
  const query = new URLSearchParams({ from: String(fromPage) });
  return `/posts/${postId}?${query.toString()}`;
};
