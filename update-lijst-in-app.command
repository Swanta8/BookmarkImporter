#!/bin/bash
# update-lijst-in-app.command
# Kopieert je bewerkte bookmarks.json IN de app, zodat je daarna alleen de
# app hoeft te AirDroppen en hij overal jouw lijst gebruikt.
set -u
HERE="$(cd "$(dirname "$0")" && pwd)"
TITLE="Lijst in app zetten"
OSA="/usr/bin/osascript"

# bron: bookmarks.json (of .txt-variant) naast dit bestand
SRC=""
for c in "$HERE/bookmarks.json" "$HERE/bookmarks.json.txt" "$HERE/bookmarks.txt"; do
  [ -f "$c" ] && { SRC="$c"; break; }
done
APP_RES="$HERE/Bookmark Importer.app/Contents/Resources"

if [ -z "$SRC" ] || [ ! -d "$APP_RES" ]; then
  "$OSA" <<EOF >/dev/null 2>&1
display dialog "Kon de bestanden niet vinden.

Zorg dat 'bookmarks.json' en 'Bookmark Importer.app' in DEZELFDE map staan als dit script." buttons {"OK"} default button "OK" with icon stop with title "$TITLE"
EOF
  exit 1
fi

# controleer geldige JSON-lijst en tel
N="$("$OSA" -l JavaScript -e 'function run(a){ObjC.import("Foundation");var s=$.NSString.stringWithContentsOfFileEncodingError(a[0],$.NSUTF8StringEncoding,null);try{var d=JSON.parse(ObjC.unwrap(s));return Array.isArray(d)?String(d.length):"X"}catch(e){return "X"}}' "$SRC" 2>/dev/null || echo "X")"

if [ "$N" = "X" ]; then
  "$OSA" <<EOF >/dev/null 2>&1
display dialog "'$(basename "$SRC")' is geen geldige JSON-lijst.

Open het in een platte-tekst-editor (geen TextEdit-RTF) en controleer de [ ] en komma's." buttons {"OK"} default button "OK" with icon stop with title "$TITLE"
EOF
  exit 1
fi

cp "$SRC" "$APP_RES/bookmarks.json"
"$OSA" <<EOF >/dev/null 2>&1
display dialog "Gelukt!

$N bladwijzers staan nu IN de app.
Je kunt 'Bookmark Importer.app' nu AirDroppen; je lijst reist mee." buttons {"OK"} default button "OK" with icon note with title "$TITLE"
EOF
