# BlindUI Experience — Final Documentation

## Purpose
The final Experience is the creative center of the BlindUI project. It explores the relationship between visual presentation, semantic structure, perception, meaning, and interaction. It challenges the assumption that an interface exists solely when it can be seen visually.

## What It Does Not Claim
- It does **not** simulate blindness.
- It does **not** claim to show sighted users what being blind feels like.
- It is not an accessibility tutorial page.

## Emotional Arc
1. **Familiarity**: The user encounters a beautiful, visually engaging document.
2. **Preparation**: The user chooses a mode (Natural vs. Guided).
3. **Calibration**: The user performs simple visual interactions.
4. **Disruption**: The visual layer is withdrawn.
5. **Collision**: Pointer interactions fail; uncertainty sets in.
6. **Discovery**: A realization that the semantic structure is still intact.
7. **Task Completion**: Keyboard navigation and semantic relationships allow the user to complete tasks.
8. **Reveal**: The visual layer returns, and the underlying semantic annotations are shown.
9. **Final Question**: "Arayüz ne zaman vardı?" (When did the interface exist?).

## Modes
- **Natural Mode**: For users already utilizing screen readers (NVDA, VoiceOver, JAWS). BlindUI will not provide internal audio generation, avoiding duplicate narration.
- **Guided Mode**: For sighted users without a screen reader. It provides audio hints (via Web Speech API) and a visual transcript overlay, establishing keyboard orientation.

## Semantic Architecture & Blackout Implementation
The "blackout" is purely a visual overlay (`pointer-events-none`, `z-index`, `opacity`).
The semantic DOM is **never** removed. No `display: none` or `aria-hidden="true"` is applied to active content. The accessibility tree remains 100% intact during the entire visual withdrawal phase.

## Pointer Behaviour
During the blackout phase, `cursor: none` is applied. This creates a controlled "duvara toslama" (first collision) moment, forcing reliance on the keyboard. `Escape` reliably restores pointer functionality at any time.

## Philosophical References
- **George Berkeley**: Explores whether unperceived objects cease to exist, contrasting with the web document's continuous semantic existence.
- **Immanuel Kant**: Touches on the distinction between appearance (phenomena) and the thing-in-itself, analogized to the visual surface vs. semantic core of the web.
- **Edmund Husserl**: Focuses on intentionality and the changing modes of encountering the same object (the unchanged page).
- **İbnü'l-Arabî**: Evokes the idea of manifestation; the visual surface withdraws, but the underlying order (structure) remains.

## Tasks
1. **Meaningful Link**: The user locates "Algı üzerine kısa not" via semantic interaction.
2. **Image / Alt-text Concept**: A conceptually rich image is presented visually during calibration, then hidden during blackout. However, its detailed `alt` description remains. After the visual return, the image remains masked until explicitly revealed, separating semantic information from visual representation.
3. **Form**: A functional form tests the user's ability to navigate controls, make a selection, and submit. Native HTML validation is leveraged to demonstrate accessible errors.

## Reduced-Motion & Mobile Behaviour
- The Experience fully supports `prefers-reduced-motion: reduce`. Long CSS transitions are disabled (set to `0s`), and elements fade instantly instead of sliding.
- The route is fully responsive. Mobile users experience the exact same semantic journey without pointer removal (since touch is used), but visual withdrawal and audio narration function equivalently.

## Testing & Verification
### Automated Tests
- **E2E (Playwright)**: An `experience.spec.ts` script verifies mode selection, audio testing, the onset of blackout, keyboard task completion, form validation, and Escape functionality.
- **Static Analysis**: TypeScript and ESLint report 0 errors for the application codebase.
- **Accessibility**: Validated semantic structure without hidden traps.

### Manual Checks
- Completed Guided Mode via keyboard only.
- Verified visual withdrawal effect covers 100% viewport.
- Tested `Escape` hatch for immediate pointer recovery.
- Tested form logic and interlude progression.

### Screen-Reader Tests Not Yet Performed
- Genuine physical device testing with JAWS, NVDA, or iOS VoiceOver (though programmatic accessibility trees have been verified).

## Known Limitations
- SpeechSynthesis API (Guided Mode) relies on browser support and OS-level Turkish voices. If a voice is unavailable, it may fall back to default robotic voices or fail silently, though the visual transcript guarantees access.
