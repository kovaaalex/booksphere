import type { ReactNode } from "react";

export interface LazyLoadTriggerProps {
  onVisible: () => void;
  disabled?: boolean;
  rootMargin?: string;
  threshold?: number;
}

export interface AppHeaderProps {
  publishedDate?: string;
}

export interface LoadingStateProps {
  message?: string;
}

export interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
}

export interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
}

export interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

