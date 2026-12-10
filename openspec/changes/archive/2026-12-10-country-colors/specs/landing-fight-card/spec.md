## MODIFIED Requirements

### Requirement: One activation enters a country
Activating a country link with a plain primary click or Enter, or tapping the link of the selected country on a touch screen, SHALL navigate to that country, first playing the walkout transition: a full-screen skewed wipe in the country's accent color, carrying the country name and lasting no more than 400 ms. Tapping the link of a country that is not selected SHALL only select it, without navigating, so a touch user can see a country before entering it. The transition SHALL be skipped and navigation SHALL happen immediately when reduced motion is requested.

#### Scenario: Click enters through the walkout
- **WHEN** the user clicks the Thailand link with the primary mouse button and no modifier key
- **THEN** a blue wipe with "TAILANDIA" sweeps across the screen and the app is on `/thailand` within 400 ms of the click, with no intermediate popup or second click

#### Scenario: First tap selects on touch
- **WHEN** Mexico is selected and the user taps the United States row on a touch screen
- **THEN** the United States becomes selected, the globe turns to it, and the app stays on `/` with no walkout

#### Scenario: Tap on the selected country enters
- **WHEN** the United States is selected and the user taps its row on a touch screen
- **THEN** the walkout plays in purple and the app navigates to `/united-states`

#### Scenario: Modifier and middle clicks keep browser behavior
- **WHEN** the user ctrl-, cmd-, shift- or middle-clicks a country link
- **THEN** the browser's default (new tab or window) happens, no walkout plays, and the landing stays as it was

#### Scenario: Reduced motion
- **WHEN** reduced motion is requested and the user clicks a country link, presses Enter on it, or taps the selected country's link
- **THEN** the app navigates to the country immediately without the wipe

#### Scenario: Repeated activation during the walkout
- **WHEN** a walkout is already playing and the user activates another country
- **THEN** the second activation is ignored and only the first country is navigated to

### Requirement: Pointing at or focusing a country selects it
Hovering a country link with a mouse, focusing it, or pressing it SHALL make that country the selected one, and exactly one country SHALL be selected at any time. The selected row SHALL show its active treatment:

- name as a solid fill in the full-contrast ink, while every other name is a solid fill in the muted ink;
- count in the discipline line in the full-contrast ink, while the rest of the line, and every other row's whole line, is in the secondary ink;
- bout number in the accent color;
- an "enter" cue in the ink.

The stage SHALL show the selected country's:

- accent glow;
- coordinates, with hemisphere letters in the active language, in the caption at the foot of the stage.

The globe SHALL turn to face the selected country.

#### Scenario: Hover selects
- **WHEN** Mexico is selected and the user hovers the Thailand row
- **THEN** Thailand's name turns to the full-contrast ink and its number to blue, Mexico's name returns to the muted ink, the caption's coordinates read "15.0° N · 101.0° E", and the globe turns to Thailand

#### Scenario: Focus selects
- **WHEN** the user tabs onto the United States link
- **THEN** the United States becomes selected exactly as on hover

#### Scenario: Coordinates follow the language
- **WHEN** Mexico is selected and the language is Spanish
- **THEN** the coordinates read "23.6° N · 102.5° O", and in English they read "23.6° N · 102.5° W"

#### Scenario: Quiet stage
- **WHEN** any country is selected
- **THEN** the stage shows no ISO-code watermark, no background dot texture and no coordinates in its top corner

### Requirement: Landing text stays legible
The landing SHALL set text smaller than 20 px in the body font and the headline font only at 20 px or larger, except the spin control's label, which SHALL be set in the headline font at 16 px or larger; it SHALL give headline-font capitals no more than 0.12 em of letter spacing, exempt only the Combat Atlas wordmark from these rules, and SHALL NOT draw text that carries information in a country's accent color, which is kept for the globe, glow, portrait, walkout and the decorative bout number.

#### Scenario: Spin control label
- **WHEN** the landing renders at any width
- **THEN** "Gira el mundo" is set in the headline font at 16 px or larger with at most 0.12 em letter spacing, is not skewed, and its control is at least 44 px tall

#### Scenario: Small labels
- **WHEN** the landing renders
- **THEN** the discipline lines, the enter cue, the fighter caption, the coordinates and the site credit are set in the body font

#### Scenario: Purple accent
- **WHEN** the United States, whose accent is purple, is selected
- **THEN** its discipline line, its enter cue and the spin control's label, at rest and on hover, are drawn in the theme's ink, and purple appears only on the bout number, the globe, the glow and the portrait

#### Scenario: Name contrast
- **WHEN** the landing renders in dark or in light mode
- **THEN** no country name is drawn as an outline, every unselected name has at least 3:1 contrast against the page (the large-text minimum), the selected name at least 7:1, and every discipline line, enter cue and stage caption at least 4.5:1
