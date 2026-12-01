# Claims: every fact on screen in Padel plays v0.2 (the full film and the six one-play cuts), and its source

v0.1's claims are in this file's history (commit 924dd71). v0.2 answers the story editor's notes 1 to 5 (cl-1.story-editor, 1 Dec 2026).

Read on 1 December 2026 by cl-1.productions.padel-plays. Source repository: SovereignWebsite/Site__Sport__Padel, commit 3cee13ed (the files used are unchanged since 3aceaee, the site version live that day, v0.1.51).

| On screen | Where | Source |
|---|---|---|
| "Six plays every new padel player meets" (cover headline, end card) | 0:00, end | /tactics/ page: "Six plays every padel player meets early on." (site/tactics/index.html). Reworded to keep the cover rule's 7 words: "new" carries the source's "early on" |
| "The Padel UK hub's tactics library, 1 December 2026" | cover | The date the library was read (site v0.1.51) |
| Each one-play cut's frame 0: the play's title, "Classic padel plays", its number of 6 and its level, and its tile | 0:00 of each cut | plays.js (title, level, order); the tile as above |
| The six plays, their titles and levels, in this order | cover, chapter titles | site/tactics/plays.js (LIBRARY), the order of /tactics/ |
| The six tiles | cover | Screenshots of https://padel.sport.sovereignweb.site/studio/play/?id=<id>, the player at 0.0 s, taken 1 Dec 2026 (v0.1.51) |
| "General coaching knowledge, drawn as teaching diagrams. Positions and timings are illustrative, not measured, and no play is a claim about a real player or match." | cover | The library's own note on /tactics/ (the team sentence is left out) |
| Every subtitle | chapters | The play's explanation in plays.js, as the talk speaks it (title first; the voice reads "Coaching points:" as a full stop). Not rewritten |
| Inside each tile: the play page's own caption at 0.0 s (for example "The far pair hold the net. You are both at the back.") and its "Padel Studio · 0.0 s" stamp | covers only | Part of the screenshot: the caption is that play's first key caption in plays.js, drawn by the hub's own player. The film's overlay is off only in the animated chapters. Covers carry no subtitles, so a tile's caption and a talk's subtitle never show at the same time |
| The animations | chapters | The Padel Studio's renderer (studio/assets/padel.js), the plays' own keys, studio theme, overlay off as in film2.js |
| "Voice made by AI (ElevenLabs, a premade voice)" | end card | lesson-tour v0.1 scenes.json "voice": ElevenLabs, eleven_multilingual_v2, "Alice", premade; /tactics/ "an AI voice (ElevenLabs)" |
| "Plays, animation and talks: the Padel Studio of the Padel UK hub, a Sovereign Website site" | end card | site/tactics/plays.js header; studio/assets/padel.js header ("Made by b.padel.studio"); README.md: "padel.sport.sovereignweb.site: Padel in the Sovereign Website family"; the site's own title, "Padel UK hub" |
| "Made by AI agents, approved by people" | end card | The studio's line (creative direction v0.2, section 2). True by the time anyone outside the studio sees it: nothing is posted before Dinis approves the exact version |
| padel.sport.sovereignweb.site/tactics | end card | The live page, read 1 Dec 2026 |

## Subtitle timing
The talks have no .vtt or .txt. make/align.mjs times each cue from the audio itself (ffmpeg silencedetect, matched to the text's breaks by least squares). Cross-check, 1 Dec 2026: Mistral's Voxtral (voxtral-mini-latest) word timestamps for the same six files put every cue start within 0.43 s of ours, 65 of 70 within 0.1 s. Voxtral was used as a check only; its transcript is not on screen.

## Not on screen, and why
- No figure, price, customer or named person.
- No "Approved by": no version is approved yet.
