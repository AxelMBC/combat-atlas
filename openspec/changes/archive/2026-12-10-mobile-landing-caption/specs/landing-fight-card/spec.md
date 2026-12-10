## MODIFIED Requirements

### Requirement: Phone layout keeps the bill within reach
On viewports narrower than the `md` breakpoint, the landing SHALL place the globe above the bill with the stage caption directly below the globe and clear of it, size the globe to the height that the masthead, the caption and the bill leave free, up to 88% of the viewport width and no smaller than 180 px, and give each country link a touch target at least 44 px tall. On wider viewports the bill SHALL sit beside the globe.

#### Scenario: Current registry on a phone
- **WHEN** the landing is opened at 390×844, 390×664 or 375×667
- **THEN** the "Combat Atlas" eyebrow, the globe, the stage caption, all three country links and the spin control are visible without scrolling

#### Scenario: Caption clear of the globe
- **WHEN** Thailand is selected on a phone between 360 and 430 px wide, at any height
- **THEN** "Saenchai" and "15.0° N · 101.0° E" sit below the globe's outline and no part of the globe is drawn over them

#### Scenario: Tall phone
- **WHEN** the landing is opened at 430×932
- **THEN** the globe is 88% of the viewport width and the globe with its caption is centered between the masthead and the bill

#### Scenario: Short desktop viewport
- **WHEN** the landing is opened at 1366×600
- **THEN** no country name overflows its row and every link and the spin control can be reached
