# Stay-Healthy — ITS63504 HCI Assignment 2 (Group 24)

High-fidelity alpha prototype for a free health service built for people the clinic queue never reaches:
a 12-question health check, a seven-day plan, a WebGL map of nearby free clinics, guided breathing and a
read-aloud health library.

Plain HTML, CSS and JavaScript. No framework, no build step, no network requests.

## How to open it

**Quickest.** Double-click `index.html`. Every screen is a separate file, so the links between them work
straight from disk.

**Better.** Serve the folder, so audio and WebGL behave exactly as they would on the web:

```
python -m http.server 8000
```

Then open <http://localhost:8000>. In VS Code, "Open with Live Server" on `index.html` does the same thing.

**On the web.** The repository is ready for GitHub Pages: Settings, Pages, deploy from the `main` branch,
root folder. The site then opens at `https://<user>.github.io/HCIAssignment2_BehealthyStayhealthy/`.

## The 32 screens

Every screen is one HTML file. Use the arrows above the phone to step through them in order, or the
**All screens** button for the full list. The in-app buttons and the five tabs also work.

| # | File | Screen |
|---|------|--------|
| 01 | `index.html` | Onboarding & language |
| 02 | `home.html` | Home dashboard |
| 03 | `assess.html` | Health check · intro |
| 04 | `q1.html` | Q1–3 · Diet & water |
| 05 | `q2.html` | Q4–6 · Stress & sleep |
| 06 | `q3.html` | Q7–9 · Symptoms (red flag) |
| 07 | `q4.html` | Q10–12 · Vitals |
| 08 | `report.html` | Health report (score) |
| 09 | `redflag.html` | Red-flag escalation |
| 10 | `plan.html` | Action plan · 7 days |
| 11 | `planDetail.html` | Action detail · one tip |
| 12 | `scan.html` | Recipe · scan shelf |
| 13 | `scanResult.html` | Recipe · confirm items |
| 14 | `recipes.html` | Recipe · generated meals |
| 15 | `exercise.html` | Exercise · adaptive plan |
| 16 | `exerciseSession.html` | Exercise · session timer |
| 17 | `calm.html` | Calm · audio-visual entry |
| 18 | `calmSession.html` | Calm · guided session |
| 19 | `calmDone.html` | Calm · check-out |
| 20 | `vitals.html` | Vitals log & trends |
| 21 | `map.html` | Resource map (WebGL) |
| 22 | `facility.html` | Facility detail |
| 23 | `nav.html` | Turn-by-turn route |
| 24 | `hub.html` | Health literacy hub |
| 25 | `article.html` | Module reader (audio) |
| 26 | `reminders.html` | Reminders · WhatsApp/SMS |
| 27 | `history.html` | Saved reports & data |
| 28 | `settings.html` | Accessibility settings |
| 29 | `language.html` | Language selection |
| 30 | `profile.html` | Profile & data control |
| 31 | `portal.html` | Clinic partner portal (FR13) |
| 32 | `about.html` | About & impact |

`index.html` is screen 01 because it is the entry point of the app.

## What is in the folder

```
index.html ... about.html        one page per screen, 32 in total
assets/css/app.css               all styling, shared by every page
assets/js/app.js                 all behaviour, shared by every page
assets/media/CalmMusic.mp3       music bed for the calm session, 3 min 04 s
assets/media/calm-loop.mp4       snow footage, 19 s loop, 640 x 360, 1.4 MB
archive/StayHealthy_Alpha_Prototype_singlefile.html
                                 the earlier single-file build, kept only for comparison
```

## The calm screen offers two activities, not one with layers

- **Breathing light** - the WebGL ring, with 3, 5 or 10 minute sessions and phase cues
- **Watch the snow with music** - a player: the 19-second snow loop with `CalmMusic.mp3`,
  no breathing cues, nothing to follow

They are separate modes. The breathing mode loads no media; the player mode draws no ring.

The player opens paused on its first frame with one button, **Play video and music**. That
tap starts the video and the music together. It exists because every current browser blocks
audible playback until the page has received a user gesture, so an autoplaying player would
either be silent or be blocked outright. One button is clearer than a hidden audio prompt,
and it is the pattern people already know from every video player.

If the video cannot be decoded the player shows a still notice and keeps the music going.
Specs and licence: `assets/media/README.md`. Add `?calm=media` or `?calm=breath` to the
session URL to open a specific mode directly.

Credits, shown on both screens: snow footage from Mixkit (Mixkit Free License), music file
`CalmMusic.mp3` supplied by the group.

## What the prototype demonstrates

- **Visual:** WebGL shaders for the score ring, the facility map and the breathing circle, with a 2D canvas
  fallback when WebGL is unavailable.
- **Audio:** Web Audio API cues for taps and confirmations, and Speech Synthesis for read-aloud in the
  library, the plan and the language screen.
- **Feedback and control:** step progress on the check, a red-flag branch that escalates to an emergency
  screen, a plan that can be marked done, and a report score computed from the answers.
- **Accessibility:** text size, high contrast, reduced motion, read-aloud, four interface languages.

## Notes

- Answers, the score, the language and the accessibility settings are stored in `sessionStorage`, so they
  survive moving between pages and reset when the tab closes.
- Browsers block audio until the first click. The first tap on any control unlocks it.
- The map and the breathing circle use WebGL. If the browser or a remote desktop session disables it, the
  page falls back to a 2D canvas drawing.

## Troubleshooting

| Symptom | Cause |
|---|---|
| Blank screen | Open the browser console (F12). WebGL may be disabled in a remote session. |
| No sound | Click once anywhere first, then try the read-aloud button again. |
| Score is 78 every time | That is the default until the health check is completed. |
