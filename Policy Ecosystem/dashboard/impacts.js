// Impact explorer: direct and indirect impacts of the SEPA rules across domains.
// Model: levers (0-100% strength) drive direct outcomes; direct outcomes drive
// indirect outcomes through the impact pathway edges, scaled by the knock-on setting.

window.pdImp = (function () {
  const LEVERS = ['L_A1', 'L_A2', 'L_A3', 'L_SOF'];
  const DOMAINS = ['People', 'Planet', 'Power', 'Economy', 'Governance'];
  function num(v, d) { const n = Number(v); return Number.isFinite(n) ? n : d; }
  function settings(p) {
    return {
      L_A1: num(p.a1, 100) / 100, L_A2: num(p.a2, 100) / 100, L_A3: num(p.a3, 100) / 100, L_SOF: num(p.sof, 100) / 100,
      knock: num(p.knock, 100) / 100, start: num(p.start, 1),
    };
  }
  // Effects by node for one set of lever strengths, attributed to each lever.
  function solve(nodes, edges, s) {
    const ids = nodes.map((n) => n.node);
    const incoming = {}; ids.forEach((id) => { incoming[id] = []; });
    edges.forEach((e) => { if (incoming[e.to]) incoming[e.to].push(e); });
    const depth = {}, done = new Set(), order = [];
    function visit(id) {
      if (done.has(id)) return depth[id];
      done.add(id);
      const ins = incoming[id] || [];
      depth[id] = ins.length ? 1 + Math.max(...ins.map((e) => visit(e.from))) : 0;
      order.push(id);
      return depth[id];
    }
    ids.forEach(visit);
    const by = {}; // by[node][lever] = effect %
    order.forEach((id) => {
      by[id] = {};
      LEVERS.forEach((L) => {
        if (id === L) { by[id][L] = s[L] * 100; return; }
        let v = 0;
        (incoming[id] || []).forEach((e) => {
          const c = num(e.coefficient, 0);
          if (LEVERS.includes(e.from)) { if (e.from === L) v += c * s[L]; }
          else v += c * s.knock * by[e.from][L];
        });
        by[id][L] = v;
      });
    });
    return { by, depth };
  }
  return { LEVERS, DOMAINS, settings, solve, num };
})();

dash.calc('impact_model', {
  inputs: ['impact_nodes', 'impact_edges'],
  title: 'Impact of the chosen SEPA settings, by outcome',
  description: 'Change from the current state at full effect, in percent improvement for renters, people and planet, split by the SEPA rule it comes from. Uses the lever strengths and knock-on setting chosen on the page.',
  fn: (impact_nodes, impact_edges) => {
    const s = window.pdImp.settings(dash.params());
    const { by, depth } = window.pdImp.solve(impact_nodes, impact_edges, s);
    const r1 = (v) => Math.round(v * 10) / 10;
    return impact_nodes.map((n) => {
      const b = by[n.node] || {};
      const total = (b.L_A1 || 0) + (b.L_A2 || 0) + (b.L_A3 || 0) + (b.L_SOF || 0);
      return { node: n.node, label: n.label, domain: n.domain, tier: n.tier, depth: depth[n.node], effect: r1(total),
        from_A1: r1(b.L_A1 || 0), from_A2: r1(b.L_A2 || 0), from_A3: r1(b.L_A3 || 0), from_SOF: r1(b.L_SOF || 0) };
    });
  },
});

dash.calc('impact_flows', {
  inputs: ['impact_edges', 'impact_model'],
  title: 'Impact carried along each pathway',
  description: 'For each pathway, its coefficient times the effect at its source, scaled by the knock-on setting for indirect links.',
  fn: (impact_edges, impact_model) => {
    const s = window.pdImp.settings(dash.params());
    const eff = {}; impact_model.forEach((r) => { eff[r.node] = r.effect; });
    return impact_edges.map((e) => {
      const c = Number(e.coefficient);
      const lever = window.pdImp.LEVERS.includes(e.from);
      const flow = lever ? c * s[e.from] : c * s.knock * (eff[e.from] || 0);
      return { from: e.from, to: e.to, coefficient: c, kind: lever ? 'Direct' : 'Indirect', flow: Math.round(flow * 10) / 10,
        basis: e.basis, confidence: e.confidence };
    });
  },
});

