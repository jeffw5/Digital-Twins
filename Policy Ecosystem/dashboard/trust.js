// Trust measure: a trust index for individuals and institutions, built from five SEPA-aligned components.
// The transparency expected of an actor rises with the power it holds (Article 2), so the same disclosure
// earns a small actor full marks and a dominant one a failing grade.

window.pdTrust = (function () {
  const COMP = [
    { key: 'transparency', w: 'tw_t', label: 'Transparency', art: 'Article 2', desc: 'Disclosure delivered against what its power requires' },
    { key: 'harm_record', w: 'tw_h', label: 'Harm record', art: 'Article 1', desc: 'Freedom from exploitation findings (100 less its harm index)' },
    { key: 'repair', w: 'tw_r', label: 'Repair', art: 'Article 3', desc: 'Share of assessed harm repaired' },
    { key: 'substance', w: 'tw_s', label: 'Substance over form', art: 'Rule', desc: 'Absence of avoidance arrangements' },
    { key: 'responsiveness', w: 'tw_p', label: 'Responsiveness', art: 'Process', desc: 'Speed and completeness of response to findings' },
  ];
  const n = (v, d) => { const x = Number(v); return Number.isFinite(x) ? x : d; };
  const required = (power) => Math.min(100, 20 + 0.8 * power); // disclosure expected, rising with power
  function weights(p) {
    const w = { tw_t: n(p.tw_t, 25), tw_h: n(p.tw_h, 25), tw_r: n(p.tw_r, 20), tw_s: n(p.tw_s, 15), tw_p: n(p.tw_p, 15) };
    const sum = Object.values(w).reduce((a, b) => a + b, 0) || 1;
    Object.keys(w).forEach((k) => { w[k] = w[k] / sum; });
    return w;
  }
  function score(row, power, w) {
    const t = Math.min(100, (n(row.transparency, 0) / required(power)) * 100);
    const parts = { transparency: t, harm_record: n(row.harm_record, 0), repair: n(row.repair, 0), substance: n(row.substance, 0), responsiveness: n(row.responsiveness, 0) };
    const trust = COMP.reduce((a, c) => a + w[c.w] * parts[c.key], 0);
    return { parts, trust };
  }
  const tier = (v) => (v >= 80 ? 'Trusted' : v >= 60 ? 'Conditional' : v >= 40 ? 'Watch' : 'Low trust');
  return { COMP, required, weights, score, tier, n };
})();

dash.calc('trust_scores', {
  inputs: ['trust_entities', 'trust_history'],
  title: 'Trust index by actor, latest quarter',
  description: 'Weighted mean of five components (0 to 100). Transparency is disclosure delivered divided by disclosure required, and the requirement is 20 plus 0.8 times the actor’s power. Weights are set on the page and rescaled to sum to one.',
  fn: (trust_entities, trust_history) => {
    const T = window.pdTrust;
    const w = T.weights(dash.params());
    const quarters = Array.from(new Set(trust_history.map((r) => r.quarter))).sort();
    const last = quarters[quarters.length - 1], prev = quarters[quarters.length - 5];
    const r1 = (v) => Math.round(v * 10) / 10;
    return trust_entities.map((e) => {
      const power = T.n(e.power, 0);
      const now = trust_history.find((h) => h.entity === e.entity && h.quarter === last);
      const then = trust_history.find((h) => h.entity === e.entity && h.quarter === prev);
      if (!now) return null;
      const s = T.score(now, power, w);
      const s0 = then ? T.score(then, power, w).trust : null;
      return { entity: e.entity, type: e.type, sector: e.sector, role: e.role, power,
        required_disclosure: r1(T.required(power)), disclosure: T.n(now.transparency, 0),
        transparency: r1(s.parts.transparency), harm_record: r1(s.parts.harm_record), repair: r1(s.parts.repair),
        substance: r1(s.parts.substance), responsiveness: r1(s.parts.responsiveness),
        trust: r1(s.trust), tier: T.tier(s.trust), change_4q: s0 == null ? null : r1(s.trust - s0) };
    }).filter(Boolean);
  },
});

