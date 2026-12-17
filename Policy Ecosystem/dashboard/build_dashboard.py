#!/usr/bin/env python3
"""Build a self-contained index.html for the SEPA renter policy dashboard.

Reads the CSV files in this folder, page.html (the page layout), styles.css,
and the scripts it names (registry.js, releases.js, impacts.js, trust.js, shell.js), embeds the data, the d3 v7 library and a small runtime, and
writes index.html. The result has no network or external file dependencies
and opens directly in a browser.

Usage:  python3 build_dashboard.py [path/to/d3.min.js]
        (default: d3.min.js in this folder)
"""
import csv
import json
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
DATASETS = ["headline", "scenarios", "coverage", "ucas", "baseline", "dimensions", "architecture", "impact_nodes", "impact_edges", "trust_entities", "trust_history", "vmodel"]
PARAM_DEFAULTS = {"a1": 100, "a2": 100, "a3": 100, "sof": 100, "knock": 100, "start": 1, "focus": "All", "node": "",
                  "tw_t": 25, "tw_h": 25, "tw_r": 20, "tw_s": 15, "tw_p": 15, "ttype": "All", "tsector": "All", "tentity": "", "vstage": ""}

THEME = """
:root {
  --cds-gap-xs: 4px; --cds-gap-sm: 8px; --cds-gap-md: 16px; --cds-gap-xl: 32px;
  --cds-pad-xs: 4px; --cds-pad-sm: 8px; --cds-pad-md: 12px; --cds-pad-lg: 20px;
  --cds-radius: 8px;
  --cds-font-size-title: 26px; --cds-font-size-heading: 18px; --cds-font-size-body: 15px; --cds-font-size-caption: 13px;
  --cds-font-weight-medium: 600;
  --font-anthropic-serif: Georgia, 'Times New Roman', serif;
  --color-bg: #ffffff; --color-panel: #f7f6f3; --color-fg: #1f1e1c; --color-fg-muted: #6b6862;
  --color-border-line: #e3e0d9;
  --color-ok: #2e7d4f; --color-warn: #a8690b; --color-bad: #b3362b;
  --dash-color-1: #2f6fb3;
  --cds-chart-muted: #9a968e; --cds-chart-axis: #b8b4ab; --cds-chart-grid: #ebe8e1; --cds-chart-reference: #8a867e;
  --cds-text-secondary: #6b6862; --cds-surface-popover: #ffffff; --cds-border: #d9d5cc;
  --cds-shadow-popover: 0 4px 16px rgba(0,0,0,.12);
}
@media (prefers-color-scheme: dark) {
  :root {
    --color-bg: #1c1b19; --color-panel: #262522; --color-fg: #f0eee9; --color-fg-muted: #a9a59c;
    --color-border-line: #3a3834; --color-ok: #5fbf85; --color-warn: #e0a23c; --color-bad: #e8695c;
    --dash-color-1: #6aa6e8; --cds-chart-muted: #7f7b73; --cds-chart-axis: #5c5952; --cds-chart-grid: #33312d;
    --cds-chart-reference: #8f8b83; --cds-text-secondary: #a9a59c; --cds-surface-popover: #2c2b28; --cds-border: #45423d;
  }
}
html, body { margin: 0; background: var(--color-bg); color: var(--color-fg);
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; font-size: var(--cds-font-size-body); }
.pd-shell { max-width: 1280px; margin: 0 auto; padding: 24px 20px 48px; }
"""

RUNTIME = """
(function () {
  const DATA = JSON.parse(document.getElementById('pd-data').textContent);
  const DEFAULTS = JSON.parse(document.getElementById('pd-params').textContent);
  let params = Object.assign({}, DEFAULTS);
  const calcs = {}, draws = {};
  const redraw = () => Object.keys(draws).forEach((n) => dash.draw(n));
  const dash = {
    colors: ['#2f6fb3', '#8a5fb8', '#2e8b6f', '#c07a22', '#b3456b', '#4a8fa8', '#7a7f2a', '#9c5a3c'],
    data(id) {
      if (id in DATA) return { status: 'ok', data: DATA[id] };
      if (id in calcs) {
        const c = calcs[id];
        return { status: 'ok', data: c.fn(...c.inputs.map((i) => dash.data(i).data)) };
      }
      return { status: 'missing', data: [] };
    },
    calc(id, spec) { calcs[id] = spec; },
    draw(name, fn) {
      if (fn) draws[name] = fn;
      const f = draws[name];
      if (!f) return;
      document.querySelectorAll('[data-draw="' + name + '"]').forEach((el) => f(el));
    },
    onData(fn) { fn(); },
    setLink(name) { try { history.replaceState(null, '', '#' + name); } catch (e) {} },
    params() { return Object.assign({}, params); },
    setParams(v) { params = Object.assign({}, params, v); redraw(); },
    resetParams() { params = Object.assign({}, DEFAULTS); redraw(); },
  };
  window.dash = dash;
  let t;
  window.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(() => redraw(), 150); });
})();
"""


def read_rows(name):
    with open(HERE / f"{name}.csv", newline="", encoding="utf-8") as fh:
        return [{k: (v if v != "" else None) for k, v in row.items()} for row in csv.DictReader(fh)]


def main():
    d3_path = Path(sys.argv[1]) if len(sys.argv) > 1 else HERE / "d3.min.js"
    d3 = d3_path.read_text(encoding="utf-8")
    page = (HERE / "page.html").read_text(encoding="utf-8")
    for js in ["registry.js", "releases.js", "impacts.js", "trust.js", "docs.js", "vmodel.js", "shell.js"]:
        code = (HERE / js).read_text(encoding="utf-8")
        page = page.replace(f'<script src="{js}"></script>', f"<script>{code}</script>")
    css = (HERE / "styles.css").read_text(encoding="utf-8")
    page = page.replace('<link rel="stylesheet" href="styles.css">', f"<style>{css}</style>")
    data = {name: read_rows(name) for name in DATASETS}
    data_json = json.dumps(data, ensure_ascii=False).replace("</", "<\\/")
    html = (
        "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n"
        "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n"
        "<title>SEPA Policy Dashboard: Renters</title>\n"
        f"<style>{THEME}</style>\n"
        f"<script>{d3}</script>\n"
        "</head>\n<body>\n"
        f"<script type=\"application/json\" id=\"pd-data\">{data_json}</script>\n"
        f"<script type=\"application/json\" id=\"pd-params\">{json.dumps(PARAM_DEFAULTS)}</script>\n"
        "<script>window.PD_OFFLINE = true;</script>\n"
        f"<script>{RUNTIME}</script>\n"
        f"<div class=\"pd-shell\">\n{page}\n</div>\n"
        "</body>\n</html>\n"
    )
    (HERE / "index.html").write_text(html, encoding="utf-8")
    print(f"wrote {HERE / 'index.html'} ({len(html):,} bytes)")


if __name__ == "__main__":
    main()