dash.calc('impact_domains', {
  inputs: ['impact_nodes', 'impact_edges', 'impact_model'],
  title: 'Average impact by domain',
  description: 'Mean change across the outcomes in each domain, for the chosen settings and for the full SEPA core.',
  fn: (impact_nodes, impact_edges, impact_model) => {
    const full = window.pdImp.solve(impact_nodes, impact_edges, { L_A1: 1, L_A2: 1, L_A3: 1, L_SOF: 1, knock: 1 }).by;
    const rows = [];
    window.pdImp.DOMAINS.forEach((d) => {
      const outs = impact_model.filter((r) => r.domain === d && r.tier !== 'Lever');
      if (!outs.length) return;
      const mean = (a) => Math.round(10 * a.reduce((x, y) => x + y, 0) / a.length) / 10;
      const fullVals = outs.map((r) => { const b = full[r.node]; return b.L_A1 + b.L_A2 + b.L_A3 + b.L_SOF; });
      rows.push({ domain: d, scenario: mean(outs.map((r) => r.effect)), full_sepa: mean(fullVals), outcomes: outs.length });
    });
    return rows;
  },
});

dash.calc('impact_path', {
  inputs: ['impact_model', 'impact_domains'],
  title: 'Impact over ten years',
  description: 'Each outcome phases in over two years, starting in the chosen start year plus one year for each step it sits from the SEPA rules.',
  fn: (impact_model, impact_domains) => {
    const s = window.pdImp.settings(dash.params());
    const ramp = (t, lag) => Math.max(0, Math.min(1, (t - s.start - lag + 1) / 2));
    const rows = [];
    for (let y = 1; y <= 10; y++) {
      impact_model.filter((r) => r.tier !== 'Lever').forEach((r) => {
        rows.push({ year: y, series: r.label, kind: 'Outcome', domain: r.domain, effect: Math.round(r.effect * ramp(y, r.depth - 1) * 10) / 10 });
      });
      impact_domains.forEach((d) => {
        const outs = impact_model.filter((r) => r.domain === d.domain && r.tier !== 'Lever');
        const v = outs.reduce((a, r) => a + r.effect * ramp(y, r.depth - 1), 0) / outs.length;
        rows.push({ year: y, series: d.domain, kind: 'Domain', domain: d.domain, effect: Math.round(v * 10) / 10 });
      });
    }
    return rows;
  },
});

// ---------- shared helpers for drawings ----------
(function () {
  const H = {};
  H.domainColor = (d) => {
    const i = window.pdImp.DOMAINS.indexOf(d);
    const c = dash.colors || [];
    return c.length ? c[(i < 0 ? 0 : i) % c.length] : 'currentColor';
  };
  H.leverColor = (L) => {
    const c = dash.colors || [];
    const i = { from_A1: 0, from_A2: 1, from_A3: 2, from_SOF: 3 }[L];
    return c.length > 3 ? c[i] : ['#2f6fb3', '#8a5fb8', '#2e8b6f', '#c07a22'][i];
  };
  H.tip = (el) => {
    let t = el.querySelector(':scope > .pd-tip');
    if (!t) { t = document.createElement('div'); t.className = 'pd-tip'; t.hidden = true; el.append(t); }
    return t;
  };
  H.place = (el, tip, x, y) => {
    tip.hidden = false;
    const w = tip.offsetWidth || 240;
    tip.style.left = Math.max(0, Math.min(x + 12, el.clientWidth - w - 4)) + 'px';
    tip.style.top = Math.max(0, y + 12) + 'px';
  };
  H.lines = (tip, title, lines) => {
    tip.replaceChildren();
    const b = document.createElement('b'); b.textContent = title; tip.append(b);
    lines.forEach(([t, muted]) => { const d = document.createElement('div'); if (muted) d.className = 'muted'; d.textContent = t; tip.append(d); });
  };
  H.fmt = (v) => (v > 0 ? '+' : '') + Number(v).toFixed(1) + '%';
  H.status = (el, ids) => {
    for (const id of ids) {
      const d = dash.data(id);
      if (d.status !== 'ok' || d.data == null) { el.replaceChildren(); el.textContent = d.status === 'error' ? 'This chart failed to load.' : '—'; return false; }
    }
    el.classList.remove('dash-skeleton');
    return true;
  };
  window.pdImpH = H;
})();

