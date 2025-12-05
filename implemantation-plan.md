New Year Raffle Guessing Game Implementation Plan
Goal Description
Create a Next.js application where users can guess matches for a predefined New Year raffle (Secret Santa style). The app will feature a rich, interactive 3D experience using Three.js and manage state with Zustand. Scores/results will be hidden until New Year's.

Proposed Changes
Project Structure
Framework: Next.js (App Router)
Styling: Tailwind CSS (with globals.css variable overrides for the primary color)
3D: React Three Fiber (@react-three/fiber, @react-three/drei)
State: Zustand
Language: Turkish (Content and UI)
core/
store.js: Zustand store for:
User guesses (map of Giver -> Receiver)
Locked status (based on date)
Score calculation logic
config.js:
List of Contestants
The "Secret" Key (Giver -> Receiver matches)
Reveal Date (Jan 1st)
Branding: Primary color #40619b, Company Logo path
components/
Scene.jsx: Main R3F Canvas.
Snow.jsx: Particle system for ambiance.
ContestantNodes.jsx: 3D interactive elements representing people.
GuessUI.jsx: HUD for making selections.
Countdown.jsx: Timer until reveal.
app/
page.js: Main entry point, loads Canvas and UI.
globals.css: Tailwind directives and custom theme colors (#40619b).
Verification Plan
Manual Verification
Run npm run dev.
Check 3D scene rendering.
Test interaction: Click contestant -> Select match.
persistent storage check (optional, localstorage?).
Verify "Reveal Date" logic by mocking the date.