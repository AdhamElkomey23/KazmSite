interface SimpleVideoProps {
  src: string;
  fallbackImage: string;
  className?: string;
  children?: React.ReactNode;
}

export function SimpleVideo({ src, fallbackImage, className = "", children }: SimpleVideoProps) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Fallback background image - always visible */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: `url(${fallbackImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      />
      
      {/* Video element - starts transparent, becomes visible when playing */}
      <video
        className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-1000"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        src={src}
        onError={(e) => {
          console.log('Video failed to load:', src);
          // Keep video hidden on error
          e.currentTarget.style.opacity = '0';
        }}
        onCanPlay={(e) => {
          console.log('Video ready to play:', src);
          e.currentTarget.style.opacity = '1';
        }}
        onPlaying={(e) => {
          console.log('Video is playing:', src);
          e.currentTarget.style.opacity = '1';
        }}
      />

      {children}
    </div>
  );
}