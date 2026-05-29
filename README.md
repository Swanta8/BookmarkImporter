# Bookmark Importer

Eén klik om een set bladwijzers in **Google Chrome** te zetten. Werkt op elke Mac —
**geen installatie of extra software nodig** (gebruikt alleen wat al op macOS zit,
geen Python). Alles is platte tekst, dus je kunt het gerust bekijken voordat je het draait.

---

## ⬇️ Downloaden (voor wie het gewoon wil gebruiken)

**Makkelijkste manier — geen GitHub-account of git nodig:**

1. Ga naar de **[Releases-pagina](../../releases/latest)**.
2. Download **`BookmarkImporter.zip`** onder *Assets*.
3. Dubbelklik de zip om uit te pakken.

> Of via de groene **`< > Code`**-knop bovenaan → **Download ZIP**.
> (Bij deze manier kunnen uitvoer-rechten verloren gaan — zie *Rechten herstellen* onderaan.)

### Eerste keer openen
macOS blokkeert apps van buiten de App Store de eerste keer. Daarom:

1. **Rechtermuisklik** op `Bookmark Importer.app` → **Open** → in de waarschuwing
   nog een keer **Open**. (Dubbelklikken werkt pas daarna.)
2. Klik op **Importeren**. Chrome sluit even af, de bladwijzers worden toegevoegd
   en Chrome start opnieuw.

---

## 📝 Stappenplan: je eigen bladwijzer-lijst (JSON) maken

Je hebt **drie manieren**, van makkelijk naar handmatig:

### A) Automatisch uit je eigen Chrome halen (makkelijkst)
1. Dubbelklik **`exporteer-bookmarks.command`** (eerste keer: rechtsklik → Open).
2. Het schrijft je huidige Chrome-bladwijzers naar **`bookmarks.json`** naast de app.
3. Klaar om te delen of te importeren.

### B) Met de hand bewerken
Open **`bookmarks.json`** in een platte-tekst-editor (géén TextEdit-RTF). Formaat:

```json
[
  { "name": "Naam in Chrome", "url": "https://site.nl" },
  { "name": "Met submap",     "url": "https://site.nl", "folder": "Werk" }
]
```

- **Zonder** `folder` → bladwijzer komt direct in de **bladwijzerbalk**.
- **Met** `folder` → komt in die submap (wordt aangemaakt als die nog niet bestaat).
- Leg `bookmarks.json` **naast** de app, dan gebruikt de app die. Anders pakt hij de
  ingebouwde voorbeeldlijst.

### C) Je lijst "in de app bakken" (voor AirDrop)
Een los `bookmarks.json` reist **niet** mee als je alleen de app AirDropt. Wil je dat
iedereen jouw lijst krijgt met alleen de app?

1. Zet je bewerkte `bookmarks.json` naast de app.
2. Dubbelklik **`update-lijst-in-app.command`** — dat zet je lijst ín de app.
3. AirDrop daarna alleen `Bookmark Importer.app`; je lijst reist mee.

---

## 🧭 Welk commando wanneer? (overzicht)

| Bestand / commando | Wanneer gebruiken | Wat het doet |
|---|---|---|
| `Bookmark Importer.app` | Je wilt bladwijzers **importeren** | Voegt de lijst toe aan Chrome (1 klik) |
| `exporteer-bookmarks.command` | Je wilt je **huidige** Chrome-bladwijzers vastleggen | Schrijft ze naar `bookmarks.json` |
| `update-lijst-in-app.command` | Je gaat de **app AirDroppen** met jouw lijst | Bakt `bookmarks.json` in de app |
| `push-naar-andere-mac.command` | Je wilt **rechtstreeks** naar een andere Mac sturen | Stuurt + importeert via SSH/netwerk |

---

## 🔁 Voor jezelf: project overal ophalen en bijwerken (git)

Eenmalig op een nieuwe Mac ophalen:

```bash
git clone https://github.com/Swanta8/BookmarkImporter.git
cd BookmarkImporter
```

Laatste versie binnenhalen (na wijzigingen op GitHub):

```bash
git pull
```

Je eigen wijzigingen terugzetten naar GitHub:

```bash
git add -A
git commit -m "Bladwijzers bijgewerkt"
git push
```

> Tip: gedownloade `.command`-scripts en de app-launcher kunnen na een ZIP-download
> hun uitvoer-recht kwijt zijn. Zie hieronder.

---

## 🛟 Rechten herstellen (alleen na ZIP-download, indien nodig)

Krijg je *"kan niet worden geopend"* of doet een `.command` niets? Open **Terminal**,
sleep de projectmap erin om het pad te krijgen, en draai eenmalig:

```bash
chmod +x "Bookmark Importer.app/Contents/MacOS/launcher" *.command
```

(Bij `git clone` is dit niet nodig — git bewaart de uitvoer-rechten.)

---

## ℹ️ Goed om te weten
- Voegt **toe** en gooit niets weg. Bestaande URL's worden overgeslagen, dus meerdere
  keren draaien is veilig (geen dubbele).
- Werkt op het **laatst gebruikte Chrome-profiel**.
- Chrome moet even dicht; dat regelt de app zelf.
- **"Er worden maar 4 bladwijzers geïmporteerd"** → dan pakt de app de ingebouwde
  voorbeeldlijst. De bevestiging toont bovenaan de bron ("ingebouwde lijst" of
  "extern: bookmarks.json"). Controleer dat `bookmarks.json` exact zo heet (niet
  `bookmarks.json.txt`) en in dezelfde map als de app staat.

Meer details staan in [`LEESMIJ.md`](LEESMIJ.md).
