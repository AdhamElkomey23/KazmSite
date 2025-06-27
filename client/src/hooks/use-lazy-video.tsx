import { useEffect, useRef, useState } from "react";

interface UseLazyVideoOptions {
  threshold?: number;
  rootMargin?: string;
}

export function useLazyVideo(options: UseLazyVideoOptions = {}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVideoReady, setIsVideoReady] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isIntersecting, setIsIntersecting] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsIntersecting(entry.isIntersecting);
      },
      {
        threshold: options.threshold || 0.5,
        rootMargin: options.rootMargin || '0px 0px -50px 0px',
      }
    );

    observer.observe(video);

    const handleCanPlay = () => {
      setIsVideoReady(true);
      setHasError(false);
    };

    const handleError = (e: any) => {
      console.error('Video loading error:', e);
      setHasError(true);
      setIsVideoReady(false);
    };

    const handleLoadedData = () => {
      setIsVideoReady(true);
    };

    video.addEventListener('canplay', handleCanPlay);
    video.addEventListener('loadeddata', handleLoadedData);
    video.addEventListener('error', handleError);

    return () => {
      observer.unobserve(video);
      video.removeEventListener('canplay', handleCanPlay);
      video.removeEventListener('loadeddata', handleLoadedData);
      video.removeEventListener('error', handleError);
    };
  }, [options.threshold, options.rootMargin]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isIntersecting) {
      // Force load video when it comes into view
      if (video.readyState === 0 || !video.src) {
        video.load();
      }
      
      // Play video when ready
      if (isVideoReady) {
        video.play().catch((error) => {
          console.error('Video play failed:', error);
          setHasError(true);
        });
      }
    } else {
      video.pause();
    }
  }, [isIntersecting, isVideoReady]);

  return { 
    ref: videoRef, 
    isIntersecting, 
    isVideoReady,
    hasError 
  };
}
