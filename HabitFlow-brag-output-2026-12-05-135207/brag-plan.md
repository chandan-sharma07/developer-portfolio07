# Brag Plan: HabitFlow

## What is this app?
HabitFlow is a mobile habit tracker that logs daily or selected-weekday routines, reviews progress, surfaces missed-day patterns, and offers optional adjustments.

## The angle
Make habit tracking feel lighter by moving from a one-tap daily check-in to a useful look back, then let the user decide whether any suggested change fits. The hook is the real Today dashboard; the payoff is the explicit **Apply Change / Dismiss** choice. Keep the pace calm and confident, and show the product UI throughout.

## Hook (first 2–3 seconds)
The HabitFlow mark resolves beside the exact tagline, “Track less. Understand more. Recover better.” A clean week strip/checkmark motif introduces the daily dashboard.

## Key moments (the middle)
- Today dashboard: a seven-day strip, scheduled habits, and a completion action.
- Habit types and progress: binary, quantity, and duration; daily or selected weekdays; streaks and completion history.
- Pattern insight: scheduled habit history reveals missed-day patterns; Gemini provides a possible explanation and next step.
- Recovery: an optional suggestion card with **Apply Change** and **Dismiss**; animate a deliberate user tap before showing approval.
- Weekly Review: a seven-day status matrix, followed by quiet hours and reminder preferences.

## Outro / punchline
HabitFlow. “Habit tracking & recovery.” Resolve to the tagline again on the closing card.

## User flow worth showing
Open Today → mark a binary habit complete or log a quantity/duration → review the week → inspect a pattern → choose whether to apply or dismiss a suggestion.

## Planning rubric

1. **What is the app?** A mobile habit tracker with progress review, pattern insights, and user-controlled adjustments.
2. **Most impressive claim?** “Track less. Understand more. Recover better.”
3. **Visual hook?** The bright blue checkmarks, compact week strip, and green progress accents in the supplied dashboard design.
4. **UI to show?** `today_dashboard`, `my_habits`, and `ai_insights` design screenshots, backed by the implemented Today, Habits, Insights, and Weekly Review flows.
5. **Shortest satisfying video?** 20 seconds, as requested, to fit the full tracking → insight → approval arc.
6. **Tone?** `polished`; a quiet, premium mobile product film with clear feature beats and restrained motion.
7. **Audio?** Warm, upbeat corporate instrumental with a light beat; sparse, soft UI clicks and one low reveal accent.
8. **Share caption?** HabitFlow turns daily check-ins into patterns you can act on—only when you choose.
9. **Real user flow?** Today check-in → history-based analysis → optional user-approved adjustment.

## Verified implementation and guardrails
- Habits support `binary`, `quantity`, and `duration` entry types, daily or selected-weekday schedules, optional reminder times, minimum targets, and current/longest streaks.
- Today has a dashboard with a seven-day status strip and quick completion; quantity/duration entries use a value-entry modal.
- Habit analytics and the 7-day Weekly Review expose completion rates, streaks, missed days, and per-day status history.
- Pattern detection is deterministic and runs on scheduled history; the AI service uses Gemini to produce an observation, a possible explanation, and one suggested action. The code treats the LLM as read-only.
- The user can apply or dismiss an insight. The video will show the explicit **Apply Change** tap and the **Dismiss** alternative; it will not depict an autonomous change.
- Recovery also supports an optional missed-day reflection and manual target/schedule adjustments. Notifications support device registration, quiet hours, category toggles, and insight alerts.
- The mobile tab layout has Today, Habits, Insights, and Profile. There is no standalone Calendar route in the current implementation. Show the dashboard week strip and Weekly Review matrix as date history; do not claim a full calendar screen.
- Supplied screenshots are Stitch design references with illustrative sample figures and a placeholder avatar. No figure, avatar, or seed statistic will be presented as a real user's data. Any screenshot-derived UI is marked **Illustrative UI · sample data**.

