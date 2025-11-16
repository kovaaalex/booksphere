// src/components/BookList/BookList.tsx
import React, { useState, useCallback, useMemo } from "react";
import type { BookListProps } from "@/types/books.types";
import { BookCard } from "@components/BooksCard/BooksCard";
import { LazyLoadTrigger } from "@components/LazyLoadTrigger";
import { ITEMS_PER_PAGE } from "@const/pagination";
import styles from "./BookList.module.css";

const BookList: React.FC<BookListProps> = ({ list }) => {
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);

  const handleLoadMore = useCallback(() => {
    setVisibleCount(prev => Math.min(prev + ITEMS_PER_PAGE, list.books.length));
  }, [list.books.length]);

  const visibleBooks = useMemo(
    () => list.books.slice(0, visibleCount),
    [list.books, visibleCount]
  );

  const hasMore = visibleCount < list.books.length;

  return (
    <section className={styles.bookList}>
      <h2 className={styles.listTitle}>{list.display_name}</h2>

      <div className={styles.booksContainer}>
        {visibleBooks.map((book) => (
          <BookCard key={book.primary_isbn13} book={book} />
        ))}
      </div>

      {hasMore && (
        <LazyLoadTrigger onVisible={handleLoadMore} />
      )}
    </section>
  );
};

export default BookList;
