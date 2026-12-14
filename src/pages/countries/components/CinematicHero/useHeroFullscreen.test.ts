import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { useHeroFullscreen } from './useHeroFullscreen';

const setFullscreenElement = (element: Element | null) => {
  Object.defineProperty(document, 'fullscreenElement', {
    configurable: true,
    get: () => element,
  });
};

const setScrollY = (scrollY: number) => {
  Object.defineProperty(window, 'scrollY', { configurable: true, value: scrollY });
};

describe('useHeroFullscreen', () => {
  afterEach(() => {
    setFullscreenElement(null);
    setScrollY(0);
    document.body.style.overflow = '';
    vi.restoreAllMocks();
  });

  it('requests fullscreen on the target element when not fullscreen', () => {
    const element = document.createElement('div');
    const requestFullscreen = vi.fn().mockResolvedValue(undefined);
    element.requestFullscreen = requestFullscreen;
    setFullscreenElement(null);

    const { result } = renderHook(() => useHeroFullscreen({ current: element }));

    act(() => result.current.toggleFullscreen());

    expect(requestFullscreen).toHaveBeenCalledTimes(1);
  });

  it('exits fullscreen when an element is already fullscreen', () => {
    const element = document.createElement('div');
    const exitFullscreen = vi.fn().mockResolvedValue(undefined);
    document.exitFullscreen = exitFullscreen;
    setFullscreenElement(element);

    const { result } = renderHook(() => useHeroFullscreen({ current: element }));

    act(() => result.current.toggleFullscreen());

    expect(exitFullscreen).toHaveBeenCalledTimes(1);
  });

  it('syncs state from fullscreenchange events, including Esc exits', () => {
    const element = document.createElement('div');
    const { result } = renderHook(() => useHeroFullscreen({ current: element }));

    expect(result.current.isFullscreen).toBe(false);

    act(() => {
      setFullscreenElement(element);
      document.dispatchEvent(new Event('fullscreenchange'));
    });
    expect(result.current.isFullscreen).toBe(true);

    act(() => {
      setFullscreenElement(null);
      document.dispatchEvent(new Event('fullscreenchange'));
    });
    expect(result.current.isFullscreen).toBe(false);
  });

  it('stays false when another element is fullscreen', () => {
    const element = document.createElement('div');
    const other = document.createElement('div');
    const { result } = renderHook(() => useHeroFullscreen({ current: element }));

    act(() => {
      setFullscreenElement(other);
      document.dispatchEvent(new Event('fullscreenchange'));
    });

    expect(result.current.isFullscreen).toBe(false);
  });

  it('enters in-page fullscreen and locks body scroll when the fullscreen API is unavailable', () => {
    const element = document.createElement('div');
    setFullscreenElement(null);

    const { result } = renderHook(() => useHeroFullscreen({ current: element }));

    act(() => result.current.toggleFullscreen());

    expect(result.current.isFullscreen).toBe(true);
    expect(result.current.isInPageFullscreen).toBe(true);
    expect(document.body.style.overflow).toBe('hidden');
  });

  it('enters in-page fullscreen when the fullscreen request is rejected', async () => {
    const element = document.createElement('div');
    element.requestFullscreen = vi.fn().mockRejectedValue(new Error('denied'));

    const { result } = renderHook(() => useHeroFullscreen({ current: element }));

    await act(async () => result.current.toggleFullscreen());

    expect(result.current.isFullscreen).toBe(true);
    expect(result.current.isInPageFullscreen).toBe(true);
  });

  it('stays out of in-page fullscreen when the fullscreen request resolves', async () => {
    const element = document.createElement('div');
    element.requestFullscreen = vi.fn().mockResolvedValue(undefined);

    const { result } = renderHook(() => useHeroFullscreen({ current: element }));

    await act(async () => result.current.toggleFullscreen());

    expect(result.current.isInPageFullscreen).toBe(false);
    expect(document.body.style.overflow).toBe('');
  });

  it('leaves in-page fullscreen, restores body overflow and scrolls back to where the page was when toggled in', () => {
    const element = document.createElement('div');
    const scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
    document.body.style.overflow = 'auto';
    setScrollY(240);

    const { result } = renderHook(() => useHeroFullscreen({ current: element }));

    act(() => {
      result.current.toggleFullscreen();
      setScrollY(0);
    });
    act(() => result.current.toggleFullscreen());

    expect(result.current.isFullscreen).toBe(false);
    expect(result.current.isInPageFullscreen).toBe(false);
    expect(document.body.style.overflow).toBe('auto');
    expect(scrollTo).toHaveBeenCalledWith(0, 240);
  });

  it('restores body overflow without scrolling when unmounted in in-page fullscreen', () => {
    const element = document.createElement('div');
    const scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
    document.body.style.overflow = 'auto';
    setScrollY(240);

    const { result, unmount } = renderHook(() => useHeroFullscreen({ current: element }));

    act(() => result.current.toggleFullscreen());
    unmount();

    expect(document.body.style.overflow).toBe('auto');
    expect(scrollTo).not.toHaveBeenCalled();
  });

  it('does not throw when the target ref is empty', () => {
    const { result } = renderHook(() => useHeroFullscreen({ current: null }));

    expect(() => {
      act(() => result.current.toggleFullscreen());
    }).not.toThrow();
  });
});
