# Hazard library HL-001: rental housing

Dec 14, 2026 · @jeffrey

This is the first entry in the SEPA hazard library: a full STPA analysis of the US rental housing sector, stored as validated data in `hazard-library-rental-housing.ttl`. It traces **13 unsafe control actions** through **6 hazards** to **5 losses**, with 10 safety constraints that prevent them. Eight of those constraints can be enforced by the SEPA core alone. Two, covering eviction filings and habitability, also need rules outside it.

The main finding is that two feedback paths carry the hazard. Rivals' nonpublic data flows to a shared pricing vendor (hazardous feedback), and renters' signals reach regulators late or not at all (delayed or missing feedback). SEPA's biggest structural fix is not a new penalty. It replaces complaint-driven enforcement with continuous measurement (SC7) and ends remedies on outcomes rather than dates (SC8).

Items rest on public sources. Allegations are labelled as such and are not findings against any company.

## Step 1: losses and hazards

Every hazard leads to at least one loss, and each has an indicator from the monitoring framework that detects it.

| Hazard | L1 Housing lost | L2 Financial stability | L3 Health and safety | L4 Fair market | L5 Accountable governance | Detected by |
| --- | --- | --- | --- | --- | --- | --- |
| H1 Rents set above competitive levels through shared nonpublic data | ● | ● |  | ● |  | Algorithmic overcharge |
| H2 Housing costs exceed the 30% floor for households with no buffer | ● | ● | ● |  |  | Cost-burdened renters |
| H3 Renters carry high-cost credit or undisclosed fees to pay rent | ● | ● |  |  |  | Rent-splitting APR |
| H4 Pricing, ownership or data power concentrated without transparency |  |  |  | ● | ● | Vendor market share |
| H5 Regulators lack timely, accurate feedback on market conduct |  |  |  | ● | ● | Enforcement lag |
| H6 Unit conditions fall below habitability while rents rise |  | ● | ● |  |  | Units with physical problems |

Losses are measured by evictions and homelessness (L1), cost burden (L2), housing-condition data (L3), algorithmic overcharge (L4), and enforcement lag and repair ratio (L5).

## Step 2: control structure

*Diagram: Rivals' data flows in; renters' signals arrive late or never (HL-001 control structure · 6 controllers, 12 control actions, 6 feedback paths)*

| Controller | Control actions | Process model (what it believes or optimizes) |
| --- | --- | --- |
| Legislators | CA1 enact or amend market rules; CA2 require disclosure | Existing law covers new pricing and payment technology; harm shows up in public data one to two years late |
| Enforcers | CA3 investigate and enforce; CA4 impose and end remedies | Act on complaints and litigation; see nonpublic pricing data only through subpoena |
| Pricing vendor | CA5 issue rent recommendations; CA6 design software features | Maximize client revenue from rivals' rents and occupancy; renters' ability to pay is not in the model |
| Landlords | CA7 set rents; CA8 choose payment channel and fees; CA9 file evictions; CA10 maintain units | The recommendation is the market rate; cannot see that rivals price from the same data |
| Portal and lender | CA11 offer rent-splitting credit and set fees | Revenue grows with fees per payment and with renters' cash shortfalls |
| Housing courts | CA12 rule on eviction filings | Rule on filings as presented; fee parts of arrears are often not separated |

Feedback: F1 rivals' nonpublic data to the vendor (hazardous); F2 vacancy signals and F6 maintenance requests to landlords; F3 complaints to enforcers (delayed); F4 public statistics to legislators (delayed); F5 renters' view of coordination and total fees (missing).

## Step 3: unsafe control actions

Thirteen unsafe control actions cover all four STPA types. Most are actions taken in the wrong context; three are actions not taken; and two concern timing and duration, both on the enforcement side.

| ID | Unsafe control action | Type | Context | Hazards | Evidence and status |
| --- | --- | --- | --- | --- | --- |
| UCA1 | Vendor recommends rents built on competitors' current nonpublic data (CA5) | Providing causes hazard | Many competing landlords in one market use the same vendor | H1, H4 | Alleged by DOJ; settled Nov 2025 without admission; data must now be at least a year old |
| UCA2 | Vendor builds features that limit rent decreases or align prices (CA6) | Providing causes hazard | Vacancy rising; independent landlords would cut rents | H1 | Alleged by DOJ; settlement requires removing or redesigning such features |
| UCA3 | Landlord follows shared-data recommendations when vacancy calls for lower rents (CA7) | Providing causes hazard | Most local supply prices from the same source | H1, H2 | Alleged in class actions; $359.9 million settled without admission |
| UCA4 | Landlord routes rent through a channel with fees not disclosed at signing (CA8) | Providing causes hazard | No free payment method offered | H3 | Reported by More Perfect Union, Dec 2026 |
| UCA5 | Lender offers rent-splitting credit above 36% APR to cash-short renters (CA11) | Providing causes hazard | Renter cannot pay full rent on the due date | H2, H3 | Reported case at 98.5% APR; NCLC documents fee structures |
| UCA6 | Lender or landlord does not disclose the total cost of payment options (CA11) | Not providing causes hazard | Renter choosing how to pay | H3 | NCLC and Protect Borrowers reporting |
| UCA7 | Landlord files for eviction over arrears that are mostly fees or below a minimum (CA9) | Providing causes hazard | Arrears driven by late or payment fees | H2 | 1.23 million filings in tracked areas in 2025; fee share not yet measured |
| UCA8 | Landlord does not maintain habitability while raising rent (CA10) | Not providing causes hazard | Open repair requests or code violations | H6 | Tenant-union reporting; to be measured with housing-condition data |
| UCA9 | Enforcers act years after the conduct begins (CA3) | Too early or too late | Conduct visible only in nonpublic data | H1, H5 | Class period starts Oct 2018; DOJ suit filed 2024 |
| UCA10 | Remedy ends before the harm is shown to have stopped (CA4) | Stopped too soon or applied too long | Fixed-term monitorship with no outcome test | H1, H5 | DOJ settlement sets a three-year monitorship |
| UCA11 | Legislators do not require disclosure of ownership, vendor share and fees (CA2) | Not providing causes hazard | Anonymous ownership; one vendor serving most of a market | H4, H5 | Vendor clients reported at about 70% of Arizona supply |
| UCA12 | Legislators adopt rules tied to one technology or jurisdiction (CA1) | Providing causes hazard | Conduct can move to other data, tools or states | H1, H4 | Three state laws with different scopes; bills in 21 states |
| UCA13 | Court rules on a filing without separating fees from rent arrears (CA12) | Providing causes hazard | Arrears include payment or late fees | H2 | Analyst hypothesis, to be tested with court records |

