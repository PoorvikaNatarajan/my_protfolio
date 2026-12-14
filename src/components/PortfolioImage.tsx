import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface PortfolioImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function PortfolioImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'Artwork Preview',
}: PortfolioImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F5EBDD] via-[#E5E5E5] to-[#F5EBDD] text-[#702C42] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <ImageIcon className="w-8 h-8 mb-2 opacity-75" aria-hidden="true" />
        <span className="font-display text-lg font-semibold text-[#392B2B]">
          {fallbackLabel}
        </span>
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
