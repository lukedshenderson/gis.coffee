# gis.coffee

A self-led GIS learning site, live at [gis.coffee](https://gis.coffee). Plain HTML, CSS and JavaScript with no build step. Changes pushed to `main` go live through GitHub Pages.

| Path | What it is |
|---|---|
| `/` | Home: the whole system on one page, and the five tracks |
| `/approach/` | How a small shop does big work |
| `/cloud-native/` | Track 1: DuckDB, GeoParquet, COG and PMTiles |
| `/rack/` | Track 2: PostgreSQL and GeoServer on a mini rack, private apps, safe publishing |
| `/linux/` | Track 3: the command line, GDAL, scripts and timers |
| `/field/` | Track 4: Esri field capture, ArcGIS Pro and a nightly copy |
| `/sql/` | SQL lab: ten exercises that run DuckDB in the browser |
| `/cheatsheet/`, `/glossary/` | Look things up |
| `/ship/` | Track 5: ship a small map with an AI agent |
| `/tools/` | Modern tools for ArcGIS users |
| `/stacks/` | Eight proven GIS stacks, and who each one suits |
| `/map-servers/` | GeoServer, MapServer, QGIS Server and others compared |
| `/range-requests/`, `/degrees/` | Short reads |
| `/apps/coffee-belt/` | Example public app, built the way the tracks teach |
| `/art/` | An easter egg. Not linked from anywhere, on purpose. |

## Files

- `site.css`: the look, in Solarized Dark. Phone first.
- `site.js`: menu, search, copy buttons and progress. **Add new pages to `MENU` at the top**, and search picks them up.
- `sql/lab.js`: the exercises (`TASKS`), their answers and the checker.
- `data/`: shops, districts, farms and island outlines for the lab. Shapes are stored as WKB because the browser's DuckDB can't read files with geometry written by DuckDB 2.0.

## Before you change anything

- Each page's security policy lists every site it may load from. A new library won't load until it's added there.
- Library versions are pinned. Test before raising one.
- Each track says what was tested and what wasn't. Keep that honest.
- Progress is saved under step names like `rack-6`. If you reorder stops, people's ticks move too.

## Data credits

- Shops: [Overture Maps Foundation](https://docs.overturemaps.org/attribution/)
- Seattle districts: City of Seattle, public domain
- Coffee fields: Perroy, R., & Collier, E. (2021). *2020 Update to the Hawaii Statewide Agricultural Land Use Baseline.* Hawaii State Department of Agriculture
- Elevation: Copernicus DEM GLO-30
- Island outlines: State of Hawaii
