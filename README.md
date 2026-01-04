# Resale Intelligence Academy

Statische Online‑Kursplattform (HTML/CSS/JS) – GitHub Pages ready.

## Struktur

- `index.html` – Zugang (Code‑Login, LocalStorage)
- `course.html` – Kursübersicht + Fortschritt
- `module1.html` … `module8.html` – Module (Content, Checkliste, Szenario, Quiz, Notizen)
- `certificate.html` – Zertifikat (nach Abschluss aller Module)
- `assets/css/styles.css` – Dark Business Academy UI
- `assets/js/data.js` – Kursdaten (Module, Texte, Quiz, Szenarien, Codes)
- `assets/js/app.js` – Logik (Auth, Progress, Rendering)

## Demo‑Codes

In `assets/js/data.js` unter `DATA.accessCodes`:

- `RIA-2026-AB12`
- `RIA-2026-CD34`
- `RIA-2026-EF56`
- `RIA-TEST-0001`

## GitHub Pages Deployment

1. Repository erstellen
2. Dateien in den Repo‑Root committen
3. GitHub → Settings → Pages → Deploy from branch (`main` / root)
4. URL aufrufen

## Hinweis

Zugangssystem ist clientseitig (LocalStorage) – realistisch für statische Hosts, aber nicht als Hochsicherheit gedacht.
