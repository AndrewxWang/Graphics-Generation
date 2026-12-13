#!/bin/bash
# Installs the MapleClips Lower Thirds panel for Premiere Pro (Mac).
# Lets Premiere load unsigned panels (PlayerDebugMode), then copies this folder into the CEP extensions folder.
DEST="$HOME/Library/Application Support/Adobe/CEP/extensions/MapleClips"
for v in 10 11 12 13; do defaults write "com.adobe.CSXS.$v" PlayerDebugMode 1; done
rm -rf "$DEST"; mkdir -p "$DEST"
cp -R "$(cd "$(dirname "$0")" && pwd)"/. "$DEST"/
rm -rf "$DEST/.git"
echo "Installed to $DEST"
echo "Restart Premiere Pro, then open Window > Extensions > MapleClips Lower Thirds."
