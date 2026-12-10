# Review: country-colors

Snapshot: 1e7a0f88748e0c48f813ce798d31c5ab406cf789

1. [rule] src/pages/countries/components/TopFighters/FighterCard/FighterProfileCta.tsx:22 (colour from src/pages/UnitedStates/config/unitedStates.config.ts:7) — in light mode the United States' fighter-card "profile" link, `primary.light` derived by MUI as `lighten(#9333ea, 0.2)` = #a95cee, is 3.85:1 on the white card surface; at 0.85rem it needs 4.5:1 (the old red gave 4.84:1; Mexico's #d55151 already fails at 4.10:1, Thailand passes at 5.23:1) · open
   Fix: set the accent text tone once in src/styles/theme/createCountryTheme.ts — `primary.light` per mode (in light mode the primary itself, 5.38:1 on #fff) or a `primaryText` value in `CountryPageConfig.colorPalette`; that also clears Mexico's existing failure.
