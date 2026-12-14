"""Builds coverage-rental-housing.ttl: the policy stack coverage matrix for
hazard library entry HL-001 (US rental housing), from the table below.

Each row: id, label, jurisdiction, level, type, legal status, citation,
what it does, limitation today, source URL, SEPA treatment, covered-by
articles, retirement condition or rationale, coverage links (UCA, strength),
HL-001 constraints implemented, conflicts.

Run: python3 build_coverage.py  -> writes coverage-rental-housing.ttl
"""

A1, A2, A3, SOF = "Article1_NoExploitation", "Article2_PowerTransparency", "Article3_RepairFirst", "Rule_SubstanceOverForm"
F, P = "full", "partial"
ROWS = [
 # ---------------- Federal ----------------
 ("Sherman1", "Sherman Act section 1", "United States", "federal", "statute", "in_force", "15 U.S.C. 1",
  "Prohibits contracts, combinations and conspiracies in restraint of trade.",
  "Needs proof of agreement; coordination routed through a shared vendor is litigated case by case for years.",
  "https://www.law.cornell.edu/uscode/text/15/1", "retained", [A1, SOF],
  "Antitrust law applies across the economy; SEPA Section 7(b) preserves existing antitrust remedies.",
  [("UCA1", P), ("UCA2", P), ("UCA3", P)], ["SC1", "SC2"], []),
 ("DOJRealPage", "United States v. RealPage proposed consent decree", "United States", "federal", "decree", "pending",
  "DOJ Antitrust Division proposed settlement, Nov 2025",
  "Bars real-time nonpublic data in rent recommendations; requires removing features that limit decreases or align prices; three-year monitorship.",
  "Allows nonpublic data at least a year old; binds one vendor; ends after three years regardless of outcome.",
  "https://www.justice.gov/opa/pr/justice-department-requires-realpage-end-sharing-competitively-sensitive-information-and",
  "absorbed", [A1, SOF, A3],
  "Expires on its own terms; SC1, SC2 and SC8 must already be enforced under the core before it lapses.",
  [("UCA1", P), ("UCA2", F)], ["SC1", "SC2"], []),
 ("FTC5", "FTC Act section 5", "United States", "federal", "statute", "in_force", "15 U.S.C. 45",
  "Prohibits unfair or deceptive acts or practices.",
  "Case-by-case; no rent-specific fee disclosure rule.", "https://www.law.cornell.edu/uscode/text/15/45",
  "retained", [A1, A2], "Economy-wide consumer protection; SEPA complements it.",
  [("UCA4", P), ("UCA6", P)], ["SC3"], []),
 ("CFPAUDAAP", "Consumer Financial Protection Act UDAAP authority", "United States", "federal", "statute", "in_force",
  "12 U.S.C. 5531, 5536", "Prohibits unfair, deceptive or abusive acts by consumer financial providers.",
  "Application to rent-splitting credit is untested; enforcement depends on agency priorities.",
  "https://www.law.cornell.edu/uscode/text/12/5531", "retained", [A1],
  "Economy-wide consumer finance law; SEPA complements it.", [("UCA5", P), ("UCA6", P)], ["SC3", "SC4"], []),
 ("TILA", "Truth in Lending Act", "United States", "federal", "statute", "in_force", "15 U.S.C. 1601 et seq.",
  "Requires disclosure of credit cost, including APR.",
  "Whether rent-splitting products count as credit under it is unsettled; disclosure does not cap cost.",
  "https://www.law.cornell.edu/uscode/text/15/1601", "standard", [A1],
  "", [("UCA6", P)], ["SC3"], []),
 ("FHA", "Fair Housing Act", "United States", "federal", "statute", "in_force", "42 U.S.C. 3601 et seq.",
  "Prohibits discrimination in housing, including discriminatory effects.",
  "Addresses who is harmed, not the price-coordination or fee mechanisms in HL-001.",
  "https://www.law.cornell.edu/uscode/text/42/3601", "retained", [A1],
  "Civil-rights law; its disparity data feeds the EHI Concentration axis.", [], [], []),
 ("FCRA", "Fair Credit Reporting Act (tenant screening)", "United States", "federal", "statute", "in_force",
  "15 U.S.C. 1681 et seq.", "Sets accuracy and dispute duties for consumer reports, including tenant screening.",
  "Covers a hazard HL-001 does not yet model: inaccurate screening reports that deny housing. Add a UCA in the next revision.",
  "https://www.law.cornell.edu/uscode/text/15/1681", "retained", [A1],
  "Economy-wide credit-reporting law; flagged as a missing hazard for HL-001 v0.2.", [], [], []),
 ("CARES4024", "CARES Act 30-day notice to vacate", "United States", "federal", "statute", "in_force",
  "15 U.S.C. 9058(c)", "Requires 30 days' notice to vacate for nonpayment in covered (federally backed) properties.",
  "Applies only to covered properties; does not separate fees from rent arrears.",
  "https://www.law.cornell.edu/uscode/text/15/9058", "standard", [A1],
  "", [("UCA7", P)], ["SC5"], []),
 ("CTA", "Corporate Transparency Act beneficial-ownership reporting", "United States", "federal", "statute", "narrowed",
  "31 U.S.C. 5336; FinCEN final rule, Aug 2026",
  "Was meant to require companies to report their beneficial owners.",
  "FinCEN's August 2026 final rule exempts all US companies, so anonymous LLC landlords report nothing federally.",
  "https://corpgov.law.harvard.edu/2026/08/27/fincen-permanently-eliminates-boi-reporting-requirements-for-us-companies-and-us-persons/",
  "absorbed", [A2],
  "Article 2 ownership disclosure in force for all above-threshold landlords, with the public registry populated for two years.",
  [], [], []),
 ("LIHTC", "Low-Income Housing Tax Credit", "United States", "federal", "program", "in_force", "26 U.S.C. 42",
  "Tax credit financing for affordable rental housing.", "Supply instrument; does not address coordination or fees.",
  "https://www.law.cornell.edu/uscode/text/26/42", "gap", [],
  "Supply is outside the SEPA core; SEPA's measurement layer can still score it.", [], [], []),
 ("HCV", "Housing Choice Voucher program (Section 8)", "United States", "federal", "program", "in_force", "42 U.S.C. 1437f",
  "Rental assistance for low-income households.", "Underfunded relative to need; does not address coordination or fees.",
  "https://www.law.cornell.edu/uscode/text/42/1437f", "gap", [],
  "Subsidy is outside the SEPA core; SEPA's measurement layer can still score it.", [], [], []),
 # ---------------- State ----------------
 ("NYS7882", "New York S7882 algorithmic rent-setting ban", "New York", "state", "statute", "in_force",
  "S7882 / A1417-B (2025), amending the Donnelly Act",
  "Bans rent tools that use several landlords' pricing or supply data, public or not.",
  "Applies only in New York; exempts government-regulated housing programs.",
  "https://www.morganlewis.com/fr/pubs/2025/11/new-york-bans-algorithmic-rent-setting-tools-signaling-heightened-state-antitrust-enforcement",
  "absorbed", [A1, SOF],
  "Two years of monitoring show rents in previously algorithm-priced buildings at or below their level under the ban.",
  [("UCA1", F), ("UCA3", F)], ["SC1"], []),
 ("CAAB325", "California AB 325 common pricing algorithm amendments", "California", "state", "statute", "in_force",
  "AB 325, Stats. 2025 ch. 338, amending the Cartwright Act",
  "Bars using or distributing a common pricing algorithm as part of a restraint of trade, or to coerce adoption of its recommendations; eases pleading.",
  "Needs an agreement or coercion; does not ban shared-data pricing tools outright.",
  "https://open.pluralpolicy.com/ca/bills/20252026/AB325", "absorbed", [A1, SOF],
  "Two years of monitoring show no coordination overcharge in California markets under SC1.",
  [("UCA1", P), ("UCA3", P)], ["SC1"], []),
 ("CASB763", "California SB 763 Cartwright Act penalties", "California", "state", "statute", "in_force", "SB 763 (2025)",
  "Raises criminal and civil penalties for Cartwright Act violations.",
  "Penalties are not calibrated to measured harm.",
  "https://pillsburylaw.com/en/news-and-insights/ab-325-shared-pricing-algorithms-liability-california.html",
  "absorbed", [A1, A3], "EHI-calibrated remedies in force under SEPA Section 5 for two years.",
  [], [], []),
 ("CTHB8002", "Connecticut HB 8002 rent-algorithm ban", "Connecticut", "state", "statute", "in_force",
  "HB 8002, effective Jan 1, 2026", "Prohibits certain algorithmic rent-setting in residential housing.",
  "Applies only in Connecticut.",
  "https://www.bakermckenzie.com/en/insight/publications/2026/01/us-connecticut-passes-state-antitrust-statute",
  "absorbed", [A1, SOF],
  "Two years of monitoring show rents in previously algorithm-priced buildings at or below their level under the ban.",
  [("UCA1", F), ("UCA3", F)], ["SC1"], []),
 ("CAAB1482", "California Tenant Protection Act", "California", "state", "statute", "in_force", "AB 1482 (2019); Civ. Code 1947.12",
  "Caps annual increases at 5% plus regional CPI, up to 10%; just-cause eviction for covered units.",
  "Limits how far rents rise, not how they are set; many units exempt.",
  "https://oag.ca.gov/rentcaps", "retained", [],
  "Rent-level regulation is a separate policy choice outside the SEPA core.", [("UCA3", P), ("UCA7", P)], [], []),
 ("ORSB608", "Oregon statewide rent stabilization", "Oregon", "state", "statute", "in_force", "SB 608 (2019); ORS 90.323",
  "Caps annual increases at 7% plus CPI, up to 10%; 2026 cap 9.5%.",
  "Newer buildings exempt; limits rent growth, not coordination.",
  "https://www.oregon.gov/das/OEA/Pages/Rent-Stabilization.aspx", "retained", [],
  "Rent-level regulation is a separate policy choice outside the SEPA core.", [("UCA3", P)], [], []),
 ("WARent", "Washington statewide rent stabilization", "Washington", "state", "statute", "in_force", "Washington rent stabilization law (2025)",
  "Caps annual increases at 7% plus CPI, up to 10%; 2026 cap 9.683%.",
  "Limits rent growth, not coordination; preempts stricter local caps.",
  "https://krdo.com/stacker-real-estate/2026/09/14/states-that-cap-rent-increases-and-where-support-for-rent-control-is-building/",
  "retained", [], "Rent-level regulation is a separate policy choice outside the SEPA core.", [("UCA3", P)], [], []),
 ("NYRPL238a", "New York late-fee limit", "New York", "state", "statute", "in_force", "Real Property Law 238-a (2019)",
  "Limits late fees to $50 or 5% of monthly rent, whichever is less.",
  "Does not cover payment-portal or rent-splitting fees.",
  "https://www.nysenate.gov/legislation/laws/RPP/238-A", "standard", [A1],
  "", [("UCA7", P)], ["SC5"], []),
 ("NYGoodCause", "New York Good Cause Eviction", "New York", "state", "statute", "in_force", "Good Cause Eviction law (2024)",
  "Treats increases above 5% plus inflation, or 10%, as potentially unreasonable and requires cause for eviction in covered areas.",
  "Applies in New York City and opt-in localities only.",
  "https://krdo.com/stacker-real-estate/2026/09/14/states-that-cap-rent-increases-and-where-support-for-rent-control-is-building/",
  "gap", [], "Eviction-process rules sit outside the SEPA core (HL-001 SC5 gap).", [("UCA7", P)], ["SC5"], []),
 ("NYLLCTA", "New York LLC Transparency Act", "New York", "state", "statute", "in_force", "Effective Jan 1, 2026",
  "Requires beneficial-ownership disclosure by certain LLCs registered in New York.",
  "Scope limited to certain LLCs; not public; one state.",
  "https://www.troutman.com/insights/relief-is-real-but-not-universal-fincen-permanently-ends-boi-reporting-for-us-companies/",
  "absorbed", [A2], "Article 2 public ownership registry covers all above-threshold landlords for two years.",
  [("UCA11", P)], ["SC9"], []),
 ("StateUsury", "State usury and small-loan laws applied to rent-splitting", "Various states", "state", "statute", "in_force",
  "Varies by state", "Cap interest and fees on consumer loans where they apply.",
  "Coverage of rent-splitting products is uneven; NCLC urges states to act.",
  "https://www.nclc.org/state-lawmakers-must-protect-tenants-from-rent-splitting-loans/", "standard", [A1],
  "", [("UCA5", P)], ["SC4"], []),
 ("ILPreempt", "Illinois Rent Control Preemption Act", "Illinois", "state", "statute", "in_force", "50 ILCS 825",
  "Bars local governments from regulating rent amounts.",
  "Blocks local rent stabilization; repeal bills (e.g., SB 1260) have not advanced.",
  "https://ilga.gov/ftp/legislation/104/BillStatus/HTML/10400SB1260.html", "gap", [],
  "Rent-level regulation is outside the SEPA core; SEPA neither requires nor bars local rent caps.", [], [], []),
 # ---------------- Local ----------------
 ("SFOrd", "San Francisco algorithmic rent-setting ordinance", "San Francisco, CA", "local", "ordinance", "in_force", "2024 ordinance",
  "Bans algorithmic devices that set rents from nonpublic competitor data.", "One city.",
  "https://innovation.consumerreports.org/How-U.S.-States-are-Tackling-Algorithmic-Pricing.pdf", "absorbed", [A1, SOF],
  "Two years of monitoring under SC1 show no coordination overcharge in the city.", [("UCA1", F), ("UCA3", F)], ["SC1"], []),
 ("PhillyOrd", "Philadelphia algorithmic rent-setting ordinance", "Philadelphia, PA", "local", "ordinance", "in_force", "2024 ordinance",
  "Restricts algorithmic rent-setting.", "One city.",
  "https://innovation.consumerreports.org/How-U.S.-States-are-Tackling-Algorithmic-Pricing.pdf", "absorbed", [A1, SOF],
  "Two years of monitoring under SC1 show no coordination overcharge in the city.", [("UCA1", F), ("UCA3", F)], ["SC1"], []),
 ("MplsOrd", "Minneapolis algorithmic rent-setting ordinance", "Minneapolis, MN", "local", "ordinance", "in_force", "2025 ordinance",
  "Bans algorithmic rental price-fixing software.", "One city.",
  "https://www.yahoo.com/news/cities-lead-bans-algorithmic-rent-100021808.html", "absorbed", [A1, SOF],
  "Two years of monitoring under SC1 show no coordination overcharge in the city.", [("UCA1", F), ("UCA3", F)], ["SC1"], []),
 ("BerkeleyOrd", "Berkeley algorithmic rent-setting ordinance", "Berkeley, CA", "local", "ordinance", "paused", "2025 ordinance",
  "Restricts algorithmic rent-setting.", "Enforcement stood down after a vendor lawsuit.",
  "https://innovation.consumerreports.org/How-U.S.-States-are-Tackling-Algorithmic-Pricing.pdf", "absorbed", [A1, SOF],
  "Two years of monitoring under SC1 show no coordination overcharge in the city.", [("UCA1", P)], ["SC1"], []),
 ("ChicagoRLTO", "Chicago Residential Landlord and Tenant Ordinance", "Chicago, IL", "local", "ordinance", "in_force", "Municipal Code ch. 5-12",
  "Caps late fees at $10 on the first $500 of rent plus 5% above that; repair-and-deduct up to $500 or half a month's rent.",
  "Does not cover payment-portal fees; repair remedies depend on tenants acting.",
  "https://www.chicago.gov/content/dam/city/depts/doh/RLTO/RLTO%20Summary_2023_EN_FINAL.pdf", "standard", [A1],
  "", [("UCA7", P), ("UCA8", P)], ["SC5", "SC6"], []),
 ("CookRTLO", "Cook County Residential Tenant Landlord Ordinance", "Cook County, IL", "local", "ordinance", "in_force", "Effective June 1, 2021",
  "Caps late fees ($10 on the first $1,000 of rent, 5% above); requires payments to be applied to rent before other charges.",
  "Enforced only through private lawsuits.", "https://www.cookcountyil.gov/rtlo", "standard", [A1],
  "", [("UCA7", P), ("UCA13", P)], ["SC5"], []),
]