// ---------- controls: built once inside their drawing, then kept in step with the filters ----------
window.pdImpCtlHtml = "<div class=\"imp-sliders\">\n        <label>Article 1: no exploitation <output data-out=\"a1\">100%</output><input class=\"imp-slider\" type=\"range\" name=\"a1\" min=\"0\" max=\"100\" step=\"10\" value=\"100\"></label>\n        <label>Article 2: power transparency <output data-out=\"a2\">100%</output><input class=\"imp-slider\" type=\"range\" name=\"a2\" min=\"0\" max=\"100\" step=\"10\" value=\"100\"></label>\n        <label>Article 3: repair first <output data-out=\"a3\">100%</output><input class=\"imp-slider\" type=\"range\" name=\"a3\" min=\"0\" max=\"100\" step=\"10\" value=\"100\"></label>\n        <label>Substance over form <output data-out=\"sof\">100%</output><input class=\"imp-slider\" type=\"range\" name=\"sof\" min=\"0\" max=\"100\" step=\"10\" value=\"100\"></label>\n        <label>Strength of knock-on effects <output data-out=\"knock\">100%</output><input class=\"imp-slider\" type=\"range\" name=\"knock\" min=\"0\" max=\"150\" step=\"10\" value=\"100\"></label>\n      </div>\n      <div class=\"imp-row\">\n        <label>SEPA takes effect in <select class=\"imp-select\" name=\"start\"><option value=\"1\">Year 1</option><option value=\"2\">Year 2</option><option value=\"3\">Year 3</option><option value=\"4\">Year 4</option><option value=\"5\">Year 5</option></select></label>\n        <label>Domain <select class=\"imp-select\" name=\"focus\"><option>All</option><option>People</option><option>Planet</option><option>Power</option><option>Economy</option><option>Governance</option></select></label>\n      </div>\n      <div class=\"imp-row\" role=\"group\" aria-label=\"Presets\">\n        <span class=\"imp-k\">Presets</span>\n        <button type=\"button\" class=\"imp-btn imp-preset\" data-preset=\"none\">Today's laws only</button>\n        <button type=\"button\" class=\"imp-btn imp-preset\" data-preset=\"full\">Full SEPA core</button>\n        <button type=\"button\" class=\"imp-btn imp-preset\" data-preset=\"ban\">Ban only (Art. 1 + substance)</button>\n        <button type=\"button\" class=\"imp-btn imp-preset\" data-preset=\"transparency\">Transparency only</button>\n        <button type=\"button\" class=\"imp-btn imp-preset\" data-preset=\"repair\">Repair only</button>\n        <button type=\"button\" class=\"imp-btn imp-preset\" data-preset=\"reset\">Reset all</button>\n      </div>";
dash.draw('imp-ctl', (el) => {
  dash.data('impact_model'); // redraw whenever the settings change
  if (!el.querySelector('.imp-sliders')) {
    el.innerHTML = window.pdImpCtlHtml;
    const PRESETS = {
      none: { a1: 0, a2: 0, a3: 0, sof: 0 },
      full: { a1: 100, a2: 100, a3: 100, sof: 100 },
      transparency: { a1: 0, a2: 100, a3: 0, sof: 0 },
      repair: { a1: 0, a2: 0, a3: 100, sof: 0 },
      ban: { a1: 100, a2: 0, a3: 0, sof: 100 },
    };
    el.querySelectorAll('.imp-slider').forEach((s) => s.addEventListener('input', () => dash.setParams({ [s.name]: Number(s.value) })));
    el.querySelectorAll('.imp-select').forEach((s) => s.addEventListener('change', () => dash.setParams({ [s.name]: s.name === 'start' ? Number(s.value) : s.value })));
    el.querySelectorAll('.imp-preset').forEach((b) => b.addEventListener('click', () => {
      const p = b.getAttribute('data-preset');
      if (p === 'reset') dash.resetParams(); else dash.setParams(PRESETS[p]);
    }));
  }
  const p = dash.params();
  el.querySelectorAll('.imp-slider').forEach((s) => {
    const v = p[s.name];
    if (document.activeElement !== s && v != null) s.value = v;
    const out = el.querySelector(`[data-out="${s.name}"]`);
    if (out) out.textContent = (v ?? s.value) + '%';
  });
  el.querySelectorAll('.imp-select').forEach((s) => { if (p[s.name] != null && document.activeElement !== s) s.value = String(p[s.name]); });
});

