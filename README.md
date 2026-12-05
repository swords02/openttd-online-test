Join the open test: https://testflight.apple.com/join/sMZ7a4bm

How to play: https://wiki.openttd.org/en/Manual/Tutorial/

Disclaimer: This is an unofficial fan-made port of the open-source project OpenTTD.
It is not affiliated with or endorsed by the official OpenTTD team or its developers.

Open Transport Simulator, or OpenTTD, is a simulation game based upon the popular Microprose game "Transport Tycoon Deluxe", written by Chris Sawyer. It attempts to mimic the original game as closely as possible while adding new features!

- Joystick map control: adapted UI to support mobile touch.
- Pinch-to-zoom gesture: Use familiar multitouch gestures to smoothly zoom in and out of your transport networks.
- Responsive WebView experience: Runs directly in a WebView using open web technology — no extra downloads or accounts required.
- Open-source content: Includes OpenGFX, OpenSFX, and OpenMSX assets under GPLv2, ensuring a completely free and transparent gameplay experience.
- Community extensions: Supports NewGRF content and other open add-ons directly from the official OpenTTD servers.

The WebAssembly build of OpenTTD used by this app is hosted at:
👉 https://swords02.github.io/openttd-ios-web/

OpenTTD is licensed under the GNU General Public License version 2.0
This game is open-source; you can view and download the source files at https://github.com/swords02/openttd-ios-web

🧩 Credits:
- OpenTTD — Original open-source project by the OpenTTD team
- OpenGFX, OpenSFX, OpenMSX — Freely licensed asset packs
- Chris Sawyer / MicroProse — Creators of the original Transport Tycoon Deluxe
- This port — Developed by Owen Gerke

View my portfolio: https://owengerke.cc/

Visit the official OpenTTD Website: https://www.openttd.org/


iOS v2 deployment

This repository serves https://openttd.owengerke.cc/. Publish through the existing GitHub Pages source/settings; retain the custom domain and HTTPS. Do not redirect users to a new origin, clear site data, or change the app default WebKit store.

Production/play v2 runtime, languages, basesets and audio assets replace the old release. Backup Now and Restore Backup retain the iOS native bridge and existing save/config payload format, using the v2 persistence owner/queue. Automatic startup recovery of native legacy backups is preserved, importing missing files only after v2 storage is ready; existing saves/config always win. Backups retain their original scope, excluding private identity keys; identity recovery remains in the v2 vault. Persistence errors are propagated. Restores reject path traversal.

The logo reference overgrown.png is present in both old and new HTML but the image is absent from both supplied packages; its existing hide-on-error behavior is preserved. Supply the existing branding asset if available.

Gateway operator: add exactly https://openttd.owengerke.cc to ALLOWED_ORIGINS while retaining approved main/test origins. All three game routes currently return 403 for this app origin. Keep binary subprotocol, WSS and route restrictions.

Close legacy game documents before testing. Verify persistence.js?v=rejoin2 and runtime hashes after publishing. iOS company rejoin, migration, storage-failure, scene-handover and audio acceptance tests remain required. No production publishing or gateway change has been performed.
