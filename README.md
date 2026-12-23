# Haus Stark – Damüls (Vorarlberg)

Moderne, responsive Landing Page für das Ferienhaus **Haus Stark** in Damüls (Vorarlberg) im ruhigen Alpine-Editorial-Stil, vorbereitet für das statische Hosting auf **GitHub Pages**.

## Enthaltene Dateien für die Veröffentlichung
- `index.html` – Hauptseite (Hero mit 720p-Drohnenvideo, automatische Saison-Erkennung für Winter/Frühling/Sommer/Herbst, Zimmer-Galerien mit Fullscreen-Lightbox & aufklappbaren Preistabellen, Rodelvideo, Ausstattung, Anfrageformular)
- `impressum.html` & `datenschutz.html` – Rechtliche Unterseiten (Platzhalter vor Live-Schaltung ausfüllen)
- `css/style.css` & `js/main.js` – Sauber getrenntes Styling und interaktive Logik ohne externe Build-Tools
- `images/` & `videos/` – Ausschließlich die optimierten, auf der Website eingebundenen Medien (Rohdaten, alte Entwürfe und das Wasserzeichen-Archivbild sind über `.gitignore` ausgeschlossen)
- `.nojekyll` – Deaktiviert Jekyll auf GitHub Pages für schnelles, unverändertes Ausliefern aller statischen Dateien

## Auf GitHub Pages veröffentlichen

### Variante A: Schnell per GitHub CLI (`gh`)
```powershell
gh auth login
gh repo create haus-stark-damuels --public --source=. --remote=origin --push
```
Anschließend im GitHub-Repository unter **Settings → Pages**:
- **Source:** `Deploy from a branch`
- **Branch:** `main` und Ordner `/ (root)` wählen → **Save**

### Variante B: Über github.com im Browser
1. Auf https://github.com/new ein neues Repository anlegen (z. B. `haus-stark-damuels`, ohne README/gitignore hinzuzufügen).
2. Im Projektordner im Terminal verbinden und pushen:
   ```powershell
   git remote add origin https://github.com/<DEIN-USERNAME>/haus-stark-damuels.git
   git push -u origin main
   ```
3. Im Repository unter **Settings → Pages** den Branch `main` (`/ root`) aktivieren.

Nach ca. 1–2 Minuten ist die Seite erreichbar unter:  
`https://<DEIN-USERNAME>.github.io/haus-stark-damuels/`

## Hinweise vor der endgültigen Live-Schaltung
- Platzhalter-Kontaktdaten in `index.html`, `impressum.html` und `datenschutz.html` durch die finalen Hausdaten ersetzen.
- Anfrageformular bei Bedarf an einen Formular-Dienst (z. B. Formspree, Web3Forms) oder eigenen Mail-Endpunkt anbinden.
- URL-Parameter zum Testen der anderen Jahreszeiten: `?season=winter`, `?season=fruehling`, `?season=sommer`, `?season=herbst`.
