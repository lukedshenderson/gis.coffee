# gis.coffee

Several small, separate sites on one domain, live at [gis.coffee](https://gis.coffee). Plain HTML, CSS and JavaScript with no build step. Changes pushed to `main` go live through GitHub Pages.

| Path | What it is |
|---|---|
| `/` | Front door: links to the course and the app |
| `/education/` | A self-led GIS course |
| `/esri/` | Imagery Globe, a simple Google Earth style app built with Esri's JavaScript SDK and Calcite |
| `/art/` | An easter egg. Not linked from anywhere, on purpose. |

**Each folder owns everything it needs**: its styles, scripts, images and data. Nothing is shared, so one site can change without breaking another. To add a site, make a folder and link it from `/index.html`.

`moved.js` sends old lesson links (such as `/rack/#rack-7`) to `/education/`. The front page and `404.html` both load it. Don't reuse an old lesson name for a new top-level folder.

## Education

| Path under `/education/` | What it is |
|---|---|
| `/` | Home: the whole system on one page, and the five tracks |
| `/approach/` | How a small shop does big work |
| `/cloud-native/` | Track 1: DuckDB, GeoParquet, COG and PMTiles |
| `/rack/` | Track 2: PostgreSQL and GeoServer on a mini rack, private apps, safe publishing |
| `/linux/` | Track 3: the command line, GDAL, scripts and timers |
| `/field/` | Track 4: Esri field capture, ArcGIS Pro and a nightly copy |
| `/ship/` | Track 5: ship a small map with an AI agent |
| `/sql/` | SQL lab: ten exercises that run DuckDB in the browser |
| `/cheatsheet/`, `/glossary/` | Look things up |
| `/project/` | Do your own project, with a quality checklist |
| `/resources/` | Where to go next: 24 checked resources, and how to ask for help |
| `/tools/` | Modern tools for ArcGIS users |
| `/stacks/` | Eight proven GIS stacks, and who each one suits |
| `/map-servers/` | GeoServer, MapServer, QGIS Server and others compared |
| `/range-requests/`, `/degrees/` | Short reads |
| `/apps/coffee-belt/` | Example public app, built the way the tracks teach |

- `site.css`: the look, in Solarized Dark. Phone first.
- `site.js`: menu, search, copy buttons and progress. **Add new pages to `MENU` at the top**, and search picks them up (except pages under `/education/apps/`). Also add them to the footer, which is repeated in every page.
- `sql/lab.js`: the exercises (`TASKS`), their answers and the checker.
- `data/`: shops, districts, farms and island outlines for the lab. Shapes are stored as WKB because the browser's DuckDB can't read files with geometry written by DuckDB 2.0.
- Each track says what was tested and what wasn't. Keep that honest.
- Each stop has one question with class `q`. The home page warm-up reads it from the lesson, so write questions that make sense on their own.
- Saved in the visitor's browser: `gis-steps` (ticks), `gis-when` (dates for the warm-up), `gis-lab`, `gis-lab-half` and `gis-lab-drafts` (SQL lab), `gis-langs` (cheat sheet).
- Progress is saved under step names like `rack-6`. If you reorder stops, people's ticks move too.

## Esri app

A globe for exploring aerial imagery, kept simple on purpose. **The globe must never depend on an extra.** Labels, buildings, older imagery and measuring each load on their own and show a short message if they fail.

- `index.html` is the layout, `app.css` places things, `app.js` is the behavior. Calcite does the styling, so prefer its components and color variables.
- `places.js`: the places to explore, one line each.
- `imagery.js`: older imagery from Esri's public Wayback archive. It lists only the dates when the picture changed at the center of the view. Those are the dates Esri published it, not the dates the pictures were taken.
- The address holds the view: `#@latitude,longitude,height m,heading h,tilt t`, then a date if older imagery is showing.
- ArcGIS Maps SDK for JavaScript 5.2, which includes Calcite, loads from Esri's CDN. The version is in the script address. Esri renames modules between versions, so test before raising it.
- There's no API key or sign-in. Everything it uses is public.
- [Esri's agent skills](https://github.com/Esri/esri-developer-agent-skills) help an AI agent work on this app. They go in `.claude/skills/`, which git ignores, so copy them again on a new computer.

## Before you change anything

- Each page's security policy lists every site it may load from. A new library won't load until it's added there.
- Library versions are pinned. Test before raising one.

## Data credits

- Shops: [Overture Maps Foundation](https://docs.overturemaps.org/attribution/)
- Seattle districts: City of Seattle, public domain
- Coffee fields: Perroy, R., & Collier, E. (2021). *2020 Update to the Hawaii Statewide Agricultural Land Use Baseline.* Hawaii State Department of Agriculture
- Elevation: Copernicus DEM GLO-30. Produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved
- Island outlines: State of Hawaii