// ---------- 1. pathway network ----------
dash.draw('imp-network', (el) => {
  const H = window.pdImpH;
  if (!H.status(el, ['impact_model', 'impact_flows'])) return;
  const model = dash.data('impact_model').data, flows = dash.data('impact_flows').data;
  const p = dash.params();
  const focus = p.node || '';
  const domainFocus = p.focus && p.focus !== 'All' ? p.focus : '';
  el.querySelectorAll(':scope > svg, :scope > .imp-focusbar, :scope > .pd-legend').forEach((n) => n.remove());
  const tip = H.tip(el); tip.hidden = true;
  const leg = document.createElement('div'); leg.className = 'pd-legend';
  window.pdImp.DOMAINS.forEach((dm) => { const sp = document.createElement('span'); const ic = document.createElement('i'); ic.style.background = H.domainColor(dm); ic.style.borderRadius = '50%'; sp.append(ic, document.createTextNode(dm)); leg.append(sp); });
  el.prepend(leg);

  const maxDepth = d3.max(model, (r) => r.depth);
  const cols = d3.groups(model, (r) => r.depth).sort((a, b) => a[0] - b[0]);
  const order = window.pdImp.DOMAINS;
  cols.forEach((c) => c[1].sort((a, b) => order.indexOf(a.domain) - order.indexOf(b.domain) || b.effect - a.effect));
  const rowsMax = d3.max(cols, (c) => c[1].length);
  const W = Math.max(1100, el.clientWidth), rowH = 46, m = { t: 34, r: 190, b: 12, l: 12 };
  const Hh = m.t + m.b + rowsMax * rowH;
  const x = (dpt) => m.l + 8 + (W - m.l - m.r - 16) * (dpt / Math.max(1, maxDepth));
  const pos = {};
  cols.forEach(([dpt, rows]) => {
    const off = (rowsMax - rows.length) * rowH / 2;
    rows.forEach((r, i) => { pos[r.node] = { x: x(dpt), y: m.t + off + i * rowH + rowH / 2, r }; });
  });

  // neighbourhood for focus
  let keep = null;
  if (focus && pos[focus]) {
    keep = new Set([focus]);
    const up = (id) => flows.filter((f) => f.to === id).forEach((f) => { if (!keep.has(f.from)) { keep.add(f.from); up(f.from); } });
    const down = (id) => flows.filter((f) => f.from === id).forEach((f) => { if (!keep.has(f.to)) { keep.add(f.to); down(f.to); } });
    up(focus); down(focus);
  }
  const dim = (id) => (keep ? !keep.has(id) : (domainFocus && pos[id] && pos[id].r.tier !== 'Lever' && pos[id].r.domain !== domainFocus));

  if (focus && pos[focus]) {
    const bar = document.createElement('div'); bar.className = 'imp-focusbar';
    const t = document.createElement('span'); t.textContent = 'Showing what drives and follows from: ' + pos[focus].r.label + ' ';
    const b = document.createElement('button'); b.type = 'button'; b.className = 'imp-btn'; b.textContent = 'Clear';
    b.addEventListener('click', () => dash.setParams({ node: '' }));
    bar.append(t, b); el.prepend(bar);
  }

  const wmax = d3.max(flows, (f) => Math.abs(f.flow)) || 1;
  const wid = d3.scaleSqrt().domain([0, wmax]).range([0.6, 9]);
  const rad = d3.scaleSqrt().domain([0, 100]).range([4, 14]).clamp(true);
  const svg = d3.select(el).append('svg').attr('width', W).attr('height', Hh).attr('role', 'img')
    .attr('aria-label', 'Network of impact pathways from the SEPA rules to direct and indirect outcomes');
  const heads = ['SEPA rules', 'Direct impacts', 'First knock-on', 'Second knock-on', 'Third knock-on', 'Further knock-on'];
  cols.forEach(([dpt]) => svg.append('text').attr('x', x(dpt)).attr('y', 14).attr('text-anchor', dpt === 0 ? 'start' : 'middle')
    .style('font-weight', 600).text(heads[Math.min(dpt, heads.length - 1)]));

  const link = d3.linkHorizontal().x((d) => d[0]).y((d) => d[1]);
  svg.append('g').selectAll('path').data(flows.filter((f) => pos[f.from] && pos[f.to])).join('path')
    .attr('d', (f) => link({ source: [pos[f.from].x, pos[f.from].y], target: [pos[f.to].x, pos[f.to].y] }))
    .style('fill', 'none')
    .style('stroke', (f) => (f.flow < 0 ? 'var(--color-bad)' : f.kind === 'Direct' ? 'var(--dash-color-1, currentColor)' : 'var(--color-ok)'))
    .style('stroke-width', (f) => wid(Math.abs(f.flow)))
    .style('stroke-dasharray', (f) => (f.confidence === 'Low' ? '4 3' : null))
    .style('opacity', (f) => (dim(f.from) || dim(f.to) ? 0.06 : f.flow === 0 ? 0.12 : 0.5))
    .on('mousemove', (ev, f) => {
      const [mx, my] = d3.pointer(ev, el);
      H.lines(tip, `${pos[f.from].r.label} → ${pos[f.to].r.label}`, [
        [`${f.kind} effect carried: ${H.fmt(f.flow)}`], [`Coefficient ${f.coefficient}${f.kind === 'Direct' ? ' points at full strength' : ''} · ${f.confidence} confidence`, true], [f.basis, true]]);
      H.place(el, tip, mx, my);
    })
    .on('mouseleave', () => { tip.hidden = true; });

  const g = svg.append('g').selectAll('g').data(Object.values(pos)).join('g')
    .attr('transform', (d) => `translate(${d.x},${d.y})`).style('cursor', 'pointer')
    .style('opacity', (d) => (dim(d.r.node) ? 0.2 : 1))
    .attr('tabindex', 0).attr('role', 'button').attr('aria-label', (d) => `${d.r.label}: ${H.fmt(d.r.effect)}. Show its pathways`)
    .on('click', (ev, d) => dash.setParams({ node: focus === d.r.node ? '' : d.r.node }))
    .on('keydown', (ev, d) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); dash.setParams({ node: focus === d.r.node ? '' : d.r.node }); } })
    .on('mousemove', (ev, d) => {
      const [mx, my] = d3.pointer(ev, el);
      const r = d.r;
      H.lines(tip, r.label, [[`${r.domain} · ${r.tier}`, true], [`Change vs current state: ${H.fmt(r.effect)}`],
        [`From Article 1 ${H.fmt(r.from_A1)}, Article 2 ${H.fmt(r.from_A2)}, Article 3 ${H.fmt(r.from_A3)}, substance over form ${H.fmt(r.from_SOF)}`, true]]);
      H.place(el, tip, mx, my);
    })
    .on('mouseleave', () => { tip.hidden = true; });
  g.append('circle').attr('r', (d) => rad(Math.abs(d.r.effect)))
    .style('fill', (d) => (d.r.tier === 'Lever' ? 'var(--color-panel)' : d.r.effect < 0 ? 'var(--color-bad)' : H.domainColor(d.r.domain)))
    .style('stroke', (d) => (d.r.node === focus ? 'var(--color-fg)' : H.domainColor(d.r.domain))).style('stroke-width', (d) => (d.r.node === focus ? 3 : 1.5));
  const colGap = (W - m.l - m.r - 16) / Math.max(1, maxDepth);
  const wrap = (d) => {
    const room = (d.r.depth === maxDepth ? m.r : colGap) - rad(Math.abs(d.r.effect)) - 14;
    const max = Math.max(10, Math.floor(room / 6.6));
    const words = d.r.label.split(' '), lines = [''];
    words.forEach((w) => {
      const cur = lines[lines.length - 1];
      if ((cur + ' ' + w).trim().length > max && cur) lines.push(w); else lines[lines.length - 1] = (cur + ' ' + w).trim();
    });
    if (lines.length > 2) { lines[1] = lines.slice(1).join(' '); lines.length = 2; }
    if (lines[1] && lines[1].length > max - 7) lines[1] = lines[1].slice(0, max - 8) + '…';
    return lines;
  };
  const lab = g.append('text').attr('x', (d) => rad(Math.abs(d.r.effect)) + 5).attr('y', (d) => (wrap(d).length > 1 ? -3 : 4)).style('fill', 'var(--color-fg)')
    .style('paint-order', 'stroke').style('stroke', 'var(--color-panel)').style('stroke-width', 4).style('stroke-linejoin', 'round');
  lab.append('title').text((d) => d.r.label);
  lab.each(function (d) {
    const t = d3.select(this), lines = wrap(d), x0 = rad(Math.abs(d.r.effect)) + 5;
    lines.forEach((ln, i) => {
      const ts = t.append('tspan').attr('x', x0).attr('dy', i === 0 ? 0 : 14).text(ln + (i === lines.length - 1 ? ' ' : ''));
      if (i === lines.length - 1 && d.r.tier !== 'Lever') {
        t.append('tspan').style('fill', 'var(--cds-text-secondary)').style('font-weight', 600)
          .attr('data-source', 'impact_model').attr('data-field', 'effect').attr('data-where', 'node=' + d.r.node).text(d.r.effect.toFixed(1));
        t.append('tspan').style('fill', 'var(--cds-text-secondary)').style('font-weight', 600).text('%');
      }
    });
  });
});

