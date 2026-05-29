#!/bin/bash
# exporteer-bookmarks.command  — geen Python nodig
set -u
HERE="$(cd "$(dirname "$0")" && pwd)"
TITLE="Bookmarks exporteren"
CHROME_DIR="$HOME/Library/Application Support/Google/Chrome"
OSA="/usr/bin/osascript"

SCRIPT="$HERE/export_bookmarks.js"
[ -f "$SCRIPT" ] || SCRIPT="$HERE/Bookmark Importer.app/Contents/Resources/export_bookmarks.js"

RESULT="$("$OSA" -l JavaScript "$SCRIPT" "$CHROME_DIR" "$HERE/bookmarks.json" 2>&1)"

case "$RESULT" in
  OK\ *)
    N="$(printf '%s' "$RESULT" | sed -n 's/.*geexporteerd=\([0-9][0-9]*\).*/\1/p')"
    "$OSA" <<EOF >/dev/null 2>&1
display dialog "Klaar!

$N bladwijzers geexporteerd naar:
bookmarks.json (naast dit bestand)

Deze kun je nu delen met Bookmark Importer." buttons {"OK"} default button "OK" with icon note with title "$TITLE"
EOF
    ;;
  *)
    "$OSA" <<EOF >/dev/null 2>&1
display dialog "Er ging iets mis:

$RESULT" buttons {"OK"} default button "OK" with icon stop with title "$TITLE"
EOF
    ;;
esac
