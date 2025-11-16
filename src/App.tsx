// src/App.tsx
import { lazy, Suspense } from "react";
import type { BestsellerList } from "@/types/books.types";
import { useGetBooksQuery } from "@store/slices/bookSlice";
import { LoadingState } from "@components/LoadingState/LoadingState";
import { ErrorState } from "@components/ErrorState/ErrorState";
import { AppHeader } from "@components/AppHeader/AppHeader";
import "./App.css";

const BookList = lazy(() => import("@components/BookList/BookList"));

const App = () => {
  const { data, error, isLoading, refetch } = useGetBooksQuery("");

  if (isLoading) return <LoadingState message="Загрузка данных..." />;
  if (error)
    return (
      <ErrorState
        message="Ошибка загрузки данных"
        onRetry={() => refetch()}
      />
    );

  return (
    <div className="app-container">
      <AppHeader publishedDate={data?.results.published_date} />

      <main>
        <Suspense fallback={<LoadingState message="Загрузка списка книг..." />}>
          {data?.results?.lists?.map((list: BestsellerList) => (
            <BookList key={list.list_id} list={list} />
          ))}
        </Suspense>
      </main>
    </div>
  );
};

export default App;
