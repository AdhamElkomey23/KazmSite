interface SimpleVideoProps {
  src: string;
  fallbackImage: string;
  className?: string;
  children?: React.ReactNode;
}

export function SimpleVideo({ src, fallbackImage, className = "", children }: SimpleVideoProps) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Video element - load immediately with no poster */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        controls={false}
        src={src}
        style={{ backgroundColor: '#0d4a4f' }}
        onLoadedMetadata={(e) => {
          // Ensure video starts playing as soon as metadata is loaded
          e.currentTarget.play().catch(() => {
            console.log('Autoplay failed for:', src);
          });
        }}
        onError={() => {
          console.log('Video failed to load:', src);
        }}
      />

      {children}
    </div>
  );
}