# BlindUI Experience — Storyboard and Interaction Map

## The Objective
BlindUI Experience is not a "blindness simulator" (which is problematic and often ableist). Instead, it is an **Interface Architecture Simulator**. 
The objective is to show sighted developers that when the CSS layer (the "noise") is removed, the HTML semantic layer (the "signal") is all that remains. If the signal is broken, the interface is broken.

## Emotional Progression
1. **Familiarity:** User enters the experience from a highly polished, aesthetic screen.
2. **Disorientation:** The visual layer is instantly stripped away (CSS is disabled for the main content). The screen goes completely black.
3. **Guidance:** A soft, robotic text-to-speech voice (using Web Speech API or visual transcripts if preferred) explains: "Arayüz hala açık. Ekranınız kapandı." (The interface is still open. Your screen is just off.)
4. **Struggle:** The user is asked to find a specific button to proceed, but they can only use their keyboard (Tab). They discover that visually hidden elements are still in the DOM, while incorrectly marked elements (like `div` buttons) are impossible to focus on.
5. **Epiphany:** The user relies on semantic landmarks and aria-labels to navigate the darkness.
6. **Resolution:** Upon completing the task, the lights slowly turn back on. The underlying code of what they just navigated is revealed.

## The Sequence of Tasks

### Step 1: The Descent (Entry)
- **Visuals:** The user clicks "Deneyimi Başlat". The screen fades to charcoal `#141414`. All text disappears.
- **Audio/Transcript:** "Hoş geldiniz. CSS katmanını az önce kapattık. Şu anda gerçek arayüzdesiniz."

### Step 2: The Navigation Challenge
- **Task:** "Lütfen 'Devam Et' butonunu bulun ve basın."
- **Mechanics:** 
  - The screen is black.
  - The user presses Tab.
  - As they focus on items, the browser's default focus ring appears (the only visual feedback).
  - A visual transcript box at the bottom (like subtitles) shows what a screen reader *would* announce based on the focused element's accessible name and role.
- **The Trap:** There are several "fake" buttons (divs with `onClick`) that cannot receive keyboard focus. The user is forced to find the semantic `<button>` tag.

### Step 3: The Recovery (Exit)
- **Task:** The user finally tabs to the `<button aria-label="Devam Et">`. The transcript says "Devam Et, Buton". They press Enter.
- **Visuals:** The lights snap back on. The exact HTML structure they just blindly navigated is displayed on the screen, showing the traps (the divs) and the correct path (the button).
- **Message:** "Görsel gürültü olmadan, sadece HTML'inizin izin verdiği kadar ilerleyebilirsiniz."

## Modes
- **Guided Mode:** The visual transcript box acts as a pseudo screen reader for sighted users without requiring them to install NVDA/VoiceOver.
- **Native Mode (Optional):** Sighted users with actual screen readers can navigate natively.

## Humor Boundaries
The tone should be slightly mysterious and direct (like a sci-fi AI), but **never mock disability**. The focus is strictly on *bad code* being the obstacle, not the user.

## Conclusion
This storyboard proves that the BlindUI experience can be educational, impactful, and technically sound without relying on ableist tropes. The experience relies entirely on standard HTML focus management and ARIA live regions.
