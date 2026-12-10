# Keep the landing's fighter caption clear of the globe on phones and fit the globe to the free height

## 1. Phone stage

- [x] 1.1 Below `md`, lay the stage out as a size container with the globe above the caption, the caption in flow instead of absolute
- [x] 1.2 Size the phone globe from the stage's free height (`cqh`) up to 88% of its width, with a 180 px floor
- [x] 1.3 Give the bout numbers one shared width so every country name starts at the same x

## 2. Verification

- [x] 2.1 Run `/axl:verify`
- [ ] 2.2 On a phone (or 360×740, 375×667, 390×664, 390×844, 430×932): select Thailand and check that "Saenchai" sits below the globe outline, nothing scrolls, and desktop (1366×768, 1920×1080) looks as before
