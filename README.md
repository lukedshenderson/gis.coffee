# Santa's Lost List

A Christmas geography game on a 3D globe, live at [gis.coffee](https://gis.coffee).

Ten letters to Santa lost their addresses. Read the clue, find the place, then guess how people celebrate Christmas there. Every flight leaves a string of lights around the globe.

- **Little Elf:** pick from three places.
- **Navigator:** drop your own pin and see how far off you were.
- **Just explore:** tap anywhere for the country, height or depth, climate, time zone and tectonic plate.

## Files

| File | What it holds |
|---|---|
| `index.html` | Page structure and security policy |
| `style.css` | Styles, designed for small phones first |
| `app.js` | The game, the globe and the list of places (`STOPS`, near the top) |
| `404.html` | Shown for addresses that don't exist |

There is no build step. Changes pushed to `main` go live through GitHub Pages.

## Before you change anything

- The security policy in `index.html` lists every site the page may load from. A new map service on another domain won't load until it is added there.
- The D3, TopoJSON and country-shape files are pinned to exact versions with fingerprints. A new version needs a new fingerprint.
- Only publicly shared ArcGIS layers are used, so there is no API key. Don't commit one.
- Keep the map credits on screen. They are required.

## Credits

Maps: Esri, ArcGIS Living Atlas and their data providers. Tectonic plates: Peter Bird, Hugo Ahlenius/Nordpil. Earthquakes: USGS. City lights: NASA. Trip map: Natural Earth.
