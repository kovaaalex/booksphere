import React from "react";
import type { AppHeaderProps } from "@/types/components.types";
import styles from "./AppHeader.module.css";

export const AppHeader: React.FC<AppHeaderProps> = ({ publishedDate }) => {
  const formattedDate = publishedDate
    ? new Date(publishedDate).toLocaleDateString("ru-RU", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : null;

  return (
    <header className={styles.header}>
      <h1 className={styles.title}>NYT Bestsellers</h1>
      {formattedDate && (
        <p className={styles.date}>Опубликовано: {formattedDate}</p>
      )}
    </header>
  );
};