// ---------- 2. attribution bars ----------
dash.draw('imp-bars', (el) => {
  const H = window.pdImpH;
  if (!H.status(el, ['impact_model'])) return;
  el.querySelectorAll(':scope > svg, :scope > .pd-legend').forEach((n) => n.remove());
  const tip = H.tip(el); tip.hidden = true;
  const p = dash.params();
  const domainFocus = p.focus && p.focus !== 'All' ? p.focus : '';
  const order = window.pdImp.DOMAINS;
  const leg = document.createElement('div'); leg.className = 'pd-legend';
  [['from_A1', 'Article 1'], ['from_A2', 'Article 2'], ['from_A3', 'Article 3'], ['from_SOF', 'Substance over form']].forEach(([k, n]) => {
    const sp = document.createElement('span'); const ic = document.createElement('i'); ic.style.background = H.leverColor(k);
    sp.append(ic, document.createTextNode(n)); leg.append(sp);
  });
  el.prepend(leg);
  const rows = dash.data('impact_model').data.filter((r) => r.tier !== 'Lever' && (!domainFocus || r.domain === domainFocus))
    .sort((a, b) => order.indexOf(a.domain) - order.indexOf(b.domain) || b.effect - a.effect);
  const keys = ['from_A1', 'from_A2', 'from_A3', 'from_SOF'];
  const names = { from_A1: 'Article 1', from_A2: 'Article 2', from_A3: 'Article 3', from_SOF: 'Substance over form' };
  const W = Math.max(300, el.clientWidth), rowH = 24;
  const labW = Math.min(270, W * 0.45);
  const maxChars = Math.floor((labW - 24) / 6.6);
  const m = { t: 8, r: 56, b: 26, l: labW };
  const Hh = m.t + m.b + rows.length * rowH;
  const neg = d3.min(rows, (r) => d3.sum(keys, (k) => Math.min(0, r[k]))) || 0;
  const pos = d3.max(rows, (r) => d3.sum(keys, (k) => Math.max(0, r[k]))) || 1;
  const x = d3.scaleLinear().domain([Math.min(0, neg), Math.max(10, pos)]).nice().range([m.l, W - m.r]);
  const y = (i) => m.t + i * rowH;
  const svg = d3.select(el).append('svg').attr('width', W).attr('height', Hh).attr('role', 'img')
    .attr('aria-label', 'Change in each outcome, split by the SEPA rule it comes from');
  svg.append('g').attr('transform', `translate(0,${Hh - m.b})`).call(d3.axisBottom(x).ticks(Math.max(3, Math.floor((W - m.l - m.r) / 55))).tickFormat((v) => v + '%'))
    .call((g) => g.selectAll('line,.domain').style('stroke', 'var(--cds-chart-axis)'));
  svg.append('line').attr('x1', x(0)).attr('x2', x(0)).attr('y1', m.t).attr('y2', Hh - m.b).style('stroke', 'var(--cds-chart-reference)');
  rows.forEach((r, i) => {
    const gy = y(i);
    const lt = svg.append('text').attr('x', m.l - 18).attr('y', gy + rowH / 2 + 4).attr('text-anchor', 'end').style('fill', 'var(--color-fg)')
      .text(r.label.length > maxChars ? r.label.slice(0, maxChars - 1) + '…' : r.label);
    lt.append('title').text(`${r.label} (${r.domain})`);
    svg.append('circle').attr('cx', m.l - 9).attr('cy', gy + rowH / 2).attr('r', 4).style('fill', H.domainColor(r.domain));
    let p0 = 0, n0 = 0;
    keys.forEach((k) => {
      const v = r[k]; if (!v) return;
      const a = v > 0 ? p0 : n0 + v, b = v > 0 ? p0 + v : n0;
      if (v > 0) p0 += v; else n0 += v;
      svg.append('rect').attr('x', x(a)).attr('width', Math.max(0.5, x(b) - x(a))).attr('y', gy + 4).attr('height', rowH - 8)
        .style('fill', H.leverColor(k)).style('opacity', v < 0 ? 0.55 : 0.9)
        .on('mousemove', (ev) => {
          const [mx, my] = d3.pointer(ev, el);
          H.lines(tip, r.label, [[`${names[k]}: ${H.fmt(v)}`], [`Total: ${H.fmt(r.effect)} · ${r.tier} impact · ${r.domain}`, true]]);
          H.place(el, tip, mx, my);
        })
        .on('mouseleave', () => { tip.hidden = true; });
    });
    const t = svg.append('text').attr('x', x(Math.max(0, p0)) + 4).attr('y', gy + rowH / 2 + 4);
    t.append('tspan').attr('data-source', 'impact_model').attr('data-field', 'effect').attr('data-where', 'node=' + r.node).text(r.effect.toFixed(1));
    t.append('tspan').text('%');
  });
});

