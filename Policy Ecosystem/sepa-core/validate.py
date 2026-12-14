import sys
from rdflib import Graph
from pyshacl import validate
d = sys.argv[1]
ont = Graph().parse(f"{d}/sepa-core.ttl")
shapes = Graph().parse(f"{d}/sepa-core-shapes.ttl")
print("ontology triples:", len(ont), "| shape triples:", len(shapes))
for f in ["sepa-core-examples.ttl", "sepa-core-examples-invalid.ttl"]:
    data = Graph().parse(f"{d}/{f}")
    conforms, rg, txt = validate(data, shacl_graph=shapes, ont_graph=ont, inference="rdfs", advanced=True)
    print(f"\n=== {f}: conforms={conforms}")
    if not conforms:
        from rdflib.namespace import SH
        for r in rg.subjects(predicate=__import__("rdflib").RDF.type, object=SH.ValidationResult):
            focus = rg.value(r, SH.focusNode); msg = rg.value(r, SH.resultMessage)
            print(" -", str(focus).split('#')[-1], "|", msg)
