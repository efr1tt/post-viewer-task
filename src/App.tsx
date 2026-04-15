import { useCallback } from 'react';
import { useRoute } from './hooks/useRoute';
import { PostPage } from './pages/PostPage';
import { PostsPage } from './pages/PostsPage';
import { buildPostUrl, buildPostsUrl } from './routing/route';

function App() {
  const { route, navigate } = useRoute();

  const handlePageChange = useCallback(
    (page: number) => {
      navigate(buildPostsUrl(page));
    },
    [navigate],
  );

  const handleOpenPost = useCallback(
    (postId: number) => {
      if (route.name !== 'posts') {
        return;
      }

      navigate(buildPostUrl(postId, route.page));
    },
    [navigate, route],
  );

  const handleBack = useCallback(
    (page: number) => {
      navigate(buildPostsUrl(page));
    },
    [navigate],
  );

  if (route.name === 'post') {
    return (
      <PostPage
        postId={route.postId}
        fromPage={route.fromPage}
        onBack={handleBack}
      />
    );
  }

  return (
    <PostsPage
      page={route.page}
      onPageChange={handlePageChange}
      onOpenPost={handleOpenPost}
    />
  );
}

export default App;
