OpenTTD browser build — GitHub upload

Upload the CONTENTS of this folder to your website repository, preserving
lang/ as a folder. Do not upload only the ZIP if you want to serve the game.
index.html opens openttd.html. If your site already has an index.html, keep
your existing page and link to openttd.html instead.

This export contains the finished browser artifacts, external languages,
multiplayer configuration/runtime, and the supplied license/credits.
It excludes build caches, test files, Docker data, saves and credentials.
GitHub repository storage alone does not publish a website; use your normal
static deployment or enable GitHub Pages for the folder containing these files.

MULTIPLAYER CONFIGURATION REQUIRED FOR ONLINE HOSTING
Edit multiplayer-config.js and replace:
  wss://YOUR-GATEWAY-DOMAIN.invalid/game/main
with your deployed gateway's real WSS URL. Keep the configured logical game
address paired with that gateway route. Add the exact website origin to the
gateway's ALLOWED_ORIGINS (for a project site, the origin has no /repo path).

Static hosting serves these browser files. The OpenTTD dedicated server and
WebSocket gateway must run on your own host. They cannot run from this ZIP
on GitHub Pages. Single-player does not require that backend.

The complete source, original modifications, build script, gateway/server
Dockerfiles, Compose and setup guide are in the separately delivered project:
  OpenTTD-multiplayer/
  multiplayer/README.txt
  multiplayer/VALIDATION.txt
Keep that matching source project with your release.

Deploy openttd.js, openttd.wasm and openttd.data as one matching set. If a
previous version was cached, hard-refresh the browser after the upload.
SHA256SUMS.txt records checksums of the four generated game artifacts.
