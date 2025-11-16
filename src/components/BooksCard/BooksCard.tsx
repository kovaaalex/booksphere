import React, { memo } from 'react';
import type { BookCardProps } from '@/types/books.types';
import styles from './BooksCard.module.css';

const BookCardComponent: React.FC<BookCardProps> = ({ book }) => {
  const buyLinks = book.buy_links?.slice(0, 3) || [];

  return (
    <div className={styles.bookCard}>
      <img
        src={book.book_image}
        alt={`${book.title} by ${book.author}`}
        className={styles.bookImage}
        loading="lazy"
        decoding="async"
      />
      <div className={styles.bookInfo}>
        <h3 className={styles.bookTitle}>
          {book.rank}. {book.title} — {book.author}
        </h3>
        {book.description && (
          <p className={styles.bookDescription}>
            {book.description}
          </p>
        )}
        <div className={styles.bookMeta}>
          <span>Weeks on list: {book.weeks_on_list}</span>
          {book.rank_last_week > 0 && (
            <span className={styles.lastWeek}>
              Last week: #{book.rank_last_week}
            </span>
          )}
        </div>
        {buyLinks.length > 0 && (
          <div className={styles.buyLinks}>
            {buyLinks.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.buyLink}
              >
                {link.name}
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export const BookCard = memo(BookCardComponent);