import React from "react";
import type { LoadingStateProps } from "@/types/components.types";
import styles from "./LoadingState.module.css";

export const LoadingState: React.FC<LoadingStateProps> = ({
  message = "Загрузка...",
}) => {
  return (
    <div className={styles.loadingContainer}>
      <div className={styles.spinner} />
      <p className={styles.message}>{message}</p>
    </div>
  );
};

