## MODIFIED Requirements

### Requirement: Phone layout keeps the bill within reach
On viewports narrower than the `md` breakpoint, the landing SHALL place the globe above the bill with the stage caption directly below the globe and clear of it, size the globe to the height that the masthead, the caption and the bill leave free, up to 88% of the viewport width and no smaller than 180 px, and give each country link a touch target at least 44 px tall. On wider viewports the bill SHALL sit beside the globe in a column 28% of the viewport wide, never narrower than 400 px, and the globe's stage SHALL fill the rest of the width.

#### Scenario: Current registry on a phone
- **WHEN** the landing is opened at 390×844, 390×664 or 375×667
- **THEN** the "Combat Atlas" eyebrow, the globe, the stage caption, all three country links and the spin control are visible without scrolling

#### Scenario: Caption clear of the globe
- **WHEN** Thailand is selected on a phone between 360 and 430 px wide, at any height
- **THEN** "Saenchai" and "15.0° N · 101.0° E" sit below the globe's outline and no part of the globe is drawn over them

#### Scenario: Tall phone
- **WHEN** the landing is opened at 430×932
- **THEN** the globe is 88% of the viewport width and the globe with its caption is centered between the masthead and the bill

#### Scenario: Wide desktop viewport
- **WHEN** the landing is opened at 1920×1080 or 1366×768, in Spanish or in English
- **THEN** the bill's column is no wider than 30% of the viewport, every country name fits its row, and the globe's stage spans the remaining width

#### Scenario: Narrow desktop with fight counts
- **WHEN** the landing is opened at 900×700 in English and every row shows a three-digit "to watch" count
- **THEN** no discipline line runs into the selected row's enter cue

#### Scenario: Short desktop viewport
- **WHEN** the landing is opened at 1366×600
- **THEN** no country name overflows its row and every link and the spin control can be reached

### Requirement: Landing text stays legible
The landing SHALL set text smaller than 20 px in the body font and the headline font only at 20 px or larger, except the spin control's label, which SHALL be set in the headline font at 16 px or larger; it SHALL give headline-font capitals no more than 0.12 em of letter spacing, exempt only the Combat Atlas wordmark from these rules, and SHALL NOT draw text that carries information in a country's accent color, which is kept for the globe, glow, portrait, walkout and the decorative bout number.

#### Scenario: Spin control label
- **WHEN** the landing renders at any width
- **THEN** "Gira el mundo" is set in the headline font at 16 px or larger with at most 0.12 em letter spacing, is not skewed, and its control is at least 44 px tall

#### Scenario: Small labels
- **WHEN** the landing renders
- **THEN** the discipline lines, the enter cue, the fighter caption, the coordinates and the site credit are set in the body font

#### Scenario: Blue accent
- **WHEN** the United States, whose accent is blue, is selected
- **THEN** its discipline line, its enter cue and the spin control's label, at rest and on hover, are drawn in the theme's ink, and blue appears only on the bout number, the globe, the glow and the portrait

#### Scenario: Name contrast
- **WHEN** the landing renders in dark or in light mode
- **THEN** no country name is drawn as an outline, every unselected name has at least 3:1 contrast against the page (the large-text minimum), the selected name at least 7:1, and every discipline line, enter cue and stage caption at least 4.5:1
