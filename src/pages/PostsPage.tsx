import { POSTS_PER_PAGE } from '../constants/pagination';
import { Pagination } from '../components/Pagination/Pagination';
import { PostCard } from '../components/PostCard/PostCard';
import { usePaginatedPosts } from '../hooks/usePaginatedPosts';
import styles from './PostsPage.module.css';

interface PostsPageProps {
  page: number;
  onPageChange: (page: number) => void;
  onOpenPost: (postId: number) => void;
}

export const PostsPage = ({
  page,
  onPageChange,
  onOpenPost,
}: PostsPageProps) => {
  const { posts, totalCount, isLoading, errorMessage } = usePaginatedPosts(
    page,
    POSTS_PER_PAGE,
  );

  const totalPages = Math.max(1, Math.ceil(totalCount / POSTS_PER_PAGE));

  return (
    <main className={styles.wrapper}>
      <header className={styles.header}>
        <h1 className={styles.title}>Лента постов</h1>
      </header>

      {errorMessage ? (
        <div className={styles.messageError}>
          Ошибка загрузки: {errorMessage}
        </div>
      ) : null}

      {isLoading ? <div className={styles.message}>Загрузка...</div> : null}

      {!isLoading && !errorMessage ? (
        <section className={styles.grid}>
          {posts.map((post) => (
            <PostCard key={post.id} post={post} onOpen={onOpenPost} />
          ))}
        </section>
      ) : null}

      <footer className={styles.footer}>
        <Pagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={onPageChange}
          disabled={isLoading}
        />
      </footer>
    </main>
  );
};
