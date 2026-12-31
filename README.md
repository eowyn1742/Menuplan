# Menü & Einkauf

Web-App fürs Handy: Menüplan ansehen, Einkaufsliste ausfüllen und abhaken. Läuft auch ohne Internet.

**Neuer Menüplan:** nur `daten.json` ändern.

- `stand`: Datum und Zeit der Änderung. Muss sich bei jeder Änderung ändern, sonst lädt die App nichts Neues.
- `liste`: Kennung der Einkaufsliste, zum Beispiel `KW01-2027`. Gleiche Kennung: Haken bleiben. Neue Kennung: neue Liste ohne Haken.
- `plan`: Titel und Tage mit `date`, `lunch`, `dinner`, `note`.
- `items`: Artikel mit `id`, `name`, `qty`, `dept`.

Das Repository ist öffentlich. Darum keine Namen und keine Angaben, wer wann zu Hause ist.

**Strichcode:** Die Kamera liest den Code auf dem Gerät. Der Name kommt von Open Food Facts (ODbL), eigene Namen merkt sich die App lokal. `lib/zxing.min.js` (Apache 2.0) wird nur geladen, wenn der Browser keinen eigenen Leser hat.

Haken und eigene Artikel werden nur auf dem jeweiligen Gerät gespeichert.
