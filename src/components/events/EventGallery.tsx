'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ImageAsset } from '@/types';

interface EventGalleryProps {
  images: ImageAsset[];
}

export function EventGallery({ images }: EventGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  if (!images || images.length === 0) return null;

  const selected = images[selectedIndex];

  return (
    <div className="space-y-3">
      {/* Main image */}
      <div className="relative h-64 sm:h-80 rounded-lg overflow-hidden">
        <Image
          src={selected.url}
          alt={`Gallery image ${selectedIndex + 1}`}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-2">
          {images.map((image, index) => (
            <button
              key={image.id}
              onClick={() => setSelectedIndex(index)}
              className={`
                relative shrink-0 w-20 h-16 rounded overflow-hidden border-2 transition-all
                ${index === selectedIndex ? 'border-primary' : 'border-transparent opacity-70 hover:opacity-100'}
              `}
            >
              <Image
                src={image.thumbnail_url || image.url}
                alt={`Thumbnail ${index + 1}`}
                fill
                className="object-cover"
                sizes="80px"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