// ---------- 3. domain radar ----------
dash.draw('imp-radar', (el) => {
  const H = window.pdImpH;
  if (!H.status(el, ['impact_domains'])) return;
  el.querySelectorAll(':scope > svg').forEach((n) => n.remove());
  const tip = H.tip(el); tip.hidden = true;
  const rows = dash.data('impact_domains').data;
  const W = Math.max(280, el.clientWidth), Hh = Math.min(380, Math.max(280, W * 0.8));
  const R = Math.min(W, Hh) / 2 - 56, cx = W / 2, cy = Hh / 2;
  const lo = Math.min(-10, d3.min(rows, (r) => Math.min(r.scenario, r.full_sepa)));
  const hi = Math.max(20, d3.max(rows, (r) => Math.max(r.scenario, r.full_sepa)));
  const rr = d3.scaleLinear().domain([lo, d3.max([hi, 10]) * 1.1]).range([0, R]);
  const ang = (i) => (Math.PI * 2 * i) / rows.length - Math.PI / 2;
  const pt = (i, v) => [cx + Math.cos(ang(i)) * rr(v), cy + Math.sin(ang(i)) * rr(v)];
  const svg = d3.select(el).append('svg').attr('width', W).attr('height', Hh).attr('role', 'img')
    .attr('aria-label', 'Average change by domain: chosen settings against the full SEPA core; the dark ring is the current state');
  const ticks = rr.ticks(4);
  ticks.forEach((t) => svg.append('circle').attr('cx', cx).attr('cy', cy).attr('r', Math.max(0, rr(t)))
    .style('fill', 'none').style('stroke', t === 0 ? 'var(--cds-chart-reference)' : 'var(--cds-chart-grid)').style('stroke-width', t === 0 ? 1.5 : 1));
  ticks.forEach((t) => svg.append('text').attr('x', cx + 3).attr('y', cy - rr(t) - 2).text(t === 0 ? 'Current state' : t + '%'));
  rows.forEach((r, i) => {
    const [x2, y2] = pt(i, rr.domain()[1]);
    svg.append('line').attr('x1', cx).attr('y1', cy).attr('x2', x2).attr('y2', y2).style('stroke', 'var(--cds-chart-grid)');
    const [lx, ly] = pt(i, rr.domain()[1] * 1.0);
    svg.append('text').attr('x', lx + Math.cos(ang(i)) * 10).attr('y', ly + Math.sin(ang(i)) * 12 + 4)
      .attr('text-anchor', Math.abs(Math.cos(ang(i))) < 0.2 ? 'middle' : Math.cos(ang(i)) > 0 ? 'start' : 'end')
      .style('fill', 'var(--color-fg)').style('font-weight', 600).text(r.domain);
  });
  const poly = (k) => rows.map((r, i) => pt(i, r[k]));
  svg.append('polygon').attr('points', poly('full_sepa').map((p) => p.join(',')).join(' '))
    .style('fill', 'none').style('stroke', 'var(--cds-chart-muted)').style('stroke-width', 2).style('stroke-dasharray', '5 4');
  svg.append('polygon').attr('points', poly('scenario').map((p) => p.join(',')).join(' '))
    .style('fill', 'var(--dash-color-1, currentColor)').style('fill-opacity', 0.18).style('stroke', 'var(--dash-color-1, currentColor)').style('stroke-width', 2.5);
  rows.forEach((r, i) => {
    const [px, py] = pt(i, r.scenario);
    svg.append('circle').attr('cx', px).attr('cy', py).attr('r', 5).style('fill', 'var(--dash-color-1, currentColor)')
      .on('mousemove', (ev) => {
        const [mx, my] = d3.pointer(ev, el);
        H.lines(tip, r.domain, [[`Your settings: ${H.fmt(r.scenario)}`], [`Full SEPA core: ${H.fmt(r.full_sepa)}`, true], [`Average of ${r.outcomes} outcomes`, true]]);
        H.place(el, tip, mx, my);
      })
      .on('mouseleave', () => { tip.hidden = true; });
  });
});

