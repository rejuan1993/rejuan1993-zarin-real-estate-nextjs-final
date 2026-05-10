'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

function shouldTrackNavigation(anchor: HTMLAnchorElement) {
  if (anchor.target && anchor.target !== '_self') return false;
  if (anchor.hasAttribute('download')) return false;

  const url = new URL(anchor.href, window.location.href);
  if (url.origin !== window.location.origin) return false;

  const current = new URL(window.location.href);
  if (url.pathname === current.pathname && url.search === current.search) return false;

  return true;
}

export default function RouteLoadingIndicator() {
  const pathname = usePathname();
  const [isLoading, setIsLoading] = useState(false);
  const fallbackTimer = useRef<number | null>(null);
  const showDelayTimer = useRef<number | null>(null);

  useEffect(() => {
    if (showDelayTimer.current) window.clearTimeout(showDelayTimer.current);
    if (fallbackTimer.current) window.clearTimeout(fallbackTimer.current);

    const finish = window.setTimeout(() => setIsLoading(false), 120);
    return () => window.clearTimeout(finish);
  }, [pathname]);

  useEffect(() => {
    const startLoading = () => {
      if (showDelayTimer.current) window.clearTimeout(showDelayTimer.current);
      if (fallbackTimer.current) window.clearTimeout(fallbackTimer.current);

      showDelayTimer.current = window.setTimeout(() => setIsLoading(true), 140);
      fallbackTimer.current = window.setTimeout(() => setIsLoading(false), 3200);
    };

    const handleClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }

      const target = event.target;
      if (!(target instanceof Element)) return;

      const anchor = target.closest<HTMLAnchorElement>('a[href]');
      if (!anchor || !shouldTrackNavigation(anchor)) return;

      startLoading();
    };

    document.addEventListener('click', handleClick, true);

    return () => {
      document.removeEventListener('click', handleClick, true);
      if (showDelayTimer.current) window.clearTimeout(showDelayTimer.current);
      if (fallbackTimer.current) window.clearTimeout(fallbackTimer.current);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className={`fixed left-0 right-0 top-0 z-[100] h-1 pointer-events-none overflow-hidden transition-opacity duration-300 ${
        isLoading ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div className={`route-loading-bar h-full w-full origin-left bg-gradient-to-r from-brand-green via-emerald-400 to-brand-green shadow-[0_0_24px_rgba(140,198,63,0.55)] ${
        isLoading ? 'route-loading-bar-active' : ''
      }`} />
    </div>
  );
}
