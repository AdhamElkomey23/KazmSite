import { useEffect, useRef } from "react";
import { useIntersectionObserver } from "./use-intersection-observer";

interface UseLazyVideoOptions {
  threshold?: number;
  rootMargin?: string;
}

export function useLazyVideo(options: UseLazyVideoOptions = {}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const { ref: observerRef, isIntersecting } = useIntersectionObserver({
    threshold: options.threshold || 0.5,
    rootMargin: options.rootMargin || '0px 0px -50px 0px',
  });

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isIntersecting) {
      video.play().catch(console.error);
    } else {
      video.pause();
    }
  }, [isIntersecting]);

  // Combine refs
  const combinedRef = (node: HTMLVideoElement | null) => {
    videoRef.current = node;
    if (observerRef.current !== node) {
      (observerRef as any).current = node;
    }
  };

  return { ref: combinedRef, isIntersecting };
}
