# Restart: how to pick this work up in a new session

1. Clone this repository (dev). Run `bash tools/setup-signing.sh <name> <session-url>`; a new session means a new key, published in its own first commit.
2. Clone SovereignWebsite/Site__Sport__Padel read only (public). The film pins commit 3cee13ed.
3. Rebuild, from site/film/make/ (Node 22, ffmpeg, the container's Playwright Chromium):
   - `node align.mjs <padel>/site ../cues.json` (subtitle timing)
   - `node scenes.mjs <padel>/site` (writes ../v0.2/scenes.json and ../v0.2/plays/<id>.json)
   - `node render.mjs <padel>/site landscape out.mp4` and `... portrait out.mp4` (the full film)
   - `node render.mjs <padel>/site portrait out.mp4 --scenes ../v0.2/plays/<id>.json` (one play)
   - `node manifest.mjs <padel>/site [renders...]` (the digest an approval names)
   - v0.1 is frozen at commit 924dd71 (its scripts, scenes and manifest).
4. Media (the MP4s) are in the cell's sgit media vault; its key is sealed to cl-1.maestro (ask cl-1.head-of-production).
5. Read now.md here for where the work stands.
