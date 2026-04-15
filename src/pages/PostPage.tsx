import { usePost } from '../hooks/usePost';
import styles from './PostPage.module.css';

interface PostPageProps {
  postId: number;
  fromPage: number;
  onBack: (page: number) => void;
}

export const PostPage = ({ postId, fromPage, onBack }: PostPageProps) => {
  const { post, isLoading, errorMessage } = usePost(postId);

  return (
    <main className={styles.wrapper}>
      <button className={styles.backButton} type="button" onClick={() => onBack(fromPage)}>
        Назад к странице {fromPage}
      </button>

      {isLoading ? <div className={styles.message}>Загрузка...</div> : null}
      {errorMessage ? <div className={styles.error}>Ошибка загрузки: {errorMessage}</div> : null}

      {post ? (
        <article className={styles.article}>
          <p className={styles.meta}>Пост #{post.id}</p>
          <h1 className={styles.title}>{post.title}</h1>
          <p className={styles.body}>{post.body}</p>
        </article>
      ) : null}
    </main>
  );
};
