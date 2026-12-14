import type { RefObject } from 'react';
import type { LockableScreenOrientation, UseHeroFullscreenResult } from './CinematicHero.types';

import { useCallback, useEffect, useRef, useState } from 'react';

const getOrientation = (): LockableScreenOrientation | undefined =>
  typeof screen !== 'undefined'
    ? (screen.orientation as LockableScreenOrientation | undefined)
    : undefined;

const lockLandscape = () => {
  const orientation = getOrientation();
  if (!orientation || typeof orientation.lock !== 'function') return;
  orientation.lock('landscape').catch(() => {});
};

const unlockOrientation = () => {
  const orientation = getOrientation();
  if (!orientation || typeof orientation.unlock !== 'function') return;
  try {
    orientation.unlock();
  } catch {
    /* unsupported or not locked */
  }
};

const canRequestNativeFullscreen = (element: HTMLElement) =>
  typeof element.requestFullscreen === 'function' && document.fullscreenEnabled !== false;

export const useHeroFullscreen = (
  targetRef: RefObject<HTMLElement | null>,
): UseHeroFullscreenResult => {
  const [isNativeFullscreen, setIsNativeFullscreen] = useState(false);
  const [isInPageFullscreen, setIsInPageFullscreen] = useState(false);
  const isLeavingInPageRef = useRef(false);
  const scrollYBeforeInPageRef = useRef(0);

  useEffect(() => {
    const sync = () => {
      setIsNativeFullscreen(
        targetRef.current !== null && document.fullscreenElement === targetRef.current,
      );
      if (!document.fullscreenElement) unlockOrientation();
    };
    document.addEventListener('fullscreenchange', sync);
    return () => document.removeEventListener('fullscreenchange', sync);
  }, [targetRef]);

  useEffect(() => {
    if (!isInPageFullscreen) return;
    const { body } = document;
    const overflowBeforeInPage = body.style.overflow;
    body.style.overflow = 'hidden';
    return () => {
      body.style.overflow = overflowBeforeInPage;
      if (!isLeavingInPageRef.current) return;
      isLeavingInPageRef.current = false;
      window.scrollTo(0, scrollYBeforeInPageRef.current);
    };
  }, [isInPageFullscreen]);

  const toggleFullscreen = useCallback(() => {
    if (isInPageFullscreen) {
      isLeavingInPageRef.current = true;
      setIsInPageFullscreen(false);
      return;
    }
    if (document.fullscreenElement) {
      unlockOrientation();
      document.exitFullscreen()?.catch(() => {});
      return;
    }
    const element = targetRef.current;
    if (!element) return;
    const enterInPage = () => {
      scrollYBeforeInPageRef.current = window.scrollY;
      setIsInPageFullscreen(true);
    };
    if (!canRequestNativeFullscreen(element)) {
      enterInPage();
      return;
    }
    try {
      element.requestFullscreen()?.then(lockLandscape, enterInPage);
    } catch {
      enterInPage();
    }
  }, [targetRef, isInPageFullscreen]);

  return {
    isFullscreen: isNativeFullscreen || isInPageFullscreen,
    isInPageFullscreen,
    toggleFullscreen,
  };
};
