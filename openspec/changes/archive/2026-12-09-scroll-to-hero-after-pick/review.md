# Review: scroll-to-hero-after-pick

Snapshot: dd702384fdb8dbaa35d0e637abc0887809706103

1. [rule] src/hooks/useMainVideoQueue.ts:33 — the scroll caused by a user event (card click, Enter/Space, Another Fight, Start over, historic selection) runs in an effect driven by a `heroScrollRequests` counter in state, against react.md "Work caused by an event goes in the event handler"; behaviour traced and correct · fixed
   Fix: in the user handlers commit with `flushSync(() => …)` and call `scrollToMainEvent()` right after; the new-fight-set effect keeps a direct call; drop `heroScrollRequests` and `requestHeroScroll`. Or keep the counter as a deliberate exception (one path covers handlers and the new-set effect).
