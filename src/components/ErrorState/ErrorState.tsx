import React from "react";
import type { ErrorStateProps } from "@/types/components.types";
import styles from "./ErrorState.module.css";

export const ErrorState: React.FC<ErrorStateProps> = ({
  message = "Произошла ошибка",
  onRetry,
}) => {
  return (
    <div className={styles.errorContainer}>
      <div className={styles.errorIcon}>⚠️</div>
      <p className={styles.message}>{message}</p>
      {onRetry && (
        <button onClick={onRetry} className={styles.retryButton}>
          Попробовать снова
        </button>
      )}
    </div>
  );
};

