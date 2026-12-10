import type { LandingStageProps } from './LandingStage.types';

import { Box } from '@mui/material';
import { alpha, useTheme } from '@mui/material/styles';

import { useTranslation } from '@/i18n';
import StagePortrait from '@/pages/Landing/StagePortrait';
import { formatCoordinates } from '@/pages/Landing/formatCoordinates';

const GLOW_OPACITY = { dark: 0.3, light: 0.18 } as const;
const GLOW_CROSSFADE = 'opacity 0.4s ease';
const PHONE_CAPTION_HEIGHT = '2.75rem';
const PHONE_CAPTION_GAP = '0.5rem';
const PHONE_STAGE_PADDING = '0.75rem';
const PHONE_GLOBE_MIN_SIZE = '180px';
const GLOBE_SIZE = {
  xs: `min(88cqw, 100cqh - ${PHONE_CAPTION_HEIGHT} - ${PHONE_CAPTION_GAP})`,
  md: 'min(88cqw, 82svh)',
};
const PHONE_STAGE_MIN_HEIGHT = `calc(${PHONE_GLOBE_MIN_SIZE} + ${PHONE_CAPTION_HEIGHT} + ${PHONE_CAPTION_GAP} + 2 * ${PHONE_STAGE_PADDING})`;

const LandingStage = ({ entries, selectedEntry, children }: LandingStageProps) => {
  const { t } = useTranslation();
  const { mode } = useTheme().palette;

  const coordinates = formatCoordinates(selectedEntry.center, {
    north: t('landing.hemisphere.north'),
    south: t('landing.hemisphere.south'),
    east: t('landing.hemisphere.east'),
    west: t('landing.hemisphere.west'),
  });

  return (
    <Box
      aria-hidden
      sx={{
        gridArea: 'stage',
        position: 'relative',
        display: 'grid',
        placeItems: 'center',
        gridTemplateRows: { xs: `auto minmax(${PHONE_CAPTION_HEIGHT}, auto)`, md: 'none' },
        alignContent: { xs: 'center', md: 'normal' },
        rowGap: { xs: PHONE_CAPTION_GAP, md: 0 },
        containerType: { xs: 'size', md: 'inline-size' },
        minHeight: { xs: PHONE_STAGE_MIN_HEIGHT, md: '100dvh' },
        py: { xs: PHONE_STAGE_PADDING, md: 0 },
      }}
    >
      {entries.map(({ slug, accentColor }) => (
        <Box
          key={slug}
          sx={{
            position: 'absolute',
            inset: '-20%',
            background: `radial-gradient(closest-side, ${accentColor} 0%, ${alpha(accentColor, 0.25)} 55%, transparent 100%)`,
            opacity: slug === selectedEntry.slug ? GLOW_OPACITY[mode] : 0,
            transition: GLOW_CROSSFADE,
            pointerEvents: 'none',
          }}
        />
      ))}

      <StagePortrait
        entries={entries}
        selectedSlug={selectedEntry.slug}
        coordinates={coordinates}
      />

      <Box sx={{ position: 'relative', width: GLOBE_SIZE, height: GLOBE_SIZE }}>{children}</Box>
    </Box>
  );
};

export default LandingStage;
