import { useEffect, useRef, useState } from 'react';

interface SimpleVideoProps {
  src: string;
  fallbackImage: string;
  className?: string;
  children?: React.ReactNode;
}

export function SimpleVideo({ src, fallbackImage, className = "", children }: SimpleVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [showVideo, setShowVideo] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleCanPlay = () => {
      setShowVideo(true);
      setHasError(false);
      video.play().catch(() => {
        setHasError(true);
        setShowVideo(false);
      });
    };

    const handleError = () => {
      setHasError(true);
      setShowVideo(false);
    };

    video.addEventListener('canplay', handleCanPlay);
    video.addEventListener('error', handleError);

    // Force load the video
    video.load();

    return () => {
      video.removeEventListener('canplay', handleCanPlay);
      video.removeEventListener('error', handleError);
    };
  }, []);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Background image - always visible until video is ready */}
      <div 
        className={`absolute inset-0 bg-cover bg-center ${showVideo ? 'opacity-0' : 'opacity-100'} transition-opacity duration-1000`}
        style={{ backgroundImage: `url(${fallbackImage})` }}
      />
      
      {/* Video element */}
      <video
        ref={videoRef}
        className={`absolute inset-0 w-full h-full object-cover ${showVideo ? 'opacity-100' : 'opacity-0'} transition-opacity duration-1000`}
        muted
        loop
        playsInline
        preload="auto"
        src={src}
      />

      {children}
    </div>
  );
}