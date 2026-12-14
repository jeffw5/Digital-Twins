"""Rental market pilot, pipeline steps 4-5: status quo vs SEPA core.

A deliberately simple, transparent Monte Carlo model. Every input is a
range, not a point, and every range is either sourced or marked as an
analyst assumption. Outputs are annual renter costs from two patterns
(algorithmic rent coordination; rent-splitting credit fees) over ten
years, plus the repair (restitution) each scenario delivers.

Run: python3 rental_scenarios.py  -> writes rental_scenarios.csv and prints a summary.
"""
import csv, json, random, statistics as st

N, YEARS, SEED = 20000, 10, 20261214
random.seed(SEED)
U = random.uniform

def ramp(year, start, full_year, level):
    """Share eliminated: 0 before start, linear to `level` at full_year."""
    if year < start: return 0.0
    if year >= full_year: return level
    return level * (year - start + 1) / (full_year - start + 1)

ASSUMPTIONS = {
    "coord_base_usd_bn": "U(3.8, 6.0): CEA 2023 estimate $3.8B is a stated lower bound; upper end allows for spillover to non-user landlords that CEA excluded (assumption)",
    "coord_growth": "U(0%, 3%) per year real growth in algorithm use (assumption)",
    "coord_cut_status_quo": "U(25%, 50%) eliminated by year 3: DOJ decree still allows year-old nonpublic data; statewide bans only in NY, CA, CT (assumption)",
    "coord_cut_sepa": "U(80%, 95%) eliminated by year 3; law effective one year after enactment (SEPA Sec. 9), half effect in year 2 (assumption)",
    "split_users_m": "U(1.5, 3.0) million users: Flex alone reports 1.5 million customers (sourced lower bound)",
    "split_fee_usd_month": "U(30, 40) per user-month: Livble's reported flat fee range (sourced), applied to all providers (assumption)",
    "split_growth": "status quo U(10%, 30%) per year for 5 years, then 5% (assumption)",
    "split_fee_cut_sepa": "U(60%, 90%) fee reduction from year 2 once costs above the 36% APR benchmark count as exploitation (assumption)",
    "repair_status_quo": "$0.36B settled to date (sourced) plus U(0, 0.2) $B per year from pending cases (assumption)",
    "repair_sepa": "Civil disgorgement of U(30%, 70%) of the 2018-2025 coordination overcharge, paid over years 2-6 (assumption)",
}

rows = {k: [[] for _ in range(YEARS)] for k in ("sq_cost", "sepa_cost", "saving")}
cum_saving, sq_repair, sepa_repair, per_unit = [], [], [], []

for _ in range(N):
    base = U(3.8, 6.0); g = U(0.0, 0.03)
    cut_sq = U(0.25, 0.50); cut_sepa = U(0.80, 0.95)
    users0 = U(1.5, 3.0); fee = U(30, 40) * 12 / 1000  # $B per million users per year
    gu = U(0.10, 0.30); fee_cut = U(0.60, 0.90)
    total = 0.0
    for y in range(1, YEARS + 1):
        coord = base * (1 + g) ** (y - 1)
        e_sq = ramp(y, 1, 3, cut_sq)
        e_se = max(e_sq, ramp(y, 2, 3, cut_sepa))
        users = users0 * (1 + gu) ** min(y - 1, 5) * 1.05 ** max(0, y - 6)
        split = users * fee
        sq = coord * (1 - e_sq) + split
        se = coord * (1 - e_se) + split * (1 - (fee_cut if y >= 2 else 0))
        rows["sq_cost"][y - 1].append(sq); rows["sepa_cost"][y - 1].append(se)
        rows["saving"][y - 1].append(sq - se); total += sq - se
    cum_saving.append(total)
    sq_repair.append(0.36 + sum(U(0, 0.2) for _ in range(YEARS)))
    sepa_repair.append(base * 7 * U(0.30, 0.70))
    units_m = base * 1000 / (70 * 12)  # affected units implied by CEA's $70/month
    per_unit.append((coord * (e_se - e_sq)) * 1000 / units_m)  # $ per affected unit, year 10

def q(xs, p): return sorted(xs)[int(p * (len(xs) - 1))]
def band(xs): return {"p5": round(q(xs, .05), 2), "p50": round(q(xs, .50), 2), "p95": round(q(xs, .95), 2)}

summary = {
    "draws": N, "seed": SEED, "assumptions": ASSUMPTIONS,
    "annual_usd_bn": [{"year": y + 1, "status_quo": band(rows["sq_cost"][y]),
                       "sepa_core": band(rows["sepa_cost"][y]), "saving": band(rows["saving"][y])}
                      for y in range(YEARS)],
    "cumulative_10yr_saving_usd_bn": band(cum_saving),
    "repair_usd_bn": {"status_quo": band(sq_repair), "sepa_core": band(sepa_repair)},
    "year10_saving_per_affected_unit_usd": band(per_unit),
}
with open("rental_scenarios.csv", "w", newline="") as f:
    w = csv.writer(f)
    w.writerow(["year", "scenario", "p5_usd_bn", "p50_usd_bn", "p95_usd_bn"])
    for r in summary["annual_usd_bn"]:
        for s in ("status_quo", "sepa_core", "saving"):
            w.writerow([r["year"], s, r[s]["p5"], r[s]["p50"], r[s]["p95"]])
with open("rental_scenarios_summary.json", "w") as f:
    json.dump(summary, f, indent=2)
print(json.dumps({k: v for k, v in summary.items() if k != "assumptions"}, indent=1))
