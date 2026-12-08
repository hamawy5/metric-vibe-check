# Requested UI fixes
- [x] Optional sign-in within Home; no standalone login page or mandatory learning-screen login.
- [x] Verified guest Home/Study, optional sign-in/signup, legacy auth redirect, and payment guards in a phone-sized browser; 10 tests passed.
- [x] 1. Home active subscription confirmation, expiry date, profile badge, and plans link.
- [x] 2. Native back: Reading → Units → Subjects → Grades → Home → exit.
- [x] 3. Keep Back to Units visible while reading.
- [x] 4. Start every next/previous sub-unit at the top.
- [x] 5. Add safe top spacing to Summary.
- [x] 6. Hide tabs after grade selection.
- [x] 7. Floating frosted bottom dock.
- [x] 8. Swipe between main tabs without intercepting content gestures.

## Verification
- Navigation rules: 8 tests passed; current build OK.
- [ ] Real signed-in visual/end-to-end checks: blocked by unavailable session for the external auth provider.
- [ ] Native device Back/exit check: requires an installed rebuilt Capacitor app; no device runtime available here.