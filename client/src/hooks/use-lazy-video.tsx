import { useEffect, useRef, useState } from "react";
import { useIntersectionObserver } from "./use-intersection-observer";

interface UseLazyVideoOptions {
  threshold?: number;
  rootMargin?: string;
}

export function useLazyVideo(options: UseLazyVideoOptions = {}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVideoReady, setIsVideoReady] = useState(false);
  const [hasError, setHasError] = useState(false);
  const { ref: observerRef, isIntersecting } = useIntersectionObserver({
    threshold: options.threshold || 0.5,
    rootMargin: options.rootMargin || '0px 0px -50px 0px',
  });

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleCanPlay = () => {
      setIsVideoReady(true);
      setHasError(false);
    };

    const handleError = () => {
      setHasError(true);
      setIsVideoReady(false);
    };

    const handleLoadedData = () => {
      setIsVideoReady(true);
    };

    video.addEventListener('canplay', handleCanPlay);
    video.addEventListener('loadeddata', handleLoadedData);
    video.addEventListener('error', handleError);

    // Start loading when intersecting
    if (isIntersecting && !video.src && video.children.length > 0) {
      video.load();
    }

    return () => {
      video.removeEventListener('canplay', handleCanPlay);
      video.removeEventListener('loadeddata', handleLoadedData);
      video.removeEventListener('error', handleError);
    };
  }, [isIntersecting]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !isVideoReady) return;

    if (isIntersecting) {
      video.play().catch((error) => {
        console.error('Video play failed:', error);
        setHasError(true);
      });
    } else {
      video.pause();
    }
  }, [isIntersecting, isVideoReady]);

  // Use callback ref to handle both video and observer refs
  const combinedRef = (node: HTMLVideoElement | null) => {
    videoRef.current = node;
    // Cast to any to avoid TypeScript readonly error
    (observerRef as any).current = node;
  };

  return { 
    ref: combinedRef, 
    isIntersecting, 
    isVideoReady,
    hasError 
  };
}
