interface SimpleVideoProps {
  src: string;
  fallbackImage: string;
  className?: string;
  children?: React.ReactNode;
}

export function SimpleVideo({ src, fallbackImage, className = "", children }: SimpleVideoProps) {
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ zIndex: 1 }}>
      {/* Video element - load immediately with no poster */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        controls={false}
        src={src}
        style={{ 
          backgroundColor: '#0d4a4f',
          zIndex: 1
        }}
        onLoadedMetadata={(e) => {
          console.log('Video metadata loaded:', src);
          // Ensure video starts playing as soon as metadata is loaded
          const playPromise = e.currentTarget.play();
          if (playPromise !== undefined) {
            playPromise.catch(() => {
              console.log('Autoplay failed for:', src);
            });
          }
        }}
        onCanPlay={() => {
          console.log('Video can play:', src);
        }}
        onPlay={() => {
          console.log('Video started playing:', src);
        }}
        onLoadedData={() => {
          console.log('Video data loaded:', src);
        }}
        onError={(e) => {
          console.log('Video failed to load:', src, e);
        }}
      />

      <div style={{ position: 'relative', zIndex: 10 }}>
        {children}
      </div>
    </div>
  );
}