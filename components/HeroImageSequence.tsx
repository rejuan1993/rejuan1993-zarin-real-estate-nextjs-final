'use client';

import NextImage from 'next/image';
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

interface HeroImageSequenceProps {
  totalFrames?: number;
  fallbackImage?: string;
  fps?: number;
}

const frameCache = new Map<number, HTMLImageElement>();
const START_DELAY_MS = 80;
const INITIAL_PRELOAD_FRAMES = 8;
const PRELOAD_CHUNK_SIZE = 4;
const PRELOAD_CHUNK_DELAY_MS = 220;

function frameSrc(index: number) {
  return `/hero-sequence/hero-frame (${index}).jpg`;
}

function getFrame(index: number, eager = false) {
  const cached = frameCache.get(index);
  if (cached) return cached;

  const image = new window.Image();
  image.decoding = 'async';
  image.setAttribute('fetchpriority', eager ? 'high' : 'low');
  image.src = frameSrc(index);
  frameCache.set(index, image);
  return image;
}

export default function HeroImageSequence({
  totalFrames = 328,
  fps = 30,
}: HeroImageSequenceProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const placeholderRef = useRef<HTMLImageElement | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext('2d', { alpha: false });
    if (!context) return;

    let animationFrame = 0;
    let preloadTimer = 0;
    let startTimer = 0;
    let currentFrame = 1;
    let lastTime = 0;
    let isActive = true;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const frameDuration = 1000 / fps;

    const drawFrame = (image: HTMLImageElement) => {
      if (!image.complete || !image.naturalWidth || !isActive) return false;

      if (canvas.width !== image.naturalWidth || canvas.height !== image.naturalHeight) {
        canvas.width = image.naturalWidth || 1920;
        canvas.height = image.naturalHeight || 1080;
      }

      context.drawImage(image, 0, 0);

      if (placeholderRef.current) {
        placeholderRef.current.style.opacity = '0';
      }

      return true;
    };

    const warmNextFrames = (fromFrame: number, count: number) => {
      for (let offset = 0; offset < count; offset += 1) {
        const frameIndex = ((fromFrame + offset - 1) % totalFrames) + 1;
        getFrame(frameIndex);
      }
    };

    const preloadInitialFrames = () => {
      for (let i = 1; i <= Math.min(INITIAL_PRELOAD_FRAMES, totalFrames); i += 1) {
        getFrame(i, i <= 4);
      }
    };

    const preloadFrames = (startIndex = 2) => {
      let preloadIndex = startIndex;

      const loadChunk = () => {
        if (!isActive || preloadIndex > totalFrames) return;

        for (let i = 0; i < PRELOAD_CHUNK_SIZE && preloadIndex <= totalFrames; i += 1) {
          getFrame(preloadIndex);
          preloadIndex += 1;
        }

        preloadTimer = window.setTimeout(loadChunk, PRELOAD_CHUNK_DELAY_MS);
      };

      preloadTimer = window.setTimeout(loadChunk, PRELOAD_CHUNK_DELAY_MS);
    };

    const play = (time: number) => {
      if (!isActive) return;
      if (!lastTime) lastTime = time;

      const elapsed = time - lastTime;
      if (elapsed >= frameDuration) {
        const frame = getFrame(currentFrame);

        if (drawFrame(frame)) {
          currentFrame = (currentFrame % totalFrames) + 1;
          warmNextFrames(currentFrame, 3);
          lastTime = time - (elapsed % frameDuration);
        }
      }

      animationFrame = window.requestAnimationFrame(play);
    };

    const restartSequence = () => {
      window.cancelAnimationFrame(animationFrame);
      window.clearTimeout(preloadTimer);
      window.clearTimeout(startTimer);

      currentFrame = 1;
      lastTime = 0;

      if (placeholderRef.current) {
        placeholderRef.current.style.opacity = '1';
      }

      preloadInitialFrames();

      const firstFrame = getFrame(1, true);
      if (!drawFrame(firstFrame)) {
        firstFrame.addEventListener('load', () => drawFrame(firstFrame), { once: true });
      }

      if (reduceMotion) return;

      preloadFrames(INITIAL_PRELOAD_FRAMES + 1);

      startTimer = window.setTimeout(() => {
        if (!isActive) return;
        animationFrame = window.requestAnimationFrame(play);
      }, START_DELAY_MS);
    };

    const handleVisibilityChange = () => {
      if (!document.hidden) restartSequence();
    };

    restartSequence();
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('pageshow', restartSequence);

    return () => {
      isActive = false;
      window.cancelAnimationFrame(animationFrame);
      window.clearTimeout(preloadTimer);
      window.clearTimeout(startTimer);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('pageshow', restartSequence);
    };
  }, [fps, pathname, totalFrames]);

  return (
    <>
      <canvas
        ref={canvasRef}
        id="hero-canvas"
        className="absolute inset-0 w-full h-full object-cover object-center md:object-top z-10 opacity-80"
        suppressHydrationWarning
      />

      <NextImage
        ref={placeholderRef}
        id="hero-placeholder"
        src={frameSrc(1)}
        alt="Luxury House Hero Background"
        fill
        sizes="100vw"
        className="object-cover object-center md:object-top opacity-80 z-0 transition-opacity duration-500"
        priority
        unoptimized
        suppressHydrationWarning
      />
    </>
  );
}