dash.calc('trust_trend', {
  inputs: ['trust_entities', 'trust_history'],
  title: 'Trust index by actor and quarter',
  description: 'The same trust index for every quarter of history, with the weights set on the page.',
  fn: (trust_entities, trust_history) => {
    const T = window.pdTrust;
    const w = T.weights(dash.params());
    const power = {}; trust_entities.forEach((e) => { power[e.entity] = T.n(e.power, 0); });
    return trust_history.filter((h) => h.entity in power).map((h) => ({ quarter: h.quarter, entity: h.entity,
      trust: Math.round(T.score(h, power[h.entity], w).trust * 10) / 10 }));
  },
});

dash.calc('trust_summary', {
  inputs: ['trust_scores'],
  title: 'Trust summary',
  description: 'Actors in view, their mean trust index, and the number with high power (60 or more) and trust under 40.',
  fn: (trust_scores) => {
    const p = dash.params();
    const rows = trust_scores.filter((r) => (!p.ttype || p.ttype === 'All' || r.type === p.ttype) && (!p.tsector || p.tsector === 'All' || r.sector === p.tsector));
    const mean = rows.length ? Math.round(10 * rows.reduce((a, r) => a + r.trust, 0) / rows.length) / 10 : 0;
    return [{ view: 'current', actors: rows.length, mean_trust: mean,
      priority: rows.filter((r) => r.power >= 60 && r.trust < 40).length,
      trusted: rows.filter((r) => r.trust >= 80).length }];
  },
});

// ---------- helpers ----------
window.pdTrustH = (function () {
  const tierColor = (t) => ({ Trusted: 'var(--color-ok)', Conditional: 'var(--dash-color-1, currentColor)', Watch: 'var(--color-warn)', 'Low trust': 'var(--color-bad)' })[t] || 'var(--cds-chart-muted)';
  const inView = (r, p) => (!p.ttype || p.ttype === 'All' || r.type === p.ttype) && (!p.tsector || p.tsector === 'All' || r.sector === p.tsector);
  const enc = (v) => String(v).replace(/%/g, '%25').replace(/&/g, '%26').replace(/=/g, '%3D');
  return { tierColor, inView, enc };
})();

// ---------- controls ----------
window.pdTrustCtlHtml = '<div class="imp-sliders">'
  + '<label>Transparency (Art. 2) <output data-out="tw_t">25</output><input class="imp-slider" type="range" name="tw_t" min="0" max="50" step="5" value="25"></label>'
  + '<label>Harm record (Art. 1) <output data-out="tw_h">25</output><input class="imp-slider" type="range" name="tw_h" min="0" max="50" step="5" value="25"></label>'
  + '<label>Repair (Art. 3) <output data-out="tw_r">20</output><input class="imp-slider" type="range" name="tw_r" min="0" max="50" step="5" value="20"></label>'
  + '<label>Substance over form <output data-out="tw_s">15</output><input class="imp-slider" type="range" name="tw_s" min="0" max="50" step="5" value="15"></label>'
  + '<label>Responsiveness <output data-out="tw_p">15</output><input class="imp-slider" type="range" name="tw_p" min="0" max="50" step="5" value="15"></label>'
  + '</div><div class="imp-row">'
  + '<label>Actors <select class="imp-select" name="ttype"><option>All</option><option>Institution</option><option>Individual</option></select></label>'
  + '<label>Sector <select class="imp-select" name="tsector"><option>All</option><option>Landlord</option><option>Technology</option><option>Finance</option><option>Data broker</option><option>Public</option><option>Nonprofit</option></select></label>'
  + '<button type="button" class="imp-btn" data-treset>Reset weights</button>'
  + '<span class="imp-k">Weights are relative; they are rescaled to sum to 100%.</span></div>';

dash.draw('trust-ctl', (el) => {
  dash.data('trust_scores');
  if (!el.querySelector('.imp-sliders')) {
    el.innerHTML = window.pdTrustCtlHtml;
    el.querySelectorAll('.imp-slider').forEach((s) => s.addEventListener('input', () => dash.setParams({ [s.name]: Number(s.value) })));
    el.querySelectorAll('.imp-select').forEach((s) => s.addEventListener('change', () => dash.setParams({ [s.name]: s.value })));
    el.querySelector('[data-treset]').addEventListener('click', () => dash.setParams({ tw_t: 25, tw_h: 25, tw_r: 20, tw_s: 15, tw_p: 15 }));
  }
  const p = dash.params();
  el.querySelectorAll('.imp-slider').forEach((s) => {
    const v = p[s.name];
    if (document.activeElement !== s && v != null) s.value = v;
    const out = el.querySelector(`[data-out="${s.name}"]`);
    if (out) out.textContent = String(v ?? s.value);
  });
  el.querySelectorAll('.imp-select').forEach((s) => { if (p[s.name] != null && document.activeElement !== s) s.value = String(p[s.name]); });
});

