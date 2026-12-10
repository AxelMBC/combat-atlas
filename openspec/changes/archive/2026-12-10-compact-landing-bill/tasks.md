# Shrink the landing's country bill and spin control so the globe takes most of the screen

## 1. Landing

- [x] 1.1 On `md` and up, narrow the bill's column from `minmax(420px, 44%)` to `minmax(400px, 28%)` (the floor fits the longest discipline line with a three-digit count beside the enter cue) and let the globe use the wider stage
- [x] 1.2 Scale the country names down so the longest name fits the narrower column at every desktop width
- [x] 1.3 Set the "Gira el mundo" label at 1rem and its control at 44 px tall

## 2. Verification

- [x] 2.1 Run `/axl:verify`
- [x] 2.2 Open `/` at 1920×1080, 1366×768, 1366×600 and 390×844, in Spanish and English: the bill takes under 30% of a desktop width, no country name overflows its row, and on the phone every link and the spin control are visible without scrolling