## Tone
- Preset: polished
- Creative direction: quiet premium mobile product film; functional blue/white/green UI, purposeful transitions, no hype claims.
- Interpretation: let the interface carry the story; use short, distinct camera and card moves, readable text holds, and no voiceover.

## Format: landscape — 1920×1080
## Duration: 20 seconds

## Visual identity (from the supplied design references)
- Background: `#F9F9FF`, with white surfaces `#FFFFFF`
- Accent: primary blue `#2563EB`; progress green `#16A34A`
- Text: `#141B2B` primary, `#434655` secondary
- Display font: Inter, semibold
- Body font: Inter, regular
- Strongest visual element: the Today dashboard's seven-day strip, rounded habit rows, completion checks, and compact progress indicators.

## Share copy
HabitFlow combines daily and weekly tracking, insights from your habit history, and recovery suggestions you choose to apply. Track less; understand more; recover better. Music by Sascha Ende, licensed CC BY 4.0.

## Audio direction
- Role: warm, professional bed with sparse interface accents.
- Music: `happy-beats-business-moves-vol-1-by-ende-dot-app.mp3` (Sascha Ende, ende.app; CC BY 4.0).
- Music treatment: start at 0s, low and even under the UI, fade in over 0.3s and out over the final 0.6s.
- Music cue guidance: bundled preset `assets/music/cues/happy-beats-business-moves-vol-1-by-ende-dot-app.music-cues.md`; use the 16.02s strong cue for the Weekly Review reveal and 18.52s strong cue for the settled closing mark. A small apply tap may land on the 13.51s beat. Cues are secondary to legibility.
- Audio-reactive treatment: omitted; keep the music bed steady and the motion tied to product beats.
- SFX posture: sparse, low-risk and motion-matched.
- Audio-coupled moments: a soft click on daily completion, a soft reveal on the insight card, a soft click on the user approval tap, and a gentle toggle accent in the reminder scene.
- Restraint rule: no voiceover, no busy pulse, no bright repeated clicks, no sound that implies an unapproved change.

## Storyboard

### Scene 1 — HabitFlow — 3.0s
White/lavender ground, blue checkmark motif, app name and the exact tagline. Hold the opening line clearly; the brand is visible from frame 0. Soft music begins; no extra claim.

### Scene 2 — Today — 2.4s
The supplied Today design reference sits inside a realistic phone frame. Show the week strip and a habit completion interaction. Keep the caption Today and a visible Illustrative UI · sample data chip; avoid calling out any screenshot statistic.

### Scene 3 — Track & progress — 3.2s
Move to the My Habits reference. Bring in three short labels on a steady readable hold: Binary, Quantity, Duration; then Daily or selected weekdays and Streaks · completion history. Keep the illustration label visible and avoid numeric claims.

### Scene 4 — Pattern insights — 3.1s
Use the AI Insights reference as a visual guide for a clean analysis card. Explain that scheduled history reveals patterns and Gemini offers context; distinguish observed pattern detection from a possible explanation and next step. Keep illustrative sample data clearly labeled. A soft card reveal marks the result.

### Scene 5 — Recovery, by choice — 3.5s
Focus on an explicitly illustrative suggestion card: a 15-minute weekday target, with **Apply Change** and **Dismiss** visible together. Show a tap on Apply Change and the line "You choose what changes." Do not animate an automatic edit or show a success state.

### Scene 6 — Weekly Review & reminders — 2.4s
Show the implemented seven-day review matrix and notification preferences for Quiet Hours and Reminders by Category. Do not label this a Calendar screen. The Weekly Review card resolves early; a preference switch gets a sparse accent.

### Scene 7 — Close — 2.4s
Return to the HabitFlow mark. Readable closing line: Habit tracking · recovery. Hold the exact tagline beneath it; music fades at the end.

Scene durations sum to exactly 20.0 seconds. No narration or captions track.