// ---------- summary tiles ----------
(function () {
  const put = (name, field) => dash.draw(name, (el) => {
    const d = dash.data('trust_summary');
    if (d.status !== 'ok' || !d.data || !d.data[0]) { el.textContent = '—'; return; }
    el.classList.remove('dash-skeleton');
    const v = d.data[0][field];
    el.textContent = field === 'mean_trust' ? Number(v).toFixed(1) : String(v);
  });
  put('ts-actors', 'actors'); put('ts-mean', 'mean_trust'); put('ts-priority', 'priority'); put('ts-trusted', 'trusted');
})();

// ---------- power against trust ----------
dash.draw('trust-scatter', (el) => {
  const d = dash.data('trust_scores');
  el.querySelectorAll(':scope > svg').forEach((x) => x.remove());
  if (d.status !== 'ok') { el.textContent = d.status === 'error' ? 'This chart failed to load.' : '—'; return; }
  el.classList.remove('dash-skeleton');
  const H = window.pdImpH, TH = window.pdTrustH;
  const tip = H.tip(el); tip.hidden = true;
  const p = dash.params();
  const rows = d.data.filter((r) => TH.inView(r, p));
  const sel = p.tentity || '';
  const W = Math.max(300, el.clientWidth), Hh = 360, m = { t: 16, r: 20, b: 44, l: 48 };
  const x = d3.scaleLinear().domain([0, 100]).range([m.l, W - m.r]);
  const y = d3.scaleLinear().domain([0, 100]).range([Hh - m.b, m.t]);
  const svg = d3.select(el).append('svg').attr('width', W).attr('height', Hh).attr('role', 'img')
    .attr('aria-label', 'Each actor by market or public power and trust index; the lower right holds powerful actors with low trust');
  // quadrant shading: powerful and low trust is the sousveillance priority
  svg.append('rect').attr('x', x(60)).attr('y', y(40)).attr('width', x(100) - x(60)).attr('height', y(0) - y(40))
    .style('fill', 'var(--color-bad)').style('opacity', 0.08);
  svg.append('text').attr('x', x(99)).attr('y', y(2)).attr('text-anchor', 'end').text('Priority for scrutiny: high power, low trust');
  svg.append('text').attr('x', x(1)).attr('y', y(97)).text('Trusted, little power');
  svg.append('g').attr('transform', `translate(0,${Hh - m.b})`).call(d3.axisBottom(x).ticks(W < 480 ? 5 : 10))
    .call((g) => g.selectAll('line,.domain').style('stroke', 'var(--cds-chart-axis)'));
  svg.append('g').attr('transform', `translate(${m.l},0)`).call(d3.axisLeft(y).ticks(5).tickSize(-(W - m.l - m.r)))
    .call((g) => g.select('.domain').remove()).call((g) => g.selectAll('line').style('stroke', 'var(--cds-chart-grid)'));
  svg.append('text').attr('x', (m.l + W - m.r) / 2).attr('y', Hh - 6).attr('text-anchor', 'middle').text('Power: market share, reach or office (0 to 100)');
  svg.append('text').attr('transform', `translate(12,${(m.t + Hh - m.b) / 2}) rotate(-90)`).attr('text-anchor', 'middle').text('Trust index');
  [40, 60, 80].forEach((v) => svg.append('line').attr('x1', m.l).attr('x2', W - m.r).attr('y1', y(v)).attr('y2', y(v))
    .style('stroke', 'var(--cds-chart-reference)').style('stroke-dasharray', '3 4'));
  const g = svg.append('g').selectAll('g').data(rows).join('g')
    .attr('transform', (r) => `translate(${x(r.power)},${y(r.trust)})`).style('cursor', 'pointer')
    .attr('tabindex', 0).attr('role', 'button').attr('aria-label', (r) => `${r.entity}: trust ${r.trust.toFixed(1)}, power ${r.power}. Show profile`)
    .on('click', (ev, r) => dash.setParams({ tentity: r.entity }))
    .on('keydown', (ev, r) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); dash.setParams({ tentity: r.entity }); } })
    .on('mousemove', (ev, r) => {
      const [mx, my] = d3.pointer(ev, el);
      H.lines(tip, r.entity, [[`${r.type} · ${r.sector}`, true], [`Trust ${r.trust.toFixed(1)} (${r.tier}) · power ${r.power}`],
        [`Disclosure ${r.disclosure} of ${r.required_disclosure} required`, true]]);
      H.place(el, tip, mx, my);
    })
    .on('mouseleave', () => { tip.hidden = true; });
  g.append('path').attr('d', (r) => d3.symbol(r.type === 'Individual' ? d3.symbolDiamond : d3.symbolCircle, r.entity === sel ? 200 : 110)())
    .style('fill', (r) => TH.tierColor(r.tier)).style('fill-opacity', 0.85)
    .style('stroke', (r) => (r.entity === sel ? 'var(--color-fg)' : 'var(--color-panel)')).style('stroke-width', (r) => (r.entity === sel ? 2.5 : 1));
  if (W >= 560) {
    g.append('text').attr('x', 9).attr('y', 4).style('font-size', '11px')
      .style('paint-order', 'stroke').style('stroke', 'var(--color-panel)').style('stroke-width', 3)
      .text((r) => (r.entity.length > 26 ? r.entity.slice(0, 25) + '…' : r.entity));
  }
});

