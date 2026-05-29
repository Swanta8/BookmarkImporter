<div align="center">

<img src="assets/icon-1024.png" alt="Bookmark Importer" width="150"/>

# Bookmark Importer

**Eén klik om een set bladwijzers in Google Chrome te zetten — op elke Mac, zonder installatie.**

[![Release](https://img.shields.io/github/v/release/Swanta8/BookmarkImporter?label=download&color=2563eb)](https://github.com/Swanta8/BookmarkImporter/releases/latest)
[![Platform](https://img.shields.io/badge/platform-macOS%2010.13%2B-black?logo=apple)](https://github.com/Swanta8/BookmarkImporter)
[![Dependencies](https://img.shields.io/badge/dependencies-geen-22c55e)](https://github.com/Swanta8/BookmarkImporter)
[![License](https://img.shields.io/github/license/Swanta8/BookmarkImporter?color=2563eb)](LICENSE)

<br/>

<img src="assets/screenshot-dialog.png" alt="Bevestigingsvenster van Bookmark Importer" width="480"/>

<sub>Eén klik, één bevestiging — en je bladwijzers staan in Chrome.</sub>

</div>

---

Bookmark Importer gebruikt **alleen wat al op macOS zit** (geen Python, geen extra
software). Alles is platte tekst, dus je kunt het gerust bekijken voordat je het draait.

## ⬇️ Downloaden

**Makkelijkste manier — geen GitHub-account of git nodig:**

1. Ga naar de **[Releases-pagina](https://github.com/Swanta8/BookmarkImporter/releases/latest)**.
2. Download **`BookmarkImporter.zip`** onder *Assets*.
3. Dubbelklik de zip om uit te pakken.

> Of via de groene **`< > Code`**-knop bovenaan → **Download ZIP**.
> (Bij die manier kunnen uitvoer-rechten verloren gaan — zie *[Rechten herstellen](#-rechten-herstellen-alleen-na-zip-download-indien-nodig)*.)

### Eerste keer openen
macOS blokkeert apps van buiten de App Store de eerste keer. Daarom:

1. **Rechtermuisklik** op `Bookmark Importer.app` → **Open** → in de waarschuwing
   nog een keer **Open**. *(Dubbelklikken werkt pas daarna.)*
2. Klik op **Importeren**. Chrome sluit even af, de bladwijzers worden toegevoegd
   en Chrome start opnieuw.

### 🔒 App opent niet? Goedkeuren in Systeeminstellingen
Zegt macOS *"kan niet worden geopend omdat de ontwikkelaar niet kan worden
geverifieerd"* en lukt rechtermuisklik → Open ook niet? Keur de app dan handmatig goed:

1. Open  → **Systeeminstellingen**.
2. Ga naar **Privacy en beveiliging** (Engels: *Privacy & Security*).
3. Scroll helemaal naar onderen, naar het kopje **Beveiliging**.
4. Daar staat een melding zoals *"'Bookmark Importer' is geblokkeerd omdat het niet
   van een bekende ontwikkelaar afkomstig is."* → klik op **Toch openen**
   (*Open Anyway*).
5. Bevestig met je **wachtwoord of Touch ID** en kies in het laatste venster nogmaals
   **Open**.

> **Hetzelfde geldt voor de `.command`-scripts** (`exporteer-bookmarks.command` enz.).
> Worden die geblokkeerd, dan verschijnt na een poging om ze te openen óók in
> *Privacy en beveiliging → Beveiliging* een **Toch openen**-knop. Keur ze daar één
> voor één goed; daarna werken ze gewoon met dubbelklik.

## 📝 Je eigen bladwijzer-lijst (JSON) maken

Drie manieren, van makkelijk naar handmatig:

### A) Automatisch uit je eigen Chrome halen *(makkelijkst)*
1. Dubbelklik **`exporteer-bookmarks.command`** *(eerste keer: rechtsklik → Open)*.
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

### C) Je lijst "in de app bakken" *(voor AirDrop)*
Een los `bookmarks.json` reist **niet** mee als je alleen de app AirDropt. Wil je dat
iedereen jouw lijst krijgt met alleen de app?

1. Zet je bewerkte `bookmarks.json` naast de app.
2. Dubbelklik **`update-lijst-in-app.command`** — dat zet je lijst ín de app.
3. AirDrop daarna alleen `Bookmark Importer.app`; je lijst reist mee.

## 🧭 Welk bestand wanneer?

| Bestand | Wanneer gebruiken | Wat het doet |
|---|---|---|
| **`Bookmark Importer.app`** | Bladwijzers **importeren** | Voegt de lijst toe aan Chrome (1 klik) |
| **`exporteer-bookmarks.command`** | Je **huidige** bladwijzers vastleggen | Schrijft ze naar `bookmarks.json` |
| **`update-lijst-in-app.command`** | De **app AirDroppen** met jouw lijst | Bakt `bookmarks.json` in de app |
| **`push-naar-andere-mac.command`** | **Rechtstreeks** naar een andere Mac sturen | Stuurt + importeert via SSH/netwerk |

## 🔁 Voor jezelf: overal ophalen & bijwerken (git)

```bash
# Eenmalig ophalen op een nieuwe Mac:
git clone https://github.com/Swanta8/BookmarkImporter.git
cd BookmarkImporter

# Laatste versie binnenhalen:
git pull

# Je wijzigingen publiceren:
git add -A && git commit -m "Bladwijzers bijgewerkt" && git push
```

> Bij `git clone` blijven de uitvoer-rechten van de scripts bewaard — geen extra stap nodig.

## 🛟 Rechten herstellen *(alleen na ZIP-download, indien nodig)*

Krijg je *"kan niet worden geopend"* of doet een `.command` niets? Open **Terminal**,
sleep de projectmap erin om het pad te krijgen, en draai eenmalig:

```bash
chmod +x "Bookmark Importer.app/Contents/MacOS/launcher" *.command
```

## ℹ️ Goed om te weten

- Voegt **toe** en gooit niets weg. Bestaande URL's worden overgeslagen, dus meerdere
  keren draaien is veilig (geen dubbele).
- Werkt op het **laatst gebruikte Chrome-profiel**.
- Chrome moet even dicht; dat regelt de app zelf.
- **"Er worden maar 4 bladwijzers geïmporteerd"** → dan pakt de app de ingebouwde
  voorbeeldlijst. De bevestiging toont bovenaan de bron ("ingebouwde lijst" of
  "extern: bookmarks.json"). Controleer dat `bookmarks.json` exact zo heet (niet
  `bookmarks.json.txt`) en in dezelfde map als de app staat.

Meer details staan in **[`LEESMIJ.md`](LEESMIJ.md)**.

---

<div align="center">
<sub>Gemaakt met ❤️ voor KeyPro · MIT-licentie</sub>
</div>
