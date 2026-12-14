# SEPA Core Ontology Module v0.1

Knowledge viewpoint module of the Policy Engineering Reference Architecture. It encodes the SEPA legal core (Article 1: no exploitation; Article 2: transparency in proportion to power; Article 3: repair comes first; rule of interpretation: substance over form) as OWL classes, SKOS vocabularies and SHACL governance rules.

Namespace: `https://enablingvalue.com/ontology/sepa-core#` (prefix `sepa:`)

## Files

| File | Purpose |
| --- | --- |
| `sepa-core.ttl` | OWL ontology and SKOS concept schemes |
| `sepa-core-shapes.ttl` | SHACL shapes: structural rules plus governance rules R1 to R4 |
| `sepa-core-examples.ttl` | Fictional valid example (water utility case); must conform |
| `sepa-core-examples-invalid.ttl` | Negative tests; each block must fail exactly one rule |
| `validate.py` | Runs both example sets through pySHACL with RDFS inference |
| `pilot-rental.ttl` | Rental market pilot, pipeline steps 1-3: policy coverage, indicators, thresholds, two patterns with EHI scores (conforms) |
| `rental_scenarios.py` | Pilot steps 4-5: Monte Carlo model, status quo vs SEPA core, 20,000 runs, seed 20261214 |
| `rental_scenarios.csv`, `rental_scenarios_summary.json` | Model output: annual p5/p50/p95 by scenario, cumulative savings, repair, assumptions |
| `sepa-stpa.ttl` | STPA module: Loss, SystemHazard, Controller, ControlAction, Feedback, UnsafeControlAction, SafetyConstraint, LossScenario, HazardLibraryEntry |
| `sepa-stpa-shapes.ttl` | Traceability rules T1-T5 (hazard to loss, UCA to hazard and constraint, constraint to article or gap, indicator coverage) |
| `hazard-library-rental-housing.ttl` | Hazard library entry HL-001: 5 losses, 6 hazards, 6 controllers, 12 control actions, 6 feedback paths, 13 UCAs, 10 constraints, 6 loss scenarios (conforms) |

| `sepa-coverage.ttl` | Coverage module: CoverageMatrix, instrument description (jurisdiction, level, type, legal status, citation, limitation, retirement condition), reified CoverageLink to UCAs with strength, new status "Retained alongside the core" |
| `sepa-coverage-shapes.ttl` | Rules M1-M4: instruments fully described and sourced; absorbed ones name an article and a measured retirement condition; retained and gap ones state why |
| `build_coverage.py` | Generates the matrix TTL from one table; reuse it for the next domain |
| `coverage-rental-housing.ttl` | Coverage matrix for HL-001: 29 instruments (11 federal, 12 state, 6 local), linked to UCAs and constraints (generated; supersedes the 12 summary instruments in `pilot-rental.ttl`) |
| `coverage_report.py`, `coverage-rental-housing.csv` | Validates the full stack, exports the matrix as CSV, and prints UCA coverage today |

Validate everything with `python3 coverage_report.py .` Validate the hazard entry alone by loading `sepa-core.ttl` + `sepa-stpa.ttl` as the ontology, both shapes files as rules, and `pilot-rental.ttl` + `hazard-library-rental-housing.ttl` as data.

## Requested core classes

| Class | SEPA source | Notes |
| --- | --- | --- |
| `sepa:Actor` (NaturalPerson, Organization, GovernmentalBody, ActorNetwork) | 2.3, Addendum G.5 | Subclass of `prov:Agent`; `sepa:controls` is transitive so holding structures are visible |
| `sepa:Harm` | 2.2 | Typed by HarmTypeScheme and HarmDimensionScheme; scored by `sepa:EHIAssessment` |
| `sepa:VulnerableParty` | 2.4 | A role, recorded through `sepa:VulnerabilityRelation` (subject, Actor, constraint basis) |
| `sepa:ConcentrationHazard` | Addendum I | An STPA hazard, not a loss; triggers duties, not penalties |
| `sepa:Threshold` | Monitoring framework | Social floor, ecological ceiling or concentration threshold; always set by a `sepa:JudgmentPoint` |

Supporting classes: Asymmetry, ExploitationEvent, Arrangement (substance over form), EHIAssessment, Indicator, Duty (Transparency, Reparation, Regenerative), LegalArticle, JudgmentPoint, PolicyInstrument (coverage matrix).

## Governance rules enforced in SHACL

- **R1 Due-process anchor:** an EHI score must carry an expanded uncertainty (Addendum H.1.3).
- **R2 Circuit breaker:** if score plus or minus uncertainty spans a tier boundary (25, 50, 75, 90), `circuitBreakerTripped` must be true.
- **R3 Visible human judgment:** every threshold names the judgment point and accountable person that set it, and scores in tiers 3 to 5 need human review.
- **R4 Article 2:** a concentration hazard must actually exceed its threshold, and its holder must carry a transparency duty.

## Run

```
pip install rdflib pyshacl
python3 validate.py .
```

Expected: the valid file conforms, and the invalid file reports five violations (R1, R2, R3 twice, R4).

## Scope and separation

This module is a standalone build for the SEPA policy-engineering architecture. It has its own namespace, repository and environment, and it shares no code, data, ontology imports or tooling with any other architecture or engineering program. Only public W3C vocabularies (OWL, SKOS, PROV-O, SHACL) are imported.

## Next build steps

1. Indicator catalogue: one `sepa:Indicator` per row of the monitoring framework, with `prov:Entity` data sources.
2. STPA module: controllers, control actions, unsafe control actions and hazards, linked to `sepa:ConcentrationHazard`.
3. Coverage matrix: load one domain's statutes as `sepa:PolicyInstrument` and classify each as absorbed, standard or gap.
4. EHI computation service: reads `sepa:EHIAssessment` inputs, writes composite score and uncertainty, and sets the circuit breaker flag.

All example Actors and values are fictional; threshold values are placeholders, not proposals.