dash.draw('imp-radar-vals', (el) => {
  const d = dash.data('impact_domains');
  el.replaceChildren();
  if (d.status !== 'ok' || !d.data) { el.textContent = '—'; return; }
  d.data.forEach((r) => {
    const li = document.createElement('li');
    const n = document.createElement('span'); n.textContent = r.domain + ': ';
    const v = document.createElement('span'); v.setAttribute('data-source', 'impact_domains'); v.setAttribute('data-field', 'scenario');
    v.setAttribute('data-where', 'domain=' + r.domain); v.textContent = r.scenario.toFixed(1);
    const f = document.createElement('span'); f.textContent = '% (full core ';
    const fv = document.createElement('span'); fv.setAttribute('data-source', 'impact_domains'); fv.setAttribute('data-field', 'full_sepa');
    fv.setAttribute('data-where', 'domain=' + r.domain); fv.textContent = r.full_sepa.toFixed(1);
    const e = document.createElement('span'); e.textContent = '%)';
    li.append(n, v, f, fv, e); el.append(li);
  });
});

// ---------- 4. trajectories ----------
dash.draw('imp-time', (el) => {
  const H = window.pdImpH;
  if (!H.status(el, ['impact_path'])) return;
  el.querySelectorAll(':scope > svg, :scope > .pd-legend').forEach((n) => n.remove());
  const tip = H.tip(el); tip.hidden = true;
  const p = dash.params();
  const domainFocus = p.focus && p.focus !== 'All' ? p.focus : '';
  const s = window.pdImp.settings(p);
  const all = dash.data('impact_path').data;
  const rows = domainFocus ? all.filter((r) => r.kind === 'Outcome' && r.domain === domainFocus) : all.filter((r) => r.kind === 'Domain');
  const series = d3.groups(rows, (r) => r.series);
  const palette = dash.colors && dash.colors.length ? dash.colors : ['#2f6fb3'];
  const color = (name, i) => (domainFocus ? palette[i % palette.length] : H.domainColor(name));
  const leg = document.createElement('div'); leg.className = 'pd-legend';
  series.forEach(([name], i) => { const sp = document.createElement('span'); const ic = document.createElement('i'); ic.style.background = color(name, i); sp.append(ic, document.createTextNode(name)); leg.append(sp); });
  el.prepend(leg);
  const W = Math.max(300, el.clientWidth), Hh = 300, m = { t: 12, r: 64, b: 30, l: 48 };
  const x = d3.scaleLinear().domain([1, 10]).range([m.l, W - m.r]);
  const ext = d3.extent(rows, (r) => r.effect);
  const y = d3.scaleLinear().domain([Math.min(0, ext[0] || 0), Math.max(10, ext[1] || 10)]).nice().range([Hh - m.b, m.t]);
  const svg = d3.select(el).append('svg').attr('width', W).attr('height', Hh).attr('role', 'img')
    .attr('aria-label', domainFocus ? `Change over ten years for ${domainFocus} outcomes` : 'Average change by domain over ten years');
  svg.append('g').attr('transform', `translate(0,${Hh - m.b})`).call(d3.axisBottom(x).ticks(W < 420 ? 5 : 10).tickFormat((v) => 'Yr ' + v))
    .call((g) => g.selectAll('line,.domain').style('stroke', 'var(--cds-chart-axis)'));
  svg.append('g').attr('transform', `translate(${m.l},0)`).call(d3.axisLeft(y).ticks(5).tickFormat((v) => v + '%').tickSize(-(W - m.l - m.r)))
    .call((g) => g.select('.domain').remove()).call((g) => g.selectAll('line').style('stroke', 'var(--cds-chart-grid)'));
  svg.append('line').attr('x1', x(s.start)).attr('x2', x(s.start)).attr('y1', m.t).attr('y2', Hh - m.b)
    .style('stroke', 'var(--cds-chart-reference)').style('stroke-dasharray', '4 4');
  svg.append('text').attr('x', x(s.start) + 4).attr('y', m.t + 10).text('SEPA takes effect');
  series.forEach(([name, sr], i) => {
    svg.append('path').datum(sr).attr('d', d3.line().x((r) => x(r.year)).y((r) => y(r.effect)))
      .style('fill', 'none').style('stroke', color(name, i)).style('stroke-width', 2.2);
  });
  if (!domainFocus) {
    series.forEach(([name, sr]) => {
      const last = sr[sr.length - 1];
      const t = svg.append('text').attr('x', W - m.r + 6).attr('y', y(last.effect) + 4);
      t.append('tspan').attr('data-source', 'impact_path').attr('data-field', 'effect')
        .attr('data-where', `year=10&series=${name}&kind=Domain`).text(last.effect.toFixed(1));
      t.append('tspan').text('%');
    });
  }
  const guide = svg.append('line').attr('y1', m.t).attr('y2', Hh - m.b).style('stroke', 'var(--cds-chart-axis)').style('opacity', 0);
  svg.append('rect').attr('x', m.l).attr('y', m.t).attr('width', W - m.l - m.r).attr('height', Hh - m.t - m.b).style('fill', 'transparent')
    .on('mousemove', (ev) => {
      const [mx] = d3.pointer(ev); const yr = Math.max(1, Math.min(10, Math.round(x.invert(mx))));
      guide.attr('x1', x(yr)).attr('x2', x(yr)).style('opacity', 1);
      const lines = series.map(([name, sr]) => { const r = sr.find((q) => q.year === yr); return [`${name}: ${H.fmt(r ? r.effect : 0)}`]; });
      H.lines(tip, 'Year ' + yr, lines.slice(0, 12));
      const [px, py] = d3.pointer(ev, el); H.place(el, tip, px, py);
    })
    .on('mouseleave', () => { tip.hidden = true; guide.style('opacity', 0); });
});
