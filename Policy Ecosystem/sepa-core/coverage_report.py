"""Validates the rental-housing stack and exports the coverage matrix.

Run: python3 coverage_report.py .   (from the folder holding the .ttl files)
Writes coverage-rental-housing.csv and prints UCA coverage today vs under SEPA.
"""
import sys, csv
from collections import defaultdict, Counter
from rdflib import Graph, Namespace
from rdflib.namespace import RDF, RDFS, SH, SKOS, DCTERMS
from pyshacl import validate

d = sys.argv[1] if len(sys.argv) > 1 else "."
SEPA = Namespace("https://enablingvalue.com/ontology/sepa-core#")
ont = Graph(); [ont.parse(f"{d}/{f}") for f in ("sepa-core.ttl", "sepa-stpa.ttl", "sepa-coverage.ttl")]
sh = Graph(); [sh.parse(f"{d}/{f}") for f in ("sepa-core-shapes.ttl", "sepa-stpa-shapes.ttl", "sepa-coverage-shapes.ttl")]
data = Graph(); [data.parse(f"{d}/{f}") for f in ("pilot-rental.ttl", "hazard-library-rental-housing.ttl", "coverage-rental-housing.ttl")]

ok, rg, _ = validate(data, shacl_graph=sh, ont_graph=ont, inference="rdfs", advanced=True)
print("full stack conforms:", ok)
for r in rg.subjects(RDF.type, SH.ValidationResult):
    print(" -", str(rg.value(r, SH.focusNode)).split("#")[-1], "|", rg.value(r, SH.resultMessage))

g = data + ont
lab = lambda x: str(g.value(x, SKOS.prefLabel) or g.value(x, RDFS.label) or str(x).split("#")[-1])
short = lambda x: str(x).split("#")[-1]
matrix = next(g.subjects(RDF.type, SEPA.CoverageMatrix))
insts = sorted(g.objects(matrix, SEPA.includesInstrument),
               key=lambda i: (["Federal", "State", "Local"].index(lab(g.value(i, SEPA.level))), lab(i)))

cov = defaultdict(lambda: {"full": [], "partial": []})
with open(f"{d}/coverage-rental-housing.csv", "w", newline="") as f:
    w = csv.writer(f)
    w.writerow(["id", "instrument", "jurisdiction", "level", "type", "legal status", "SEPA treatment",
                "covered by", "covers today", "constraints implemented", "limitation today",
                "retirement condition or rationale", "citation", "source"])
    for i in insts:
        links = []
        for cl in g.objects(i, SEPA.hasCoverage):
            u, s = g.value(cl, SEPA.coversUCA), short(g.value(cl, SEPA.strength)).replace("str_", "")
            cov[u][s].append(short(i)); links.append(f"{short(u)} ({s})")
        w.writerow([short(i), lab(i), g.value(i, SEPA.jurisdiction), lab(g.value(i, SEPA.level)),
                    lab(g.value(i, SEPA.instrumentType)), lab(g.value(i, SEPA.legalStatus)),
                    lab(g.value(i, SEPA.coverageStatus)),
                    "; ".join(sorted(lab(a) for a in g.objects(i, SEPA.coveredBy))),
                    "; ".join(sorted(links, key=lambda x: int(x.split()[0][3:]))),
                    "; ".join(sorted(short(c) for c in g.objects(i, SEPA.implementsConstraint))),
                    g.value(i, SEPA.limitation),
                    g.value(i, SEPA.retirementCondition) or g.value(i, SEPA.gapRationale) or "",
                    g.value(i, SEPA.citation), g.value(i, DCTERMS.source)])

print("instruments:", len(insts))
print("by SEPA treatment:", dict(Counter(lab(g.value(i, SEPA.coverageStatus)) for i in insts)))
print("by level:", dict(Counter(lab(g.value(i, SEPA.level)) for i in insts)))
print("\nUCA coverage by today's instruments (full = within one jurisdiction only):")
for u in sorted(g.subjects(RDF.type, SEPA.UnsafeControlAction), key=lambda x: int(short(x)[3:])):
    c = cov[u]
    print(f"  {short(u):6} full={len(c['full'])} partial={len(c['partial'])} | {lab(u)}")
