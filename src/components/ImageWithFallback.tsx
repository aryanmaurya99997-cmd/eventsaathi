import { useState } from 'react';
import { AudioWaveform } from 'lucide-react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ImageWithFallback({
  src,
  alt,
  className = '',
  fallbackTitle,
}: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0A1628] via-[#13294B] to-[#1D4ED8] text-white p-4 ${className}`}
        role="img"
        aria-label={alt}
      >
        <AudioWaveform className="w-8 h-8 text-blue-300 mb-2" />
        {fallbackTitle && (
          <span className="text-xs font-medium text-blue-100 text-center line-clamp-2">
            {fallbackTitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
