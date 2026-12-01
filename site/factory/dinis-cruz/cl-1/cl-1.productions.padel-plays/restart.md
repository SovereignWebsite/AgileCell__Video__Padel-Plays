# Restart: how to pick this work up in a new session

1. Clone this repository (dev). Run `bash tools/setup-signing.sh <name> <session-url>`; a new session means a new key, published in its own first commit.
2. Clone SovereignWebsite/Site__Sport__Padel read only (public). The film pins commit 3cee13ed.
3. Rebuild, from site/film/make/ (Node 22, ffmpeg, the container's Playwright Chromium):
   - `node align.mjs <padel>/site ../cues.json` (subtitle timing)
   - `node scenes.mjs <padel>/site` (writes ../v0.1/scenes.json)
   - `node render.mjs <padel>/site landscape out.mp4` and `... portrait out.mp4`
4. Read now.md here for where the work stands.
