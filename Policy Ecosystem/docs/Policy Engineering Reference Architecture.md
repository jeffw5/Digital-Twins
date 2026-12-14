# Policy Engineering Reference Architecture with SEPA at the Core

Dec 14, 2026 · @jeffrey

## Purpose and scope

This reference architecture turns a short legal core (SEPA's three articles and its substance-over-form rule) into a system that senses, decides, measures and learns. The law stays simple, and the complexity lives in engineered, auditable machinery instead of hundreds of one-off statutes. It also defines a monitoring framework that scores policy impact on People and Planet. With it, today's policy stack can be evaluated and compared against a SEPA-centered replacement before anything is repealed.

Six design principles govern every component:

1. **Simple law, engineered measurement.** The statute states principles; the architecture holds the detail as versioned, testable standards.
2. **Law as code, judgment as visible.** Rules have an official machine-readable form, but interpretive steps such as thresholds, causation and liability tiers stay marked as human decisions.
3. **Control, not just compliance.** Society is modeled as a control structure (STPA), so hazards such as unaccountable concentration are found before losses occur.
4. **Holonic and polycentric.** Every level, from city to global, runs the full stack and checks its peers; no single node can capture the whole.
5. **Planet over People over Profit.** Ecological ceilings are hard constraints. Social foundations are floors. Profit is evaluated inside those limits.
6. **The architecture is an Actor.** It is subject to SEPA itself, including Article 2's transparency in proportion to power.

## Architecture at a glance

*Diagram: The legal core sets the rules; seven viewpoints do the work (reference architecture · 8 viewpoints)*

The legal core is short and stable. Knowledge, control, measurement and decision form the working pipeline. Participation and the planetary limits shape it from below, and self-governance audits all of it, the architecture included.

## Viewpoints

Eight viewpoints, in the ISO/IEC/IEEE 42010 sense, each answer one stakeholder concern. Together they cover the full policy lifecycle from law to outcome and back.

| Viewpoint | Concern it answers | Key components | Consumes | Produces | Standards and precedents |
| --- | --- | --- | --- | --- | --- |
| 1. Normative | What does the law require? | SEPA core in text and code; threshold registry; interpretation log | Legislative text, court rulings | Machine-readable rules with human-judgment points marked | OECD Rules as Code and Law as Code; Akoma Ntoso |
| 2. Knowledge | What do the words and data mean? | Shared ontology (Actor, Harm, Vulnerable Party, Concentration Hazard); knowledge graph; provenance | Raw data from every source | Comparable, traceable evidence | OWL, SKOS, PROV-O, SHACL |
| 3. Control structure | Where can the system produce harm? | STPA model of society: controllers, controlled processes, feedback; hazard and unsafe-control-action library | Ontology, Actor network | Hazards, constraints, concentration alerts | STPA/STAMP; Wymore system model |
| 4. Measurement | How much harm, to whom, for how long? | EHI engine; People and Planet indicators; SPC baselines; uncertainty propagation | Evidence, hazards | Scores with uncertainty bands; anomaly flags | GUM; SPC; Addendum H |
| 5. Decision | What should we do, and how sure are we? | Cited question-answering; scenario simulator; circuit breakers | Scores, rules, scenarios | Decision briefs; scenario comparisons; handoffs to humans | AI Circuit Breaker with MTBH; system dynamics; agent-based models |
| 6. Participation | Who is affected, and are they heard? | Stakeholder maps; deliberation tools; complaint portal; citizen enforcement | Briefs, scores | Community input, priorities, complaints | Ostrom polycentric governance; quadratic deliberation; SEPA 4.4 |
| 7. Planetary | Are we inside Earth's limits? | Boundary budgets; irreversibility register; long-horizon accounting | Earth-system data | Hard constraints for decisions; overshoot alerts | Planetary boundaries; natural capital accounting; EHI Reversibility |
| 8. Self-governance | Can the system itself be trusted? | Audit trail; capture checks; red-team results; public transparency ledger | Every viewpoint's logs | Audit reports; MTBH reports; civil-liberties findings | SEPA Article 2 and 4.2; H.4 safeguards |

## Holonic levels

*Diagram: Every level runs the full stack and audits its peers (holonic levels · 4 tiers with peer audits)*

Each node is a whole system with all eight viewpoints and also a part of the level above. Capturing one node does not capture the system, because its peers audit its methods, thresholds and scores, and the levels above and below see its data.

## Monitoring framework

The framework measures every policy against two limits. Below a **social floor**, people lack what they need. Above an **ecological ceiling**, natural systems are pushed out of their safe range. It adds a third domain, Power and Exploitation, that SEPA needs and conventional dashboards leave out. The planetary side is urgent: the [Planetary Health Check 2025](https://www.stockholmresilience.org/news--events/general-news/2025-09-24-seven-of-nine-planetary-boundaries-now-breached) found seven of nine planetary boundaries breached, all with worsening trends.

### Dimensions and indicators

| Domain | Dimension | Example indicators | US data sources | Limit type |
| --- | --- | --- | --- | --- |
| Planet | Climate | Greenhouse gas emissions; atmospheric CO2 | EPA GHG Inventory and GHGRP; NOAA | Ceiling |
| Planet | Air | PM2.5 and ozone exposure by census tract | EPA Air Quality System | Ceiling |
| Planet | Freshwater | Withdrawals versus recharge; contaminant detections (PFAS, lead) | USGS water use; EPA UCMR and SDWIS | Ceiling |
| Planet | Chemicals and novel entities | Toxic releases by facility and community | EPA Toxics Release Inventory | Ceiling |
| Planet | Land and biodiversity | Land conversion; listed-species status trends | USGS NLCD; USFWS ECOS | Ceiling |
| Planet | Nutrients and oceans | Nitrogen and phosphorus loading; coastal acidification | USGS SPARROW; NOAA | Ceiling |
| People | Health | Life expectancy; avoidable mortality; uninsured rate | CDC WONDER; Census SAHIE | Floor |
| People | Income and work | Real median wage; working-poor rate; labor share of income | BLS CPS; BEA | Floor |
| People | Housing | Rent cost burden; homelessness | Census ACS; HUD point-in-time count | Floor |
| People | Food and water | Food insecurity; drinking-water violations | USDA ERS; EPA SDWIS | Floor |
| People | Education | Outcome gaps by district funding | NCES; NAEP | Floor |
| People | Financial distress | Serious delinquency; medical debt | NY Fed Household Debt and Credit; CFPB | Floor |
| People | Justice and voice | Incarceration rate; voting access | BJS; EAC Election Administration and Voting Survey | Floor |
| Power | Wealth concentration | Top 1% share of net worth | Fed Distributional Financial Accounts | Concentration threshold |
| Power | Market concentration | Concentration ratios by industry | Census Economic Census | Concentration threshold |
| Power | Political capture | Lobbying spend linked to legislative outcomes; revolving-door moves | Senate LDA filings; FEC | Concentration threshold |
| Power | Exploitation harm | EHI totals; reparations paid versus owed | SEPA Public Harm Registry | Ceiling |

### Scoring rules

1. **Distance to limit, not raw level.** Each indicator is scored as its distance from its floor or ceiling, with a GUM uncertainty band.
2. **Always disaggregated.** Every score is broken out by geography, income, race and age, which feeds the EHI Concentration axis. An average that hides a harmed group is not a valid score.
3. **Time horizon on every indicator.** Each carries its trend, its persistence (EHI Duration) and its irreversible share (EHI Reversibility).
4. **No trading across the hierarchy.** Following Planet over People over Profit, a social gain cannot offset an ecological overshoot, and a profit gain cannot offset either. Scores are shown side by side, never netted into one number.
5. **Policy attribution is explicit.** Each change is linked to the policies that plausibly caused it, with a stated method and confidence. Where attribution is weak, the circuit breaker labels it, and no score is assigned.

## Evaluating today's policy and the SEPA transition

*Diagram: Every statute is mapped, measured and simulated before any is retired (evaluation pipeline · 7 steps, 1 feedback loop)*

The comparison is only as credible as step 4. Each scenario runs on at least two model types, such as system dynamics for long-horizon stocks and flows and agent-based models for distribution across groups. Where the models disagree beyond their uncertainty bands, the circuit breaker shows the disagreement instead of a verdict. After enactment, quasi-experimental methods such as difference-in-differences and synthetic control check the projections against what actually happened.

## Visualizing impact

Seven standard views turn the monitoring data into something a legislator, a fellow or a resident can read in under a minute. Each view shows its uncertainty and links every number to its source.

| View | Audience | What it shows | Form |
| --- | --- | --- | --- |
| People and Planet doughnut | Public, legislators | Shortfall below each social floor and overshoot above each ecological ceiling, now and projected | Radial chart: inner ring = floors, outer ring = ceilings; wedges show the gaps |
| Today versus SEPA scenario | Legislators, fellows | The same doughnut under the current policy stack and under the SEPA core, at 1, 10 and 30 years | Side-by-side doughnuts with a horizon slider |
| Policy impact card | Fellows, host offices | One bill's projected change in each dimension, groups affected, irreversible share, confidence | One-page card with signed bars and uncertainty whiskers |
| Harm map | Communities, journalists | Tract-level overlay of harm and exposure, filterable by dimension and group | Choropleth map with drill-down to sources |
| Power ledger | Public (Article 2) | Concentration, lobbying and capture indicators for each Actor above the threshold | Searchable registry with trend lines |
| Policy stack coverage | Drafters, OHM | Which existing statutes the SEPA core absorbs, which become measurement standards, and the gaps | Coverage matrix of statutes by SEPA article |
| Control charts | OHM, enforcement | Indicators against SPC baselines; recurrence after remediation | Run charts with 2-sigma and 3-sigma limits |

The second view is the one that answers your question: does replacing the current policy stack with the SEPA core make people and planet better off? It needs the scenario pipeline above to be credible. The views can be built as Data artifacts directly from the knowledge graph.

## Safeguards, risks and next steps

The biggest risk is that the architecture becomes the unaccountable concentration of power it exists to detect. Every safeguard below answers that risk or a close relative.

| Risk | Safeguard |
| --- | --- |
| Capture of the ontology, thresholds or models | Holonic nodes check one another; open ontology with public change logs; revolving-door limits for operators |
| False precision in scenario comparisons | Uncertainty bands on every view; competing models run side by side; circuit breaker blocks scores where attribution is weak |
| Mass surveillance | Data is aggregated by default; individual data only above Article 2 power thresholds or under warrant (H.4.3); annual civil-liberties audit |
| Technocracy replacing democratic judgment | Judgment points stay visible and human; Participation viewpoint feeds every decision brief |
| Gaps during the transition | Existing statutes are retired only when the coverage matrix shows the core covers them |

### Next steps

- [ ] Build the SEPA core ontology module (Actor, Harm, Vulnerable Party, Concentration Hazard, Threshold) in a dedicated SEPA repository, separate from other builds
- [ ] Pick one domain, such as drinking water or medical debt, and run the full pipeline end to end on public data
- [ ] Build the first People and Planet doughnut and policy impact card as Data artifacts
- [ ] Write the STPA control-structure model for one sector as the first hazard library entry
- [ ] Draft the policy stack coverage matrix for that domain's existing statutes

The first end-to-end run, on the rental market, is in Rental market pilot.

## Sources

- S.E.P.A. Discussion Draft v1.0 and Addenda A–H, Jeffrey Wallk, May 2026
- [OECD: Cracking the Code, Rules as Code primer](https://www.oecd.org/en/publications/cracking-the-code_3afe6ba5-en.html)
- [OECD 2026 consultation on Law as Code](https://www.oecd.org/en/events/public-consultations/2026/07/consultation-on-the-digital-provision-of-law-towards-a-shared-reference-framework-for-law-as-code.html)
- [Stockholm Resilience Centre: Planetary Health Check 2025](https://www.stockholmresilience.org/news--events/general-news/2025-09-24-seven-of-nine-planetary-boundaries-now-breached)
