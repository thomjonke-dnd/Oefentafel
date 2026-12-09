# Oefentafel D&D

Een offline oefenapp voor D&D-regels en keuzes met je eigen karakter. Werkt in de browser en is te installeren op je telefoon.

## Online zetten met GitHub Pages

1. Maak op github.com een nieuwe repository, bijvoorbeeld `oefentafel`. Mag openbaar (Public) zijn.
2. Kies **uploading an existing file** en sleep alle bestanden uit deze map erin. Zet ze in de hoofdmap, niet in een submap.
3. Klik **Commit changes**.
4. Ga naar **Settings → Pages**. Kies bij *Source* **Deploy from a branch**, branch **main**, map **/ (root)**, en klik **Save**.
5. Na een minuut of twee staat de app op `https://<jouw-gebruikersnaam>.github.io/oefentafel/`.

Op je telefoon: open die link en kies *Toevoegen aan beginscherm*. Daarna werkt de app ook zonder internet.

## Bestanden

| Bestand | Wat het is |
|---|---|
| `index.html` | De hele app, met alle ingebouwde karakters en verhalen |
| `sw.js` | Service worker: zorgt dat de app offline werkt en updates binnenhaalt |
| `manifest.webmanifest` | Naam, kleuren en icoon voor installeren op je telefoon |
| `icon-192.png`, `icon-512.png` | Het icoon |

## Een update plaatsen

Vervang `index.html` en verhoog het versienummer, bijvoorbeeld van `2026-12-09i` naar `2026-12-10a`. Dat staat in `sw.js` (bovenaan, twee keer) en in `index.html` (zoek op `APP_VERSIE`). Geïnstalleerde apps halen de nieuwe versie op zodra ze online worden geopend. Onder **Bestanden** zie je onderaan welke versie je hebt.
