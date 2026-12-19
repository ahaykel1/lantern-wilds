# Lantern Wilds

A top-down creature-catching adventure in expressive pixel art, built for phones. Pick a partner wildling, explore towns, trails, caves and ruins, battle wild wildlings and tamers, and catch them with lanterns.

**Play:** https://ahaykel1.github.io/lantern-wilds/

## Play offline (iPhone)

1. Open the play link in **Safari**.
2. Tap **Share**, then **Add to Home Screen**.
3. Open Lantern Wilds from your Home Screen once while you're online. After that it works in airplane mode.

The game saves on your phone. A new version downloads by itself the next time you open the game while online, and it's ready the launch after that.

## Move your save between copies

On the title screen or in the pause menu, choose **TRANSFER**:

- **COPY CODE** shows a save code. Copy it.
- In the other copy of the game, choose **TRANSFER**, then **PASTE CODE**. Paste the code and tap **Load**.

This works between the Claude version, the Home Screen app and a downloaded copy, in either direction.

## Laptop

Open the play link in Chrome, Edge or Safari. You can install it from the address bar, or save `docs/index.html`, which is the whole game in one file, and double-click it.

## Building

The game's source is `index.html` and `js/`. To rebuild the offline site in `docs/`:

```
python3 tools/build_offline.py docs/index.html --pwa
node tools/make_icons.js docs/icons   # only when the icon should change
```

The pixel font is Press Start 2P by CodeMan38, under the SIL Open Font License (`tools/press-start-2p-OFL.txt`).
