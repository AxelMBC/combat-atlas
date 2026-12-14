import type { MainEvent } from '@/types/fightEvent.types';

export interface CountryStats {
  fightsCount: number;
  cities: string[];
  disciplines: string[];
}

export interface CinematicHeroProps {
  video: MainEvent | null;
  countryName: string;
  stats: CountryStats;
  autoplayAllowed: boolean;
  isLoaderCovering: boolean;
  onReady: () => void;
  onPlaybackStart: (video: MainEvent) => void;
}

export interface UseHeroFullscreenResult {
  isFullscreen: boolean;
  isInPageFullscreen: boolean;
  toggleFullscreen: () => void;
}

export interface LockableScreenOrientation extends ScreenOrientation {
  lock: (orientation: 'landscape' | 'portrait' | 'natural' | 'any') => Promise<void>;
}
