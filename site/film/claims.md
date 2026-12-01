# Claims: every fact on screen in Padel plays v0.6 (the full film and the six one-play cuts), and its source

Earlier versions' claims are in this file's history (v0.1 at 924dd71, v0.2 at d72d0d1). v0.2 answered the story editor's notes 1 to 5; v0.3 answered the audience panel's v0.2 cover round and the creative director's note; v0.4 answered the panel's v0.2 viewer round and v0.3 cover test; v0.5 and v0.6 change only how headlines break across two lines (the creative director's last note), so their facts are v0.4's (1 Dec 2026). v0.3's claims: commit 49c28f8.

Read on 1 December 2026 by cl-1.productions.padel-plays. Source repository: SovereignWebsite/Site__Sport__Padel, commit 3cee13ed (the files used are unchanged since 3aceaee, the site version live that day, v0.1.51).

| On screen | Where | Source |
|---|---|---|
| "Six padel plays, each under a minute" (frame 0 headline, end card) | 0:00, end | The six talks run 34.0 to 44.8 s (ffprobe of tactics/audio/*.mp3, 1 Dec 2026); each one-play cut runs 43 to 54 s. Replaces v0.2's "every new padel player", which clashed with two Intermediate plays (panel) |
| Frame 0's picture: the lob at 2.4 s, from behind | 0:00 | The lob play's own keys in plays.js, drawn by padel.js at t = 2.4 s (the ball high over the net players) |
| One-play hooks (frame 0 of each cut, and over the first 3.6 s of each play in every cut): "Lost the net? Lob it back"; "Answer the lob, keep the net"; "Make them lift the ball"; "Let the glass slow the ball"; "Serve, then walk in to the net"; "Make both opponents hesitate" | 0:00 of each cut | Each play's own summary in plays.js, in order: "When the other pair holds the net, a good lob over them is the safest way to win it back."; "Answer a lob with a controlled, sliced overhead, then get straight back to the net."; "A soft, low ball at the feet of the net players, so they must volley up and you can move in." and the explanation, "The net player has to lift it, and a lifted ball is your chance."; "Let a hard, deep ball come off the back glass: it returns slower and gives you time."; "Serve deep into the box, then walk in behind the serve to join your partner at the net."; "A ball down the middle makes both opponents hesitate, and narrows the angles they can use." |
| Each cut's frame 0 picture: the play's signature moment (lob 2.4 s, bandeja 2.0 s, chiquita 2.7 s, back glass 1.0 s, serve 2.05 s, middle 0.9 s), from behind | 0:00 of each cut | The play's own keys in plays.js, drawn by padel.js; times in make/scenes.mjs (MOMENT) |
| "The Padel UK hub's tactics library, 1 December 2026" | cover | The date the library was read (site v0.1.51) |
| Each one-play cut's kicker: the play's title, its number of 6 and its level | 0:00 of each cut | plays.js (title, level, order) |
| The six plays, their titles and levels, in this order | cover, chapter titles | site/tactics/plays.js (LIBRARY), the order of /tactics/ |
| The six tiles | the "all six" scene, 1.5 to 6.5 s | Screenshots of https://padel.sport.sovereignweb.site/studio/play/?id=<id>, the player at 0.0 s, taken 1 Dec 2026 (v0.1.51) |
| "General coaching knowledge, drawn as teaching diagrams. Positions and timings are illustrative, not measured, and no play is a claim about a real player or match." | end card (v0.2: cover) | The library's own note on /tactics/ (the team sentence is left out) |
| The key "Orange: you (A1, A2) · Blue: the other pair (B1, B2)" | every play scene and every frame 0 picture | /tactics/: "The near team (A, orange) is you; the far team (B, blue) is the other pair."; plays.js: "Team A is the near team" |
| "Coaching points" and the list of points | the last part of each play, each point from when it is spoken | The play's own explanation in plays.js, its last paragraph, split at its semicolons; first letter capitalised. Times read from cues.json |
| Every subtitle | chapters | The play's explanation in plays.js, as the talk speaks it (title first; the voice reads "Coaching points:" as a full stop). Not rewritten |
| Inside each tile: the play page's own caption at 0.0 s (for example "The far pair hold the net. You are both at the back.") and its "Padel Studio · 0.0 s" stamp | the "all six" scene (from 1.5 s) | Part of the screenshot: the caption is that play's first key caption in plays.js, drawn by the hub's own player. The film's overlay is off only in the animated chapters. That scene carries no subtitles, so a tile's caption and a talk's subtitle never show at the same time |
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
