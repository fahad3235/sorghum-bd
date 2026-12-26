# Test results — sorghum-bd (run #752, 2026-12-26)

- `node tests/run-tests.js` — **28/28 passed** (facts/uses/quiz shape, Bengali digits, planner scenarios, sowing bands, nutrition scaler, fodder-safety rules, log + import validation).
- `node tests/smoke.mjs` — **36/36 passed** (headless Chromium @1280px and @390px: 7 tabs, 8 fact cards, nutrition valid/invalid, uses filter, plan default, safety HIGH→LOWER, log add/persist, quiz render, বাংলা toggle, 0 page errors, 0 network requests, no horizontal overflow).

Both suites green on first full run; no repair cycles needed.
