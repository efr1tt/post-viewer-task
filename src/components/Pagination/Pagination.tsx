import styles from './Pagination.module.css';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  disabled?: boolean;
}

const getVisiblePages = (currentPage: number, totalPages: number): number[] => {
  const pages = new Set<number>();

  for (let page = currentPage - 2; page <= currentPage + 2; page += 1) {
    if (page >= 1 && page <= totalPages) {
      pages.add(page);
    }
  }

  pages.add(1);
  pages.add(totalPages);

  return Array.from(pages).sort((a, b) => a - b);
};

export const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
  disabled = false,
}: PaginationProps) => {
  if (totalPages <= 1) {
    return null;
  }

  const pages = getVisiblePages(currentPage, totalPages);

  return (
    <nav className={styles.pagination} aria-label="Пагинация постов">
      <button
        type="button"
        className={styles.navButton}
        onClick={() => onPageChange(currentPage - 1)}
        disabled={disabled || currentPage === 1}
      >
        Назад
      </button>

      <ul className={styles.pageList}>
        {pages.map((page, index) => {
          const prevPage = pages[index - 1];
          const shouldShowDots = prevPage && page - prevPage > 1;

          return (
            <li key={page} className={styles.pageItem}>
              {shouldShowDots ? <span className={styles.dots}>…</span> : null}
              <button
                type="button"
                className={page === currentPage ? styles.activePage : styles.pageButton}
                onClick={() => onPageChange(page)}
                disabled={disabled}
                aria-current={page === currentPage ? 'page' : undefined}
              >
                {page}
              </button>
            </li>
          );
        })}
      </ul>

      <button
        type="button"
        className={styles.navButton}
        onClick={() => onPageChange(currentPage + 1)}
        disabled={disabled || currentPage === totalPages}
      >
        Вперёд
      </button>
    </nav>
  );
};
