#!/bin/bash
# push-naar-andere-mac.command
# Stuurt bookmarks.json naar een andere Mac en importeert ze daar (via osascript/JXA).
# Doel-Mac: Systeeminstellingen > Algemeen > Delen > "Externe login" (SSH) AAN,
# en de Bookmark Importer.app staat daar al (bv. eerder ge-AirDropt).
set -u
HERE="$(cd "$(dirname "$0")" && pwd)"
LIST="$HERE/bookmarks.json"
[ -f "$LIST" ] || LIST="$HERE/Bookmark Importer.app/Contents/Resources/bookmarks.json"

read -r -p "Gebruiker@doel-Mac (bijv. jimme@macbook-van-x.local): " TARGET
[ -z "$TARGET" ] && { echo "Geen doel opgegeven."; exit 1; }
read -r -p "Pad naar de app op de doel-Mac [~/Desktop/Bookmark Importer.app]: " REMOTE_APP
REMOTE_APP="${REMOTE_APP:-~/Desktop/Bookmark Importer.app}"

echo "-> bookmarks.json kopieren ..."
scp "$LIST" "$TARGET:/tmp/bookmarks_push.json" || { echo "Kopieren mislukt."; exit 1; }
echo "-> importeren op $TARGET ..."
ssh "$TARGET" "osascript -l JavaScript \"$REMOTE_APP/Contents/Resources/import_bookmarks.js\" \"\$HOME/Library/Application Support/Google/Chrome\" /tmp/bookmarks_push.json"
echo "Klaar. Sluit Chrome op de doel-Mac even af en open opnieuw als de bladwijzers nog niet zichtbaar zijn."
