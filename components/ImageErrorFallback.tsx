'use client';

import { useEffect } from 'react';

const FALLBACK_SRC = '/image-fallback.svg';

function applyFallback(image: HTMLImageElement) {
  if (image.dataset.zarinFallbackApplied === 'true') return;

  image.dataset.zarinFallbackApplied = 'true';
  image.removeAttribute('srcset');
  image.src = FALLBACK_SRC;
}

export default function ImageErrorFallback() {
  useEffect(() => {
    const handleError = (event: Event) => {
      const target = event.target;
      if (target instanceof HTMLImageElement) {
        applyFallback(target);
      }
    };

    document.addEventListener('error', handleError, true);

    document.querySelectorAll('img').forEach((image) => {
      if (image.complete && image.naturalWidth === 0) {
        applyFallback(image);
      }
    });

    return () => document.removeEventListener('error', handleError, true);
  }, []);

  return null;
}
