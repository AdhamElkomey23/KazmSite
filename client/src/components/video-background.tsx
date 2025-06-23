import { useLazyVideo } from "@/hooks/use-lazy-video";

interface VideoBackgroundProps {
  webmSrc: string;
  mp4Src: string;
  posterSrc: string;
  className?: string;
  children?: React.ReactNode;
}

export function VideoBackground({ 
  webmSrc, 
  mp4Src, 
  posterSrc, 
  className = "", 
  children 
}: VideoBackgroundProps) {
  const { ref } = useLazyVideo();

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <video
        ref={ref}
        className="absolute inset-0 w-full h-full object-cover"
        preload="none"
        muted
        loop
        playsInline
        poster={posterSrc}
      >
        <source src={webmSrc} type="video/webm" />
        <source src={mp4Src} type="video/mp4" />
        Your browser doesn't support HTML5 video.
      </video>
      {children}
    </div>
  );
}
