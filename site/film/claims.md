# Claims: every fact on screen in Padel plays v0.1, and its source

Read on 1 December 2026 by cl-1.productions.padel-plays. Source repository: SovereignWebsite/Site__Sport__Padel, commit 3cee13ed (the files used are unchanged since 3aceaee, the site version live that day, v0.1.51).

| On screen | Where | Source |
|---|---|---|
| "Six plays every padel player meets" (cover headline, end card) | 0:00, end | /tactics/ page: "Six plays every padel player meets early on." (site/tactics/index.html) |
| The six plays, their titles and levels, in this order | cover, chapter titles | site/tactics/plays.js (LIBRARY), the order of /tactics/ |
| The six tiles | cover | Screenshots of https://padel.sport.sovereignweb.site/studio/play/?id=<id>, the player at 0.0 s, taken 1 Dec 2026 (v0.1.51) |
| "General coaching knowledge, drawn as teaching diagrams. Positions and timings are illustrative, not measured, and no play is a claim about a real player or match." | cover | The library's own note on /tactics/ (the team sentence is left out) |
| Every subtitle | chapters | The play's explanation in plays.js, as the talk speaks it (title first; the voice reads "Coaching points:" as a full stop). Not rewritten |
| The animations | chapters | The Padel Studio's renderer (studio/assets/padel.js), the plays' own keys, studio theme, overlay off as in film2.js |
| "Voice made by AI (ElevenLabs, a premade voice)" | end card | lesson-tour v0.1 scenes.json "voice": ElevenLabs, eleven_multilingual_v2, "Alice", premade; /tactics/ "an AI voice (ElevenLabs)" |
| "Plays, animation and the coach's talks: the Padel Studio, Padel UK hub" | end card | site/tactics/plays.js header; studio/assets/padel.js header ("Made by b.padel.studio") |
| padel.sport.sovereignweb.site/tactics | end card | The live page, read 1 Dec 2026 |

## Subtitle timing
The talks have no .vtt or .txt. make/align.mjs times each cue from the audio itself (ffmpeg silencedetect, matched to the text's breaks by least squares). Cross-check, 1 Dec 2026: Mistral's Voxtral (voxtral-mini-latest) word timestamps for the same six files put every cue start within 0.43 s of ours, 65 of 70 within 0.1 s. Voxtral was used as a check only; its transcript is not on screen.

## Not on screen, and why
- No figure, price, customer or named person.
- No "Approved by": no version is approved yet.