HEAD = """@prefix sepa: <https://enablingvalue.com/ontology/sepa-core#> .
@prefix hl:   <https://enablingvalue.com/ontology/sepa-core/hazard-library/rental-housing#> .
@prefix cov:  <https://enablingvalue.com/ontology/sepa-core/coverage/rental-housing#> .
@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .
@prefix dct:  <http://purl.org/dc/terms/> .

# =====================================================================
# Policy stack coverage matrix for HL-001 (US rental housing).
# GENERATED by build_coverage.py - edit the table there, not this file.
# Supersedes the 12 summary instruments in pilot-rental.ttl.
# Coverage strengths are analyst judgments for the pilot.
# =====================================================================

cov:Matrix a sepa:CoverageMatrix ;
    rdfs:label "Policy stack coverage matrix: rental housing (HL-001)" ;
    sepa:forEntry hl:Entry ;
    sepa:includesInstrument {members} .
"""

def lit(s): return '"' + s.replace('\\', '\\\\').replace('"', '\\"') + '"'

def build():
    out = [HEAD.format(members=", ".join(f"cov:{r[0]}" for r in ROWS))]
    for (i, label, jur, lvl, typ, st, cit, does, lim, src, status, arts, why, links, scs, conf) in ROWS:
        t = [f"cov:{i} a sepa:PolicyInstrument ;", f"    rdfs:label {lit(label)} ;",
             f"    sepa:jurisdiction {lit(jur)} ; sepa:level sepa:lvl_{lvl} ;",
             f"    sepa:instrumentType sepa:it_{typ} ; sepa:legalStatus sepa:ls_{st} ;",
             f"    sepa:citation {lit(cit)} ;", f"    sepa:whatItDoes {lit(does)} ;", f"    sepa:limitation {lit(lim)} ;",
             f"    dct:source <{src}> ;", f"    sepa:coverageStatus sepa:cs_{status} ;"]
        if arts: t.append("    sepa:coveredBy " + ", ".join(f"sepa:{a}" for a in arts) + " ;")
        if status == "absorbed": t.append(f"    sepa:retirementCondition {lit(why)} ;")
        elif status in ("retained", "gap"): t.append(f"    sepa:gapRationale {lit(why)} ;")
        if scs: t.append("    sepa:implementsConstraint " + ", ".join(f"hl:{s}" for s in scs) + " ;")
        if conf: t.append("    sepa:conflictsWith " + ", ".join(f"cov:{c}" for c in conf) + " ;")
        if links: t.append("    sepa:hasCoverage " + ", ".join(f"cov:{i}_{u}" for u, _ in links) + " ;")
        t[-1] = t[-1].rstrip(" ;") + " ."
        out.append("\n".join(t))
        for u, s in links:
            out.append(f"cov:{i}_{u} a sepa:CoverageLink ; sepa:coversUCA hl:{u} ; sepa:strength sepa:str_{s} .")
    return "\n\n".join(out) + "\n"

if __name__ == "__main__":
    open("coverage-rental-housing.ttl", "w").write(build())
    print(f"wrote coverage-rental-housing.ttl with {len(ROWS)} instruments")
