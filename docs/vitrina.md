# Vitrina: the shop window display

The TV in the shop window shows `https://www.thekitchenstudio.gr/vitrina/`, a slideshow of our best finished
projects. The page checks for a new version every 5 minutes and reloads by itself, nobody needs to touch the TV.

## The loop

Each photo fills the top of the screen. The band under it shows the logo, the tagline, the website and Instagram, and a
ruler that fills while the photo is on. The photo zooms in very slowly. After every 5 photos one full screen scene
plays, then the photos continue.

| Scene | What it shows | Its photos |
| --- | --- | --- |
| `press` | The Villas Magazine feature | `vitrina/villas-spread.avif`, `vitrina/villas-cover.avif` |
| `online` | QR codes for the projects page and Instagram, opening hours | `erga/erga-55.avif` |
| `process` | The three steps from study to installation | `erga/erga-57.avif` |

The photos are in `src/assets/images/`. The scenes are in `src/pages/vitrina/index.astro`, their text is under
`vitrina` in `src/i18n/el.json`. The opening hours come from `BUSINESS` in `src/data.ts`, the same as on the site. The
reasons behind the sizes and the texts are in `docs/vitrina-research.md`.

## The playlist

`src/data/vitrina.json` lists the photos the TV plays, top to bottom. Only listed photos play.

```json
{
  "defaultDurationMs": 8000,
  "interstitialEvery": 5,
  "sceneDurationMs": 12000,
  "scenes": ["press", "online", "process"],
  "slides": [
    { "file": "erga-66", "room": "Κουζίνα" },
    { "file": "erga-12", "room": "Κουζίνα", "caption": "Γλυφάδα", "durationMs": 10000 }
  ]
}
```

- Add a photo: save it as AVIF in `src/assets/images/erga/` with the next free number, for example `erga-67.avif`,
  then add a line `{ "file": "erga-67", "room": "Κουζίνα" }` where it should play.
- Remove a photo from the TV: delete its line. It stays on `/erga/`.
- Reorder: move lines, the TV plays them top to bottom.
- `room` is the small label over the tagline. `caption` adds text next to it, for example `Κουζίνα · Γλυφάδα`.
- `durationMs` is how long a photo stays on screen, in milliseconds (8000 is 8 seconds). The minimum is 3000.
- `interstitialEvery` is how many photos play between two scenes, at least 1.
- `sceneDurationMs` is how long a scene stays on screen, in milliseconds. The minimum is 3000.
- `scenes` is the order the scenes play in. Remove a name to drop that scene, `[]` plays only photos.
- Deploy the site. Within 5 minutes the TV shows the change. A file name that does not exist or an unknown scene name
  stops the build.
- The 5 minute check covers this file only. A change to the text, the layout or a scene photo shows up within 24 hours,
  or right away with Reload Start URL in Remote Admin.

## Check a screen in a browser

Add `?scene=` to the address to hold one screen still: `/vitrina/?scene=photo`, `press`, `online` or `process`. Any
other value plays the normal loop. The design is 1920x1080, use a 16:9 window. Do not use these addresses on the TV,
they never reload.

## Which photos look good on the TV

Every photo fills a wide strip, 1920x860. The TV shows the full width and cuts the top and bottom, a little more from
the top.

- One clean shot per photo. Collages, drawings and logos inside the photo crop badly.
- A landscape photo 1920px wide or more is ideal. Under about 1400px it looks soft.
- Portrait photos lose more than half of their height, use one only when the middle strip works alone.
- A whole room or a striking detail (lit shelves, a stone sink, a view) beats a close-up of plain doors or walls.
- Keep the list around 20 photos, about 3 minutes, and alternate kitchens with wardrobes and bathrooms.

## Fully Kiosk Browser settings on the TV

- Web Content Settings: Start URL `https://www.thekitchenstudio.gr/vitrina/`
- Device Management: Start on Boot, Keep Screen On
- Web Auto Reload: Auto Reload on Network Reconnect, Auto Reload on Internet Reconnect
- Device Management: Scheduled Sleep 21:00, Scheduled Wakeup 09:00
- Other Settings: Restart Fully After Update, so an Android System WebView update does not leave a black screen
- Remote Administration: on, LAN only, with a password
- Android settings on the TV: turn off battery and power saving for Fully Kiosk, and turn off the TV's own screensaver
  and auto power off
- Picture: set brightness to maximum, a window gets direct daylight

## If the screen looks wrong

- Black screen or browser error: open Remote Admin on the shop network and press Reload Start URL.
- Old photos: wait 5 minutes after the deploy, or reload from Remote Admin.
