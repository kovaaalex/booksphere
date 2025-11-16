// src/components/LazyLoadTrigger.tsx
import { useEffect, useRef, useCallback } from "react";
import type { LazyLoadTriggerProps } from "@/types/components.types";

export const LazyLoadTrigger: React.FC<LazyLoadTriggerProps> = ({
  onVisible,
  disabled = false,
  rootMargin = "100px",
  threshold = 0.1,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  const handleIntersection = useCallback(
    (entries: IntersectionObserverEntry[]) => {
      if (entries[0]?.isIntersecting && !disabled) {
        onVisible();
      }
    },
    [onVisible, disabled]
  );

  useEffect(() => {
    if (disabled || !ref.current) return;

    observerRef.current = new IntersectionObserver(handleIntersection, {
      rootMargin,
      threshold,
    });

    observerRef.current.observe(ref.current);

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [handleIntersection, disabled, rootMargin, threshold]);

  return <div ref={ref} style={{ height: 1, width: "100%" }} aria-hidden="true" />;
};
