# SEPA Policy Dashboard: Renters

Open `index.html` in any browser. It is fully self-contained: the data, the d3 v7 chart library and the page code are embedded, and it makes no network requests.

| File | What it holds |
|---|---|
| index.html | The dashboard (generated; open this) |
| page.html | Dashboard layout and drawing code (edit this, then rebuild) |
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

Rebuild after changing any CSV, page.html or impacts.js:

    python3 build_dashboard.py

Model inputs, coverage strengths, dimension ratings, Power limits and impact pathway coefficients are pilot assumptions.