// ---------- ranked list ----------
dash.draw('trust-rank', (tb) => {
  const d = dash.data('trust_scores');
  tb.replaceChildren();
  if (d.status !== 'ok') { const tr = document.createElement('tr'); const td = document.createElement('td'); td.colSpan = 9; td.textContent = d.status === 'error' ? 'This table failed to load.' : '—'; tr.append(td); tb.append(tr); return; }
  const TH = window.pdTrustH, p = dash.params();
  const rows = d.data.filter((r) => TH.inView(r, p)).sort((a, b) => a.trust - b.trust);
  rows.forEach((r) => {
    const tr = document.createElement('tr'); tr.setAttribute('data-key', r.entity); tr.className = 'pd-click' + (r.entity === p.tentity ? ' sel' : '');
    tr.tabIndex = 0;
    tr.addEventListener('click', () => dash.setParams({ tentity: r.entity }));
    tr.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') dash.setParams({ tentity: r.entity }); });
    const cells = [
      ['entity', r.entity], ['type', r.type], ['power', String(r.power)], ['trust', r.trust.toFixed(1)], ['tier', r.tier],
      ['change_4q', r.change_4q == null ? '' : (r.change_4q > 0 ? '+' : '') + r.change_4q.toFixed(1)],
      ['transparency', r.transparency.toFixed(1)], ['harm_record', r.harm_record.toFixed(1)], ['repair', r.repair.toFixed(1)],
    ];
    cells.forEach(([k, v]) => {
      const td = document.createElement('td');
      if (k === 'tier') { const s = document.createElement('span'); s.className = 'chip'; s.style.color = TH.tierColor(v); s.style.borderColor = TH.tierColor(v); s.textContent = v; td.append(s); }
      else if (k === 'trust') {
        const wrap = document.createElement('div'); wrap.className = 'pd-mbar';
        const bar = document.createElement('i'); bar.style.width = Math.max(0, Math.min(100, r.trust)) + '%'; bar.style.background = TH.tierColor(r.tier);
        const num = document.createElement('span'); num.textContent = v;
        wrap.append(bar, num); td.append(wrap);
      } else td.textContent = v;
      if (k === 'change_4q' && r.change_4q != null) td.style.color = r.change_4q > 0 ? 'var(--color-ok)' : r.change_4q < 0 ? 'var(--color-bad)' : '';
      tr.append(td);
    });
    tb.append(tr);
  });
});

