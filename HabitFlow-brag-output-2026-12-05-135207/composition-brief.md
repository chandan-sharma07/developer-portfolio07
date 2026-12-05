# Hyperframes Composition Brief: HabitFlow

## Objective
Create a polished 20-second product launch video for HabitFlow using the verified mobile flows and the supplied Stitch UI references.

## Output
- Composition directory: `HabitFlow-brag-output-2026-12-05-135207/composition/`
- Rendered video: `HabitFlow-brag-output-2026-12-05-135207/brag.mp4`
- Format: landscape — 1920×1080, 30 fps
- Duration: 20 seconds

## Source Material
- Project root: `C:\Programming\habitflow` (read-only)
- Primary implementation files: `apps/mobile/app/(tabs)/index.tsx`, `apps/mobile/app/(tabs)/habits.tsx`, `apps/mobile/app/(tabs)/insights.tsx`, `apps/mobile/app/weekly-review.tsx`, `apps/mobile/app/notifications.tsx`, `apps/mobile/components/EntryLogModal.tsx`, `apps/mobile/app/habit/recovery.tsx`, `apps/api/src/ai/pattern.service.ts`, `apps/api/src/ai/ai.service.ts`, `apps/api/src/ai/providers/gemini.provider.ts`, `apps/api/src/services/weekly-review.service.ts`, and `packages/shared/src/types.ts`.
- Visual references: `docs/design/stitch_habitflow_tracker_app/today_dashboard/screen.png`, `my_habits/screen.png`, and `ai_insights/screen.png`; related design system in `calm_utilitarian/DESIGN.md`.
- Product name: HabitFlow
- Tagline / strongest claim: “Track less. Understand more. Recover better.”
- Key visual moment: Today week strip → habit completion → history-based pattern → user-controlled suggestion.
- Copy that must appear verbatim:
  - “Track less. Understand more. Recover better.”
  - “Apply Change”
  - “Dismiss”
  - “Illustrative UI · sample data”

## Creative Direction
- Tone preset: polished
- Creative direction: quiet premium mobile product film; calm utilitarian interface, purposeful motion, clean typography, no exaggerated claims.
- Interpretation: crisp white surfaces and blue/green state accents; keep UI familiar, titles still once landed, and feature transitions motivated by taps and card focus.
- Angle: tracking should make the week easier to understand; HabitFlow turns that history into optional suggestions while leaving the decision with the user.
- Hook: HabitFlow and its exact tagline over a simple checkmark/week-strip motif.
- Outro: “Habit tracking & recovery.” with the exact tagline.
- Avoid: generic SaaS language, invented capabilities, an autonomous AI edit, any real user/profile information, screenshot statistics presented as real, or an unimplemented standalone calendar.

## Visual Identity
- Background: `#F9F9FF` / `#FFFFFF`
- Text: `#141B2B` primary, `#434655` secondary
- Accent: `#2563EB` blue, `#16A34A` green
- Display/body font: Inter
- Visual references: the provided Today, My Habits, and AI Insights Stitch screens. These are design references, not evidence of user activity.
- Image treatment: place supplied screenshots inside a premium phone mockup/cropped screen composition. Keep a legible **Illustrative UI · sample data** label during every screen-derived UI shot. Do not feature the screenshot avatar or numeric sample figures as factual claims.

## Storyboard
Use `brag-plan.md` as the creative contract.

1. HabitFlow — 3.0s — brand and exact tagline; checkmark motif.
2. Today — 2.4s — dashboard week strip and completion action; illustrative label.
3. Track & progress — 3.2s — habit types, cadence, streaks, and history; no numeric claim.
4. Pattern insights — 3.1s — scheduled history, missed-day pattern detection, and Gemini context; sample UI labeled illustrative.
5. Recovery, by choice — 3.5s — example-only 15-minute weekday target; Apply Change/Dismiss; user approval tap only.
6. Weekly Review & reminders — 2.4s — implemented 7-day matrix and quiet-hour/category preferences; no Calendar claim.
7. Close — 2.4s — HabitFlow mark, Habit tracking · recovery, exact tagline.

## Audio
- Audio role: warm professional bed with sparse UI accents.
- Audio arc: instrumental begins under the opening, gently supports screen changes, then fades during the closing hold.
- Music: `assets/music/happy-beats-business-moves-vol-1-by-ende-dot-app.mp3` (CC BY 4.0 credit included in output).
- Music treatment: low steady level; 0.3s fade-in and 0.6s final fade-out.
- Audio cue: no beat-locked transitions; time the UI accents to the action beats.
- Audio-reactive treatment: omitted; no waveform/equalizer visuals.
- Audio-coupled moments: daily completion click at 4.20s; insight reveal at 8.62s; Apply Change tap at 13.51s; preference switch at 16.95s.
  - Daily completion — quiet interface click.
  - Insight card reveal — warm, low soft impact.
  - Apply Change tap — quiet interface click at the tap.
  - Reminder preference toggle — soft switch accent.
- SFX selection: bundled low-impact click, soft impact, and switch assets; levels are set in the timeline.
- SFX analysis: `assets/sfx/sfx-analysis.md` (reference only; not copied into the render).
- Planned SFX: `interface/click_003.ogg`, `impact/impactSoft_medium_001.ogg`, and `interface/switch_007.ogg` from the bundled Brag assets, copied into composition assets.
- No voiceover, no narration track, no music ducking.

## Hyperframes Instructions
- Build the 1920×1080, 30 fps composition in the output folder; keep all source application files read-only.
- Use the current HyperFrames composition format and seek-safe GSAP timelines.
- Keep one sub-composition per storyboard scene; use timeline-controlled, purposeful motion and exact 20-second root duration.
- Use screenshot images copied into local composition assets. Do not fetch remote fonts, images, or media.
- Mark every screen-derived UI scene as illustrative and mask the placeholder avatar; no user-identifying details.
- Keep the Apply Change tap and Dismiss alternative visible together. Do not show an unprompted change being made.
- Treat the user's story and source-backed claims as fixed; choose mechanics, animation timing, and runtime details to fit the brief.
- Run `hyperframes check` and resolve all errors before rendering. Render locally to `../brag.mp4`; then validate dimensions, duration, and decoded frames.
- Do not publish or upload the render.
