# Academy lesson recordings

The "Listen to the lesson" button plays a recorded clip from `academy/audio/` when one exists
(listed in `academy/audio/index.js`) and falls back to the device voice otherwise.

1. `node tools/academy-audio/export.js items.json` — exports the exact text each Listen button reads.
2. Generate one mono MP3 per item (`<path>.mp3`) with a neural text-to-speech voice
   (English segments with an English voice, segments marked `fr` with a French voice).
3. Copy the files into `academy/audio/` and rebuild `academy/audio/index.js`.

Regenerate a lesson's clip whenever its text changes.
