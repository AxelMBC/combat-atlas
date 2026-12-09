# Scroll to the hero after a pick commits, so a fighter card that exhausts on the click still takes you to the player

## 1. Scroll after the hero commits

- [x] 1.1 In `useMainVideoQueue`, commit the pick with `flushSync` in the user handlers (Another Fight, fighter pick, Start over, historic selection) and call `scrollToMainEvent` right after, so React's focus restore at commit can no longer cancel the smooth scroll
- [x] 1.2 Add a test in `useMainVideoQueue.test.ts` that the hero already shows the picked fight when the scroll runs, for a fighter's last remaining fight

## 2. Verification

- [x] 2.1 Run `/axl:verify`
- [x] 2.2 On `/thailand` with an empty watch history, click a fighter card showing "1 pelea": the page scrolls up to the hero playing that fighter's fight, and the card then shows "Agotado"; repeat with Tab + Enter