// ---------- profile ----------
dash.draw('trust-profile', (el) => {
  const d = dash.data('trust_scores'), tr = dash.data('trust_trend');
  el.replaceChildren();
  if (d.status !== 'ok' || tr.status !== 'ok') { el.textContent = d.status === 'error' || tr.status === 'error' ? 'The profile failed to load.' : '—'; return; }
  el.classList.remove('dash-skeleton');
  const T = window.pdTrust, TH = window.pdTrustH, H = window.pdImpH;
  const p = dash.params();
  const inView = d.data.filter((r) => TH.inView(r, p));
  let r = d.data.find((q) => q.entity === p.tentity) || inView.slice().sort((a, b) => a.trust - b.trust)[0];
  if (!r) { el.textContent = 'No actors match these filters.'; return; }
  const head = document.createElement('div'); head.className = 'pd-prof-h';
  const nm = document.createElement('h3'); nm.textContent = r.entity;
  const sub = document.createElement('div'); sub.className = 'pd-sub'; sub.textContent = `${r.type} · ${r.sector} · ${r.role}`;
  const big = document.createElement('div'); big.className = 'pd-prof-big';
  const num = document.createElement('span'); num.className = 'big'; num.setAttribute('data-source', 'trust_scores'); num.setAttribute('data-field', 'trust');
  num.setAttribute('data-where', 'entity=' + window.pdTrustH.enc(r.entity)); num.textContent = r.trust.toFixed(1);
  const chip = document.createElement('span'); chip.className = 'chip'; chip.style.color = TH.tierColor(r.tier); chip.style.borderColor = TH.tierColor(r.tier); chip.textContent = r.tier;
  big.append(num, chip);
  head.append(nm, sub, big);
  el.append(head);

  const grid = document.createElement('div'); grid.className = 'pd-prof-grid';
  // component bars
  const comp = document.createElement('div');
  const ch = document.createElement('h4'); ch.textContent = 'Components (0 to 100)'; comp.append(ch);
  T.COMP.forEach((c) => {
    const row = document.createElement('div'); row.className = 'pd-comp';
    const lab = document.createElement('span'); lab.className = 'lab'; lab.textContent = `${c.label} · ${c.art}`; lab.title = c.desc;
    const bar = document.createElement('div'); bar.className = 'pd-mbar';
    const fill = document.createElement('i'); fill.style.width = r[c.key] + '%'; fill.style.background = 'var(--dash-color-1, currentColor)';
    const v = document.createElement('span'); v.textContent = r[c.key].toFixed(1);
    bar.append(fill, v); row.append(lab, bar); comp.append(row);
  });
  const note = document.createElement('p'); note.className = 'pd-sub';
  note.textContent = `Article 2 expects disclosure of ${r.required_disclosure.toFixed(0)} at power ${r.power}; it delivers ${r.disclosure}.`;
  comp.append(note);
  // trend
  const trendBox = document.createElement('div'); trendBox.className = 'pd-prof-trend';
  const th = document.createElement('h4'); th.textContent = 'Trust index by quarter (illustrative history)'; trendBox.append(th);
  grid.append(comp, trendBox); el.append(grid);
  const series = tr.data.filter((q) => q.entity === r.entity).sort((a, b) => a.quarter.localeCompare(b.quarter));
  const W = Math.max(240, trendBox.clientWidth || 300), Hh = 180, m = { t: 10, r: 36, b: 24, l: 32 };
  const x = d3.scalePoint().domain(series.map((q) => q.quarter)).range([m.l, W - m.r]);
  const y = d3.scaleLinear().domain([0, 100]).range([Hh - m.b, m.t]);
  const svg = d3.select(trendBox).append('svg').attr('width', W).attr('height', Hh).attr('role', 'img')
    .attr('aria-label', `Trust index for ${r.entity} over eight quarters`);
  svg.append('g').attr('transform', `translate(0,${Hh - m.b})`).call(d3.axisBottom(x)).call((g) => g.selectAll('line,.domain').style('stroke', 'var(--cds-chart-axis)'));
  svg.append('g').attr('transform', `translate(${m.l},0)`).call(d3.axisLeft(y).ticks(4).tickSize(-(W - m.l - m.r)))
    .call((g) => g.select('.domain').remove()).call((g) => g.selectAll('line').style('stroke', 'var(--cds-chart-grid)'));
  svg.append('path').datum(series).attr('d', d3.line().x((q) => x(q.quarter)).y((q) => y(q.trust)))
    .style('fill', 'none').style('stroke', TH.tierColor(r.tier)).style('stroke-width', 2.4);
  svg.append('g').selectAll('circle').data(series).join('circle').attr('cx', (q) => x(q.quarter)).attr('cy', (q) => y(q.trust)).attr('r', 3)
    .style('fill', TH.tierColor(r.tier));
  const last = series[series.length - 1];
  if (last) {
    const t = svg.append('text').attr('x', x(last.quarter) + 6).attr('y', y(last.trust) + 4);
    t.append('tspan').attr('data-source', 'trust_trend').attr('data-field', 'trust')
      .attr('data-where', `quarter=${last.quarter}&entity=${window.pdTrustH.enc(r.entity)}`).text(last.trust.toFixed(1));
  }
});