## Safety constraints and SEPA enforcement

Every unsafe control action is prevented by at least one constraint, and every constraint names the SEPA article that enforces it and the indicator that verifies it. SC5 and SC6 also state what the SEPA core cannot cover.

| ID | Constraint | Prevents | Enforced by | Verified by | Gap outside the SEPA core |
| --- | --- | --- | --- | --- | --- |
| SC1 | Rent recommendations must not use any competitor's nonpublic data, of any age | UCA1, UCA3 | Article 1, substance over form | Algorithmic overcharge | None |
| SC2 | Pricing tools must not restrict rent decreases or align prices among competitors | UCA2 | Article 1, substance over form | Algorithmic overcharge | None |
| SC3 | Total cost of every payment option disclosed before signing; one free method always offered | UCA4, UCA6 | Articles 1 and 2 | Rent-splitting APR | None |
| SC4 | Rent-related credit above the 36% APR threshold counts as exploitation, with fees refunded | UCA5 | Articles 1 and 3 | Rent-splitting APR | None |
| SC5 | Eviction filings must state arrears net of fees and exceed a set minimum | UCA7, UCA13 | Article 1 | Eviction filings | Needs an eviction-process rule: notice, minimum arrears, fee separation |
| SC6 | No rent increase while habitability violations are open | UCA8 | Article 1 | Units with physical problems | Habitability standards stay in local housing codes |
| SC7 | Continuous measurement flags pricing anomalies within a quarter, not after litigation | UCA9 | Article 2 | Enforcement lag | None |
| SC8 | Remedies end only when indicators return to baseline, not on a fixed date | UCA10 | Article 3 | Repair ratio | None |
| SC9 | Above-threshold Actors publish ownership, vendor market share and fee schedules | UCA11 | Article 2 | Vendor market share | None |
| SC10 | Rules written by effect, not by technology or jurisdiction | UCA12 | Substance over form | Algorithmic overcharge | None |

SC1 goes further than today's DOJ settlement, which still allows nonpublic data that is at least a year old. Under the substance-over-form rule, the age of the data does not matter if the effect is coordination.

## Step 4: loss scenarios

Six scenarios explain why the unsafe control actions happen. Feedback failures appear in three of them, which is why the measurement layer matters more than any single prohibition.

| ID | Scenario | Explains | Causal factors | How it unfolds |
| --- | --- | --- | --- | --- |
| LS1 | Revenue goal without an affordability limit | UCA1, UCA2 | Process model; control algorithm | The vendor optimizes client revenue from rivals' data. Renters' ability to pay is not a variable, so recommendations rise even as cost burden worsens. |
| LS2 | Landlords cannot see the coordination | UCA3 | Feedback; process model | Each landlord sees a recommendation, not that competitors price from the same data, and treats it as the market rate. |
| LS3 | Renters cannot switch | UCA3, UCA4 | Feedback; disturbance | Renters see neither coordination nor total fees, and moving is costly, so the feedback that should discipline prices is missing. |
| LS4 | Enforcement runs on complaints | UCA9, UCA10 | Feedback; coordination | Pricing data is nonpublic, so enforcers learn of conduct through complaints and years of litigation. Remedies end on a date because no outcome indicator is tracked. |
| LS5 | Cash-flow shock to eviction | UCA5, UCA7, UCA13 | Disturbance; control algorithm | A short income gap meets a fixed due date and a late fee. High-cost credit adds fees, arrears grow, and a filing follows that does not separate fees from rent. |
| LS6 | Patchwork rules push conduct elsewhere | UCA11, UCA12 | Coordination | A ban tied to one data source, tool or state lets the same coordination move to another, so the hazard persists while each rule looks satisfied. |

## Using and extending the entry

The entry is data first and document second. Four traceability rules check it on every change: every hazard leads to a loss (T1); every unsafe control action names its hazard and evidence (T2) and has a constraint (T3); every constraint names its SEPA article or states its gap (T4); and every loss and hazard has a detecting indicator (T5). A test that deliberately removed SC5 and one hazard link was caught by T1 and T3.

Next entries should reuse the same controllers where sectors meet. Healthcare billing and consumer credit both share the lender, enforcer and court controllers, so their unsafe control actions can be compared across sectors.

Files, all in the standalone SEPA build: `sepa-stpa.ttl` (STPA module), `sepa-stpa-shapes.ttl` (rules T1–T5), and `hazard-library-rental-housing.ttl` (this entry). The entry uses the indicators in `pilot-rental.ttl`.
