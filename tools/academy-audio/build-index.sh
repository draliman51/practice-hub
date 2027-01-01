#!/bin/bash
# Rebuilds academy/audio/index.js from the mp3 files present.   usage: build-index.sh [audio dir]
A="${1:-$(dirname "$0")/../../academy/audio}"; cd "$A" || exit 1
{ echo "/* recorded natural-voice clips that exist (built by tools/academy-audio) */"; echo -n "window.APA_AUDIO = {"; find . -name "*.mp3" | sort | sed 's|^\./||; s|\.mp3$||' | awk '{printf "%s\"%s\":1", (NR>1?",":""), $0}'; echo "};"; } > index.js
echo "$(grep -o '":1' index.js | wc -l) clips"
