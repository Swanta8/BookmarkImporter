# Bookmark Importer

E�n klik om een set bladwijzers in Google Chrome te zetten. Werkt op elke Mac —
**geen installatie of extra software nodig** (gebruikt alleen wat al op macOS zit).

## Eerste keer gebruiken (na AirDrop)
macOS blokkeert apps van buiten de App Store de eerste keer. Daarom:
1. **Rechtermuisklik** op `Bookmark Importer.app` → **Open** → in de waarschuwing
   nog een keer **Open**. (Dubbelklikken werkt pas daarna.)
2. Klik op **Importeren**. Chrome sluit even af, de bladwijzers worden toegevoegd
   en Chrome start opnieuw.

> Foutmelding "kan niet worden geopend" door verloren rechten na uitpakken?
> Draai eenmalig in Terminal:
> `chmod +x "Bookmark Importer.app/Contents/MacOS/launcher"`

## Bladwijzers aanpassen / uitbreiden
Bewerk `bookmarks.json`. Formaat:

```json
[
  { "name": "Naam in Chrome", "url": "https://site.nl" },
  { "name": "Met submap",     "url": "https://site.nl", "folder": "Werk" }
]
```

- Zonder `folder` komt de bladwijzer direct in de **bladwijzerbalk**.
- Met `folder` komt hij in die submap (wordt aangemaakt als die nog niet bestaat).
- Leg `bookmarks.json` **naast** de app, dan gebruikt de app die. Anders gebruikt
  hij de ingebouwde lijst.

## Je eigen bladwijzers exporteren
Dubbelklik **exporteer-bookmarks.command** (eerste keer: rechtsklik → Open). Dat
schrijft je huidige Chrome-bladwijzers naar `bookmarks.json` naast het bestand,
klaar om te delen.

Bladwijzers in de balk komen zonder map; bladwijzers uit een submap krijgen die
mapnaam (1 niveau diep — diepere submappen worden daaronder samengevoegd).

> Standaard Chrome-export (HTML, voor backup/andere browser):
> Chrome → ⌥⌘B → drie puntjes rechtsboven → "Bladwijzers exporteren".

## Goed om te weten
- Voegt **toe** en gooit niets weg. Bestaande URL's worden overgeslagen, dus
  meerdere keren draaien is veilig (geen dubbele).
- Werkt op het **laatst gebruikte Chrome-profiel**.
- Chrome moet even dicht; dat regelt de app zelf.

## Bonus: rechtstreeks naar een andere Mac pushen
`push-naar-andere-mac.command` stuurt je `bookmarks.json` via het netwerk en
importeert ze daar. Op de doel-Mac: Systeeminstellingen → Algemeen → Delen →
**Externe login (SSH)** aan, en de app staat daar al.

---

## "Er worden maar 4 bladwijzers geimporteerd"
Dan gebruikt de app de **ingebouwde** voorbeeldlijst en niet jouw bewerkte bestand.
De bevestiging laat nu bovenaan zien welke bron gebruikt wordt ("ingebouwde lijst"
of "extern: bookmarks.json"). Staat er "ingebouwde lijst", dan vindt de app jouw
bestand niet. Controleer:
- `bookmarks.json` staat in **dezelfde map** als `Bookmark Importer.app`.
- Het heet exact `bookmarks.json` (niet `bookmarks.json.txt`). Zet in Finder
  extensies aan: Finder → Instellingen → Geavanceerd → "Alle extensies tonen".

## Twee manieren om je lijst te gebruiken
1. **Los bestand (lokaal):** leg je bewerkte `bookmarks.json` naast de app. Werkt
   prima op je eigen Mac.
2. **In de app bakken (voor AirDrop):** een los bestand reist NIET mee als je alleen
   de app AirDropt. Dubbelklik daarom **update-lijst-in-app.command** — dat zet je
   `bookmarks.json` in de app. Daarna AirDrop je alleen de app en gebruikt elke Mac
   jouw lijst.
