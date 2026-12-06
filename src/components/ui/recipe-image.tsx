'use client';

import Image from 'next/image';
import { useState } from 'react';

interface RecipeImageProps {
  src?: string | null;
  alt: string;
  className?: string;
  sizes?: string;
  loading?: 'eager' | 'lazy';
}

export function RecipeImage({
  src,
  alt,
  className,
  sizes = '100vw',
  loading = 'lazy',
}: RecipeImageProps) {
  const [hasError, setHasError] = useState(false);

  const imageSrc = src && !hasError ? src : '/images/recipe-placeholder.svg';

  return (
    <div className={`relative overflow-hidden ${className ?? ''}`}>
      <Image
        src={imageSrc}
        alt={alt}
        fill
        unoptimized
        sizes={sizes}
        loading={loading}
        className="object-cover"
        onError={() => setHasError(true)}
      />
    </div>
  );
}
