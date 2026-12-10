## MODIFIED Requirements

### Requirement: Globe draws the world as halftone dots
The landing SHALL draw an orthographic globe whose land is a field of dots. Dot size and opacity SHALL fall off from the globe's centre toward its edge. Every land dot of a registered country SHALL use that country's accent color, and the selected country's dots SHALL be larger and brighter than the other countries'. Land outside registered countries SHALL use the theme's ink color.

#### Scenario: Registered countries light up
- **WHEN** Mexico is selected and the globe faces the Americas
- **THEN** Mexico's land is drawn in red dots that are larger and brighter, the United States' land in purple dots, and the rest of the land in ink-colored dots

#### Scenario: Halftone shading
- **WHEN** the globe is at rest
- **THEN** dots near the centre of the disc are visibly larger and more opaque than dots near its edge

#### Scenario: New country needs no new globe data
- **WHEN** a country is added to the registry with a valid ISO 3166-1 alpha-2 `isoCode`, its `center` and its `accentColor`
- **THEN** its land lights up on the globe in its accent color without regenerating the globe data
