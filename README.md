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
| `/project/` | Do your own project, with a quality checklist |
| `/resources/` | Where to go next: 24 checked resources, and how to ask for help |
| `/tools/` | Modern tools for ArcGIS users |
| `/stacks/` | Eight proven GIS stacks, and who each one suits |
| `/map-servers/` | GeoServer, MapServer, QGIS Server and others compared |
| `/range-requests/`, `/degrees/` | Short reads |
| `/apps/coffee-belt/` | Example public app, built the way the tracks teach |
| `/art/` | An easter egg. Not linked from anywhere, on purpose. |

## Files

- `site.css`: the look, in Solarized Dark. Phone first.
- `site.js`: menu, search, copy buttons and progress. **Add new pages to `MENU` at the top**, and search picks them up (except pages under `/apps/`). Also add them to the footer, which is repeated in every page.
- `sql/lab.js`: the exercises (`TASKS`), their answers and the checker.
- `data/`: shops, districts, farms and island outlines for the lab. Shapes are stored as WKB because the browser's DuckDB can't read files with geometry written by DuckDB 2.0.

## Before you change anything

- Each page's security policy lists every site it may load from. A new library won't load until it's added there.
- Library versions are pinned. Test before raising one.
- Each track says what was tested and what wasn't. Keep that honest.
- Each stop has one question with class `q`. The home page warm-up reads it from the lesson, so write questions that make sense on their own.
- Saved in the visitor's browser: `gis-steps` (ticks), `gis-when` (dates for the warm-up), `gis-lab`, `gis-lab-half` and `gis-lab-drafts` (SQL lab), `gis-langs` (cheat sheet).
- Progress is saved under step names like `rack-6`. If you reorder stops, people's ticks move too.

## Data credits

- Shops: [Overture Maps Foundation](https://docs.overturemaps.org/attribution/)
- Seattle districts: City of Seattle, public domain
- Coffee fields: Perroy, R., & Collier, E. (2021). *2020 Update to the Hawaii Statewide Agricultural Land Use Baseline.* Hawaii State Department of Agriculture
- Elevation: Copernicus DEM GLO-30. Produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved
- Island outlines: State of Hawaii
