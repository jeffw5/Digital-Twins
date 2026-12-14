# Rental market pilot: the full pipeline on public data

Dec 14, 2026 · @jeffrey

**Result:** replacing today's patchwork with the SEPA core would cut renter costs from the two tested patterns by a median **$36 billion over ten years** (90% range $26–49 billion). It would also recover about **$17 billion** in repair, against about $1.4 billion under the status quo. It would **not** end the affordability crisis: the main driver, a shortage of low-cost housing, lies outside what SEPA covers.

The pilot ran all seven pipeline steps on public data. The model is deliberately simple, every input is a stated range, and the EHI scores are analyst judgments for testing the pipeline, not findings against any company.

## Scope

The trigger is More Perfect Union's December 2026 report, [Renting On Credit](https://substack.perfectunion.us/p/renting-on-credit-how-silicon-valley), on rent "buy now, pay later" products. It reports one tenant paying a 98.5% APR, an undisclosed $25 "community fee", and a pricing vendor whose clients hold about 70% of Arizona's apartment supply. The video page itself could not be read during this run, so the pilot works from the report's written version and its earlier coverage of algorithmic rent-setting.

Two patterns are tested, at the level of practices rather than named companies:

1. **Algorithmic rent coordination:** rent recommendations built on competitors' nonpublic data, the conduct alleged in [DOJ's case against RealPage](https://www.justice.gov/opa/pr/justice-department-requires-realpage-end-sharing-competitively-sensitive-information-and), settled without an admission of wrongdoing.
2. **Rent-splitting credit and portal fees:** high-cost installment credit and junk fees sold to renters who cannot pay rent on the first of the month.

## Steps 1–2: today's policy stack, mapped to SEPA

Seven of the twelve instruments that govern these two patterns fold into SEPA Articles 1 and 2 and the substance-over-form rule. Three become measurement standards, and two are gaps SEPA does not fill. Algorithmic rent-setting alone is now the subject of bills in [21 states](https://www.newsweek.com/map-shows-the-states-fighting-potential-rent-hikes-12222577), plus a growing list of city ordinances, each with its own definitions and exemptions.

| Instrument | Level | What it does today | SEPA coverage | Covered by |
| --- | --- | --- | --- | --- |
| Sherman Act s.1, applied to shared pricing software | Federal | [DOJ settlement](https://www.npr.org/2025/11/25/g-s1-99331/realpage-rent-algorithm-limits-settlement): no real-time nonpublic data; data must be at least a year old | Absorbed | Article 1, substance over form |
| [New York S7882](https://www.morganlewis.com/fr/pubs/2025/11/new-york-bans-algorithmic-rent-setting-tools-signaling-heightened-state-antitrust-enforcement) | State | Bans rent tools that pool several landlords' pricing data | Absorbed | Article 1, substance over form |
| [California Cartwright Act amendments](https://www.wsgr.com/en/insights/new-york-prohibits-use-of-pricing-algorithms-for-rent-setting.html) | State | Sets standards for common pricing algorithms in all industries | Absorbed | Article 1, substance over form |
| [Connecticut HB 8002](https://www.bakermckenzie.com/en/insight/publications/2026/01/us-connecticut-passes-state-antitrust-statute) | State | Rent-algorithm ban, effective January 2026 | Absorbed | Article 1, substance over form |
| [City rent-algorithm bans](https://innovation.consumerreports.org/How-U.S.-States-are-Tackling-Algorithmic-Pricing.pdf) (San Francisco, Philadelphia, Minneapolis, Berkeley and others) | Local | Ordinances with differing scope | Absorbed | Article 1 |
| FTC Act s.5 and state junk-fee laws | Federal and state | Case-by-case action against deceptive or hidden fees | Absorbed | Articles 1 and 2 |
| Landlord beneficial-ownership disclosure | State and local | Patchwork; anonymous LLC ownership is common | Absorbed | Article 2 |
| State usury and lending laws on rent-splitting credit | State | Uneven; [NCLC](https://www.nclc.org/state-lawmakers-must-protect-tenants-from-rent-splitting-loans/) urges states to act | Becomes a standard | Article 1 (36% APR becomes the harm threshold) |
| State late-fee caps | State | Vary by state | Becomes a standard | Article 1 (cap becomes a harm threshold) |
| Fair Housing Act | Federal | Civil-rights law; stays in force | Becomes a standard | Article 1 (disparities feed the EHI Concentration axis) |
| Supply and subsidy programs (LIHTC, vouchers, zoning) | All levels | Main lever on affordability | Gap | None |
| Eviction process and just-cause rules | State and local | Varies widely | Gap | None |

## Step 2: the rental market as a control structure

*Diagram: Rivals' data flows up to the vendor; renter feedback barely reaches regulators (STPA control structure · 5 controllers, 4 unsafe control actions)*

The hazard is structural. Feedback that should discipline prices (renters comparing offers, landlords undercutting one another) is replaced by a channel that carries rivals' data to one vendor. The feedback that would bring regulators in runs slowly through complaints and lawsuits. SEPA closes UCA 1 and UCA 2 through Article 1 and the substance-over-form rule, UCA 3 through Article 1 with the APR threshold, and UCA 4 through continuous measurement in place of complaint-driven enforcement.

## Step 3: baseline

Half of all renter households are below the social floor, and both patterns breach the Power limits set for the pilot. The Power thresholds are placeholders for testing, recorded in the data with the judgment point that set them.

| Domain | Indicator | Latest value | Limit | Against limit | Source |
| --- | --- | --- | --- | --- | --- |
| People | Cost-burdened renter households | 22.7 million (49%), 2024, a record | 30% of income on housing | Breached | [JCHS via NLIHC](https://nlihc.org/resource/jchss-2026-state-nations-housing-report-finds-cost-burdens-renters-continue-rise-amid) |
| People | Severely cost-burdened renters | 12.1 million, 2024 | 50% of income on housing | Breached | [JCHS via MBA](https://newslink.mba.org/?p=272588) |
| People | Renters earning under $30,000 who are cost-burdened | 83% (67% severely) | 30% of income | Breached | [JCHS via Enterprise](https://www.enterprisecommunity.org/story/five-key-takeaways-2026-state-nations-housing-report) |
| People | People experiencing homelessness, one January night | 745,652 (2025), down 3.4%; chronic homelessness at a record | None set | No limit set | [HUD AHAR via NLIHC](https://nlihc.org/resource/hud-2025-annual-homelessness-assessment-report-finds-first-reduction-overall-homelessness) |
| People | Eviction filings in tracked areas (about a third of renters) | 1.23 million in 2025; one filing per 13 renter households | None set | No limit set | [Eviction Lab via Stateline](https://stateline.org/2026/04/20/evictions-fell-slightly-in-2025-but-some-areas-saw-upticks-report-finds/) |
| Power | Rent overcharge from algorithmic coordination | $70 a month (4% of rent) per affected unit; $3.8 billion in 2023, a stated lower bound | Zero (Article 1) | Breached | [White House CEA](https://bidenwhitehouse.archives.gov/cea/written-materials/2024/12/17/the-cost-of-anticompetitive-pricing-algorithms-in-rental-housing) |
| Power | Reach of one vendor's pricing products | At least 10% of all rental units; about 1 in 4 multifamily providers | None set | No limit set | [NLIHC on CEA](https://nlihc.org/resource/white-house-council-economic-advisors-releases-analysis-costs-pricing-algorithms-rental) |
| Power | Vendor clients' share of a state's apartment supply | About 70% in Arizona (as reported) | 30% (placeholder Article 2 trigger) | Breached | [More Perfect Union](https://substack.perfectunion.us/p/renting-on-credit-how-silicon-valley) |
| Power | Effective APR on rent-splitting credit | 98.5% in one reported case | 36% APR benchmark | Breached | [More Perfect Union](https://substack.perfectunion.us/p/renting-on-credit-how-silicon-valley) |
| Power | Repair delivered so far | $359.9 million in class settlements for rent paid Oct 2018 to Nov 2025; no money in the DOJ settlement | None set | No limit set | [Settlement summary via KSAT](https://www.ksat.com/news/local/2026/08/25/rented-an-apartment-between-2018-and-2025-how-to-check-whether-you-may-qualify-for-the-realpage-settlement/) |

The last row shows the repair gap. If the 2023 overcharge estimate held for each of the seven years covered, renters lost roughly $27 billion, and the settlements return about 1.4% of it. That is an order-of-magnitude comparison, not a measured total.

## Steps 4–5: status quo versus the SEPA core

*Chart: Under the SEPA core, renter costs from the two patterns fall by about four-fifths from year 3 (rental\_scenarios.py · 20,000 Monte Carlo runs, years 1–10)*

The two scenarios match in year 1 because SEPA's prohibition takes effect a year after enactment. The status quo still improves a little as the DOJ settlement and three state bans take hold, then drifts up as rent-splitting grows. Under the SEPA core, almost all of the remaining cost is the fair-price share of rent-splitting credit that the APR threshold allows.

| Input | Range used | Basis |
| --- | --- | --- |
| Coordination overcharge in the starting year | $3.8–6.0 billion | CEA's $3.8 billion is a stated lower bound; the upper end allows for higher rents at landlords who don't use the software (assumption) |
| Growth in algorithm use | 0–3% a year | Assumption |
| Overcharge removed, status quo | 25–50% by year 3 | DOJ settlement still allows year-old nonpublic data; statewide bans in three states (assumption) |
| Overcharge removed, SEPA core | 80–95% by year 3 | Nationwide rule; half effect in year 2 (assumption) |
| Rent-splitting users | 1.5–3.0 million | [Flex reports 1.5 million customers](https://www.entrepreneur.com/business-news/rent-now-pay-later-booms-soaring-housing-costs) (lower bound) |
| Fee per user per month | $30–40 | Livble's reported flat fee, applied to all providers (assumption) |
| User growth, status quo | 10–30% a year for 5 years, then 5% | Assumption |
| Fee reduction, SEPA core | 60–90% from year 2 | Fees above the 36% APR threshold count as exploitation (assumption) |
| Repair, SEPA core | 30–70% of the 2018–2025 overcharge, paid over years 2–6 | Civil disgorgement under Article 3 (assumption) |

The portal junk fees that More Perfect Union reported are not in the model: there is no national estimate of them yet. Measuring them is the first data request of the pilot.

## Impact card

Under the SEPA core, an affected household keeps about $40 a month by year 10. Repair rises more than tenfold over the status quo.

| Measure | Median | 90% range | Unit |
| --- | --- | --- | --- |
| Renter costs avoided, 10 years cumulative | 36.4 | 26.5–48.7 | $ billion |
| Renter costs avoided in year 10 | 4.9 | 3.5–6.8 | $ billion a year |
| Savings per affected unit in year 10 | 479 | 339–634 | $ a year |
| Repair returned, status quo (settled plus pending) | 1.4 | 1.1–1.7 | $ billion |
| Repair returned, SEPA Article 3 | 16.8 | 10.2–25.2 | $ billion |

### EHI scores for the two patterns

Both patterns score in tier 2 (26–50): civil liability with a possible criminal referral. Neither score's uncertainty band crosses a tier boundary, so the circuit breaker did not trip. Both are marked not yet human-reviewed, as the architecture requires before any use.

| Pattern | Breadth | Magnitude | Duration | Concentration | Reversibility | EHI score | Tier |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Algorithmic rent coordination | 0.45 | 0.25 | 0.60 | 0.60 | 0.30 | 40.8 ± 8.0 | 2 |
| Rent-splitting credit and portal fees | 0.20 | 0.45 | 0.30 | 0.80 | 0.30 | 39.3 ± 10.0 | 2 |

The two patterns reach similar scores by different routes. Coordination touches millions of units at a modest cost each over many years. Rent-splitting reaches fewer households, but at a higher cost each and aimed squarely at renters already short of cash, which drives its high Concentration score.

## Steps 6–7: limits and the pilot plan

### What SEPA does not fix

The CEA itself named the long-term shortage of affordable housing as the main reason rents rise. Since 2014 the stock of units renting under $1,400 fell by 9.3 million ([JCHS](https://www.jchs.harvard.edu/press-releases/new-report-finds-cooling-rental-markets-affordability-crisis-deepens-renters)). The $36 billion SEPA saves over ten years is real money for affected households, but it does not bring 22.7 million cost-burdened households back above the floor. Two gaps need their own instruments next to the SEPA core:

- **Supply:** subsidy, zoning and public or social housing remain separate programs. SEPA's measurement layer can still score them, so trade-offs show up on the same doughnut.
- **Eviction process:** notice, just-cause and right-to-counsel rules shape whether a cost shock becomes homelessness. Retaliatory or fee-driven filings could fall under Article 1, but the process itself needs its own rules.

### Pilot and retirement plan

1. **Pick one state with a law already in place.** New York or Connecticut gives a natural experiment: compare rents in algorithm-using buildings before and after the ban, against similar buildings in neighbouring states.
2. **Publish the pilot ontology and model.** The data files and scenario script go into the dedicated SEPA repository so others can rerun them and challenge the inputs.
3. **Replace placeholder thresholds through deliberation.** The 30% vendor-share and 36% APR limits go to tenant groups, landlords and fintech providers before any use.
4. **Get human review of the EHI scores.** An independent panel finalizes or revises both scores; the circuit breaker stays live.
5. **Retire only what the core covers.** State and city algorithm bans are retired only after two years of monitoring show the Article 1 rule holds rents at or below their level under the bans.
6. **Re-run the model yearly** against actual outcomes, using difference-in-differences on the pilot state, and publish where the projections missed.

## Pilot files and sources

Pilot files, delivered with this run: `pilot-rental.ttl` (steps 1–3 as data in the SEPA core ontology, validated by its SHACL rules), `rental_scenarios.py` (the model, seed 20261214), and `rental_scenarios.csv` plus `rental_scenarios_summary.json` (its output).

- [More Perfect Union: Renting On Credit](https://substack.perfectunion.us/p/renting-on-credit-how-silicon-valley) and [announcement post](https://x.com/MorePerfectUS/status/2128243364856262828)
- [DOJ: RealPage proposed settlement](https://www.justice.gov/opa/pr/justice-department-requires-realpage-end-sharing-competitively-sensitive-information-and) and [NPR coverage](https://www.npr.org/2025/11/25/g-s1-99331/realpage-rent-algorithm-limits-settlement)
- [White House CEA: cost of anticompetitive pricing algorithms in rental housing](https://bidenwhitehouse.archives.gov/cea/written-materials/2024/12/17/the-cost-of-anticompetitive-pricing-algorithms-in-rental-housing)
- [NLIHC summary of the CEA analysis](https://nlihc.org/resource/white-house-council-economic-advisors-releases-analysis-costs-pricing-algorithms-rental)
- [Axios: CEA notes the housing shortage as the main driver of rents](https://www.axios.com/local/houston/2025/01/06/realpage-rent-prices-doj-lawsuit)
- [NLIHC on JCHS State of the Nation's Housing 2026](https://nlihc.org/resource/jchss-2026-state-nations-housing-report-finds-cost-burdens-renters-continue-rise-amid)
- [JCHS: America's Rental Housing 2026 press release](https://www.jchs.harvard.edu/press-releases/new-report-finds-cooling-rental-markets-affordability-crisis-deepens-renters)
- [MBA NewsLink on America's Rental Housing 2026](https://newslink.mba.org/?p=272588)
- [Enterprise: takeaways from State of the Nation's Housing 2026](https://www.enterprisecommunity.org/story/five-key-takeaways-2026-state-nations-housing-report)
- [NLIHC on HUD's 2025 AHAR](https://nlihc.org/resource/hud-2025-annual-homelessness-assessment-report-finds-first-reduction-overall-homelessness)
- [Stateline on Eviction Lab 2025 filings](https://stateline.org/2026/04/20/evictions-fell-slightly-in-2025-but-some-areas-saw-upticks-report-finds/)
- [KSAT: RealPage class settlements total](https://www.ksat.com/news/local/2026/08/25/rented-an-apartment-between-2018-and-2025-how-to-check-whether-you-may-qualify-for-the-realpage-settlement/)
- [Newsweek: states targeting algorithmic rent-setting](https://www.newsweek.com/map-shows-the-states-fighting-potential-rent-hikes-12222577)
- [Morgan Lewis: New York S7882](https://www.morganlewis.com/fr/pubs/2025/11/new-york-bans-algorithmic-rent-setting-tools-signaling-heightened-state-antitrust-enforcement)
- [WSGR: New York and California laws compared](https://www.wsgr.com/en/insights/new-york-prohibits-use-of-pricing-algorithms-for-rent-setting.html)
- [Baker McKenzie: Connecticut HB 8002](https://www.bakermckenzie.com/en/insight/publications/2026/01/us-connecticut-passes-state-antitrust-statute)
- [Consumer Reports: how states are tackling algorithmic pricing](https://innovation.consumerreports.org/How-U.S.-States-are-Tackling-Algorithmic-Pricing.pdf)
- [NCLC: rent-splitting loans](https://www.nclc.org/state-lawmakers-must-protect-tenants-from-rent-splitting-loans/)
- [Entrepreneur: rent now, pay later growth](https://www.entrepreneur.com/business-news/rent-now-pay-later-booms-soaring-housing-costs)
