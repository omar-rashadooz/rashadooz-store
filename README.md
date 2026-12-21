# RASHADOOZ STORE

RASHADOOZ STORE is an Arabic, right-to-left app store built with HTML, CSS, and vanilla JavaScript. It uses a dark visual theme with red branding, white text, gray app cards, and the Cairo font.

## Features

- RASHADOOZ STORE branding and logo.
- Responsive Arabic RTL interface.
- Dark theme using red, black, white, and gray.
- Dedicated details page for each application.
- App search.
- Four-image application gallery.
- Download button using the URL configured for each app.
- Save-for-later list stored in the visitor's browser with `localStorage`.
- No database or backend required.

## Project Structure

```text
.
├── index.html
├── styles.css
├── app.js
├── apps.json
├── site-config.js
├── favicon.svg
├── assets/
│   ├── fonts/
│   │   ├── Cairo-Bold.ttf
│   │   └── Cairo-Black.ttf
│   └── branding/
│       └── rashadooz-store-logo.webp
└── apps/
    └── 1/
        ├── name-1.txt
        ├── description-1.txt
        ├── logo-1.png
        ├── background-1.png
        ├── 1-1.png
        ├── 2-1.png
        ├── 3-1.png
        └── 4-1.png
```

## Application Assets

Each application has its own folder inside `apps/`. The folder name is the application's numeric ID.

For example, the files for application ID `2` must be placed in `apps/2/` and named as follows:

```text
name-2.txt
description-2.txt
logo-2.png
background-2.png
1-2.png
2-2.png
3-2.png
4-2.png
```

Replace `2` in the filenames with the relevant application ID.

| File | Description |
|---|---|
| `name-ID.txt` | Application name |
| `description-ID.txt` | Short application description |
| `logo-ID.png` | Application logo |
| `background-ID.png` | Header background displayed on the app details page |
| `1-ID.png` to `4-ID.png` | The four application screenshots |

## Registering an Application

Every application must also be registered in `apps.json`. Add an entry to the `apps` array:

```json
{
  "apps": [
    {
      "id": 1,
      "downloadUrl": "https://github.com/USER/REPO/releases/download/v1/app.apk",
      "version": "1.0.0",
      "size": "25 MB"
    },
    {
      "id": 2,
      "downloadUrl": "https://github.com/USER/REPO/releases/download/v1/app2.apk",
      "version": "1.0.0",
      "size": "18 MB"
    }
  ]
}
```

- `id`: Must match the application's folder name.
- `downloadUrl`: Direct URL to the downloadable application file.
- `version`: Application version displayed by the store.
- `size`: Application file size displayed by the store.

Use a direct download URL, not just the repository page URL. If a download is not available yet, leave `downloadUrl` empty.

**Important:** GitHub Pages does not automatically discover application folders. Every application must be listed in `apps.json`.
