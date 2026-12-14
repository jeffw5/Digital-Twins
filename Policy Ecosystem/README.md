# Policy Ecosystem: SEPA policy engineering

A standalone architecture and build for engineering policy around the Systemic Exploitation Prevention Act (S.E.P.A.). It is kept separate from all other architecture and engineering work: its own namespace (`https://enablingvalue.com/ontology/sepa-core#`), files and tooling, importing only public W3C vocabularies.

Saved 2026-12-14.

## Folder map

| Folder | Contents |
| --- | --- |
| `source-drafts/` | S.E.P.A. Discussion Draft v1.0 and Addenda A-F, G and H (PDF) |
| `docs/` | Markdown exports of the working docs (see live links below) |
| `docs/diagrams/` | PNG renders of every diagram and chart, since Markdown exports drop them |
| `sepa-core/` | Ontology, SHACL rules, hazard library, coverage matrix, rental pilot data, scenario model and scripts (see `sepa-core/README.md`) |

## Docs

| File | What it is | Diagrams |
| --- | --- | --- |
| `SEPA Integrated Engineering Framework.md` | Five disciplines combined with SEPA to accelerate programs like AAAS STPF; minimal legal core | 04, 05, 06 |
| `Policy Engineering Reference Architecture.md` | Eight viewpoints, holonic levels, monitoring framework, evaluation pipeline, visualization | 01, 02, 03 |
| `Rental Market Pilot.md` | Full seven-step pipeline run on public data for the rental market | 07, 08 |
| `Hazard Library HL-001 Rental Housing.md` | STPA losses, hazards, control structure, unsafe control actions, constraints, loss scenarios | 09 |

The live, editable versions (with interactive diagrams) remain in Claude Docs:

- SEPA Integrated Engineering Framework: https://claude.ai/artifact/VnHtrcwcHxCzrRuh6D1h49
- Policy Engineering Reference Architecture (three tabs): https://claude.ai/artifact/8niuSNfJacs1z9pio3wNZ8

## Run the checks

```
cd sepa-core
pip install rdflib pyshacl
python3 validate.py .          # core ontology examples (valid and negative tests)
python3 coverage_report.py .   # full stack: pilot + hazard library + coverage matrix; writes the CSV
python3 rental_scenarios.py    # rental scenario model, seed 20261214
python3 build_coverage.py      # regenerate the coverage matrix TTL from its table
```

## Status and caveats

- Rental pilot inputs are stated ranges; EHI scores, Power thresholds and coverage strengths are analyst judgments for testing, not findings against any company.
- HL-001 still needs a tenant-screening hazard (flagged by the coverage matrix via FCRA).
