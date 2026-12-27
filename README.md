# gis.coffee

Live at [gis.coffee](https://gis.coffee). Plain HTML, CSS and JavaScript with no build step. Changes pushed to `main` go live through GitHub Pages.

| Path | What it is |
|---|---|
| `/` | **Midnight Roast**, a New Year countdown on an Esri 3D globe. Time zones turn gold as the year reaches them. |
| `/gis/` | A self-led modern GIS course: a laptop track, a mini rack track, four short reads and a SQL kitchen |
| `/gis/sql/` | The SQL kitchen: eight spatial SQL exercises that run in the browser with DuckDB |
| `/art/` | An easter egg. Not linked from anywhere, on purpose. |

## Files

- `index.html`, `style.css`, `app.js`: the countdown. The 38 places are in `STOPS` at the top of `app.js`.
- `zones.json`: time zone shapes, plus the New Year 2027 clock offset for 418 places.
- `gis/gis.css`, `gis/gis.js`: shared by all the course pages.
- `gis/sql/kitchen.js`: the exercises (`ORDERS`), their answers and the checker.
- `gis/data/`: Seattle coffee shops and districts for the kitchen.

## Yearly refresh

After New Year the countdown moves on to the next year by itself, using the visitor's own time zone data. To bake in the newest rules again, rebuild `zones.json`:

1. Get `timezones-with-oceans-now.geojson` from [timezone-boundary-builder](https://github.com/evansiroky/timezone-boundary-builder/releases).
2. Simplify it with [mapshaper](https://github.com/mbloch/mapshaper): `-simplify 1.2% keep-shapes stats -clean -o format=topojson quantization=20000`
3. Give each zone `z` (its name) and `o` (its UTC offset on January 1), and update `year`, `places` and `alias`.

## Before you change anything

- Each page's security policy lists every site it may load from. A new map service or library won't load until it's added there.
- Library versions are pinned. Test before raising one.
- Only public ArcGIS layers are used, so there's no API key. Don't commit one.
- Keep the map credits on screen. They're required.

## Credits

Globe and borders: Esri and its data providers. City lights: NASA. Time zones: timezone-boundary-builder, © OpenStreetMap contributors, [ODbL](https://opendatacommons.org/licenses/odbl/). Coffee shops: [Overture Maps Foundation](https://docs.overturemaps.org/attribution/). Seattle districts: City of Seattle, public domain.
