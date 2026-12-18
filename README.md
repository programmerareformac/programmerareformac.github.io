# gitmd

Private Markdown and plain-text notes that run entirely in your browser.

- Notes are stored only on your own device (in the browser), never in this repository or on any server.
- Works offline and can be installed on Android and desktop as an app.
- Optional themes: Standard (light/dark), Cyberpunk, Retro pixel and Deep sea.
- Optional encrypted backups (AES-256) that you download and keep yourself.

## Security and privacy

- **Nothing leaves your device.** The page has no server, accounts, cookies or analytics, and a Content Security Policy stops it from sending data to any other site. All fonts and icons are included.
- **Imported notes are made safe.** Markdown is sanitised before it is shown, and images from other websites are blocked until you allow them for a note.
- **Encrypted backups** use AES-256-GCM with a key derived from your passphrase (PBKDF2-SHA-256, 600,000 iterations), through the browser's built-in Web Crypto API. A forgotten passphrase cannot be recovered.
- **Notes are not encrypted inside the browser.** Anyone using your unlocked device and browser can read them. Clearing the browser's site data deletes them, so keep backups.

This repository contains only the finished app (version 1.2.0). It is published with GitHub Pages. Never upload notes or backups here; the repository is public.
