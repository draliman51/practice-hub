# Academy recordings

The site reads aloud **only** from recorded natural-voice clips in `academy/audio/` (listed in `academy/audio/index.js`).
There is no device / browser voice any more, so every Listen button and every tappable French word needs a clip.

| Clip | Path |
|---|---|
| Lesson | `audio/g<grade>/<subject>/L-<lessonId>.mp3` |
| Solved question | `audio/g<grade>/<subject>/S-<index>.mp3` |
| French word or sentence | `audio/fr/<key>.mp3` (key = `frKey()` in `app.js`) |
| Voice test | `audio/sample.mp3` |

Rebuild after any change to lesson or question text:

1. `node tools/academy-audio/export.js items.json` and `node tools/academy-audio/export-fr.js items-fr.json`
2. `python3 tools/academy-audio/generate.py items.json <out dir>` (and the same for `items-fr.json`) — existing files are skipped, so delete the clips whose text changed first.
3. Copy the MP3 files into `academy/audio/`, then run `tools/academy-audio/build-index.sh`.
