# SEPA Policy Dashboard: Renters

Current release: **1.4.0** (see the Release notes page, or `releases.js`).

Open `index.html` in any browser. It is fully self-contained: the data, the d3 v7 chart library and the page code are embedded, and it makes no network requests.

| File | What it holds |
|---|---|
| index.html | The dashboard (generated; open this) |
| page.html | Page layout: sidebar, top bar and the nine pages (edit this, then rebuild) |
| styles.css | Page styles |
| registry.js | Version and page registry: sidebar groups, pages and links to the architecture and SEPA documents |
| releases.js | Release history, newest first |
| shell.js | Sidebar navigation, page switching, release notes and overview page list |
| trust.js | Trust measure: index, controls, power-against-trust chart, ranking and profile |
| vmodel.js | Law lifecycle (V-model) page: the V diagram, SELAW topic coverage and the artifact map |
| docs.js | The four documents in sidebar section 04, for the built-in document viewer |
| pdf/ | Those documents as PDFs: reference architecture (with the rental market pilot), SEPA integrated engineering framework, SEPA proposal v1.0, hazard library HL-001 |
| impacts.js | Impact explorer: pathway model, controls and its four charts |
| build_dashboard.py | Rebuilds index.html from page.html, the CSVs and d3.min.js |
| d3.min.js | d3 v7.9 (ISC licence), embedded at build time |
| headline.csv | Ten-year cost and repair totals, median and 90% range |
| scenarios.csv | Annual renter cost by year, current state vs SEPA core (from rental_scenarios.py) |
| coverage.csv | The 29-instrument policy stack and SEPA treatment (from coverage-rental-housing.ttl) |
| ucas.csv | HL-001 unsafe control actions traced to laws today and SEPA constraints |
| baseline.csv | Renter baseline indicators against floors and pilot Power limits |
| dimensions.csv | SAMPLE: analyst assessment of societal dimensions, current vs SEPA |
| architecture.csv | Build status of the eight architecture viewpoints for renters |
| impact_nodes.csv | SAMPLE: SEPA rules and the direct and indirect outcomes they affect, by domain |
| impact_edges.csv | SAMPLE: assumed pathway coefficients between rules and outcomes, with basis and confidence |
| trust_entities.csv | SAMPLE: illustrative archetypes (not real people or companies) and their power scores |
| vmodel.csv | Law lifecycle artifacts: SE analog, ISO/IEC 15288 process, SELAW topic, evidence, status and next step (status is an assessment of the pilot) |
| trust_history.csv | SAMPLE: made-up trust component scores by quarter for each archetype |

Rebuild after changing any CSV, page.html, styles.css or a script:

    python3 build_dashboard.py

Model inputs, coverage strengths, dimension ratings, Power limits and impact pathway coefficients are pilot assumptions.

## Releasing a new version

Follows the KE Workbench pattern:

1. Add an entry at the top of `releases.js` (version, date, title, groups of `new` / `changed` / `fixed` / `removed` items, optional `links`).
2. Bump `version` in `registry.js` to match.
3. Run `python3 build_dashboard.py`.

Documents in sidebar section 04 open inside the dashboard. The offline build shows the PDFs in `pdf/` in the browser's own viewer (with search); the hosted dashboard shows their pages as images, with page navigation and zoom. To refresh a document, replace its PDF in `pdf/` and rebuild.
