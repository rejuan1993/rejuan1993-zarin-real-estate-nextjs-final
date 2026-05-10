'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

const PLACEHOLDER_FIELD_SELECTOR = 'input[placeholder], textarea[placeholder]';
const TEXT_INPUT_TYPES = new Set([
  '',
  'email',
  'number',
  'password',
  'search',
  'tel',
  'text',
  'url'
]);

function collectMatches<T extends Element>(root: ParentNode | Element, selector: string) {
  const matches: T[] = [];

  if (root instanceof Element && root.matches(selector)) {
    matches.push(root as T);
  }

  matches.push(...Array.from(root.querySelectorAll<T>(selector)));
  return matches;
}

function runTypingText(
  baseText: string,
  updateText: (value: string) => void,
  timers: number[],
  delay = 0
) {
  if (!baseText.trim()) return;

  let index = 0;
  let interval = 0;

  const tick = () => {
    index += 1;
    updateText(`${baseText.slice(0, index)}${index < baseText.length ? '|' : ''}`);

    if (index >= baseText.length) {
      window.clearInterval(interval);
      const settleTimer = window.setTimeout(() => updateText(baseText), 180);
      timers.push(settleTimer);
    }
  };

  const startTimer = window.setTimeout(() => {
    updateText('|');
    interval = window.setInterval(tick, 48);
    timers.push(interval);
  }, delay);

  timers.push(startTimer);
}

function animateInputPlaceholder(
  field: HTMLInputElement | HTMLTextAreaElement,
  timers: number[],
  restoreFns: Array<() => void>,
  delay: number
) {
  if (field.dataset.placeholderAnimated === 'true') return;
  if (field instanceof HTMLInputElement && !TEXT_INPUT_TYPES.has(field.type)) return;

  const original = field.dataset.placeholderText || field.getAttribute('placeholder') || '';
  if (!original.trim()) return;

  field.dataset.placeholderText = original;
  field.dataset.placeholderAnimated = 'true';

  runTypingText(
    original,
    (value) => {
      if (!document.body.contains(field)) return;
      field.setAttribute('placeholder', field.value ? original : value);
    },
    timers,
    delay
  );

  restoreFns.push(() => {
    field.setAttribute('placeholder', original);
    delete field.dataset.placeholderAnimated;
  });
}

function isVisibleField(field: Element) {
  return field.getClientRects().length > 0;
}

function scheduleIdle(callback: () => void, timeout = 2200) {
  const idleWindow = window as Window & {
    requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
  };

  if (idleWindow.requestIdleCallback) {
    return idleWindow.requestIdleCallback(callback, { timeout });
  }

  return window.setTimeout(callback, timeout);
}

function cancelIdle(handle: number) {
  const idleWindow = window as Window & {
    cancelIdleCallback?: (handle: number) => void;
  };

  if (idleWindow.cancelIdleCallback) {
    idleWindow.cancelIdleCallback(handle);
    return;
  }

  window.clearTimeout(handle);
}

function scheduleAfterLoad(callback: () => void) {
  if (document.readyState === 'complete') {
    return window.setTimeout(callback, 900);
  }

  const loadTimer = window.setTimeout(callback, 3200);
  window.addEventListener('load', callback, { once: true });
  return loadTimer;
}

export default function SiteMotionLayer() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname !== '/') return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    const timers: number[] = [];
    const restoreFns: Array<() => void> = [];
    let isCancelled = false;
    let idleHandle = 0;
    let loadTimer = 0;
    let hasScheduled = false;

    const enhance = (root: ParentNode | Element = document) => {
      collectMatches<HTMLInputElement | HTMLTextAreaElement>(root, PLACEHOLDER_FIELD_SELECTOR)
        .filter(isVisibleField)
        .slice(0, 4)
        .forEach((field, index) => {
          animateInputPlaceholder(field, timers, restoreFns, index * 90);
        });
    };

    const runWhenIdle = () => {
      if (isCancelled || hasScheduled) return;
      hasScheduled = true;

      idleHandle = scheduleIdle(() => {
        if (!isCancelled) enhance(document);
      });
    };

    loadTimer = scheduleAfterLoad(runWhenIdle);

    return () => {
      isCancelled = true;
      window.clearTimeout(loadTimer);
      window.removeEventListener('load', runWhenIdle);
      if (idleHandle) cancelIdle(idleHandle);
      timers.forEach((timer) => {
        window.clearInterval(timer);
        window.clearTimeout(timer);
      });
      restoreFns.forEach((restore) => restore());
    };
  }, [pathname]);

  return null;
}
