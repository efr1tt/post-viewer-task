import type { Post } from '../../types/post';
import styles from './PostCard.module.css';

interface PostCardProps {
  post: Post;
  onOpen: (postId: number) => void;
}

export const PostCard = ({ post, onOpen }: PostCardProps) => {
  return (
    <article className={styles.card}>
      <h2 className={styles.title}>{post.title}</h2>
      <p className={styles.body}>{post.body}</p>
      <button
        className={styles.button}
        type="button"
        onClick={() => onOpen(post.id)}
      >
        Читать полностью
      </button>
    </article>
  );
};
