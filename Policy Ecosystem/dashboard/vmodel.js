// Law lifecycle (V-model): the ISO/IEC 15288 V applied to designing, enacting and validating a law.
// Each artifact is traced to evidence in this dashboard and to a topic of the SELAW law design manual.

window.pdVm = {
  STAGES: ['1 Problem and purpose', '2 Law requirements', '3 Policy architecture', '4 Legal design', '5 Enactment and implementation',
    '6 Provision verification', '7 Integration verification', '8 Validation', '9 Operation and review'],
  PHASES: ['0 · Problem definition', '1 · Requirements and architecture', '2 · Legal design', '3 · Verification and validation', '4 · Operation and review'],
  GATES: {
    '0 · Problem definition': ['Gate A: problem accepted', 'Like Milestone A. The problem, purpose and review of existing laws are accepted before any remedy is designed.'],
    '1 · Requirements and architecture': ['Gate B: design commitment', 'Like Milestone B. Requirements, policy architecture and loss scenarios are stable and independently reviewed before drafting.'],
    '2 · Legal design': ['Drafting review', 'Like the preliminary and critical design reviews. Text, sanctions, measurement standards and the validation plan are ready to become a bill.'],
    '3 · Verification and validation': ['Gate C: enactment decision', 'Like Milestone C. The law is verified against its requirements and validated against its purpose before it is enacted.'],
    '4 · Operation and review': ['Scheduled review', 'The law is validated against its purpose at set intervals, with triggers to amend or repeal.'],
  },
  statusClass: (s) => ({ Built: 'ok', Partial: 'warn', Prototype: 'warn', 'Not started': 'bad' })[s] || '',
};

dash.calc('vm_summary', {
  inputs: ['vmodel'],
  title: 'V-model artifacts by status',
  description: 'Count of law lifecycle artifacts by build status for the renters pilot.',
  fn: (vmodel) => [{ view: 'all', total: vmodel.length,
    built: vmodel.filter((r) => r.status === 'Built').length,
    in_progress: vmodel.filter((r) => r.status === 'Partial' || r.status === 'Prototype').length,
    not_started: vmodel.filter((r) => r.status === 'Not started').length }],
});

dash.calc('vm_stages', {
  inputs: ['vmodel'],
  title: 'V-model stages',
  description: 'Artifacts in each stage of the V and their status. Readiness counts built as 1, partial or prototype as one half, not started as 0.',
  fn: (vmodel) => window.pdVm.STAGES.map((s) => {
    const r = vmodel.filter((x) => x.v_stage === s);
    const built = r.filter((x) => x.status === 'Built').length;
    const prog = r.filter((x) => x.status === 'Partial' || x.status === 'Prototype').length;
    return { stage: s, total: r.length, built, in_progress: prog, not_started: r.length - built - prog,
      readiness: r.length ? Math.round(100 * (built + prog / 2) / r.length) : 0 };
  }),
});

dash.calc('vm_topics', {
  inputs: ['vmodel'],
  title: 'SELAW manual topics',
  description: 'Artifacts that serve each topic of the SELAW law design manual, by status.',
  fn: (vmodel) => {
    const topics = ['Problem definition', 'Purpose statement', 'Review of existing laws', 'Sanctions', 'Cost and risk analysis',
      'Basis in knowledge', 'Follow-up validation', 'Drafter credentials', 'SE standards (15288)'];
    return topics.map((t) => {
      const r = vmodel.filter((x) => x.selaw_topic === t);
      const built = r.filter((x) => x.status === 'Built').length;
      const prog = r.filter((x) => x.status === 'Partial' || x.status === 'Prototype').length;
      return { topic: t, total: r.length, built, in_progress: prog, not_started: r.length - built - prog };
    });
  },
});

// ---------- summary tiles ----------
(function () {
  const put = (name, field) => dash.draw(name, (el) => {
    const d = dash.data('vm_summary');
    if (d.status !== 'ok' || !d.data || !d.data[0]) { el.textContent = '—'; return; }
    el.classList.remove('dash-skeleton');
    el.textContent = String(d.data[0][field]);
  });
  put('vm-total', 'total'); put('vm-built', 'built'); put('vm-prog', 'in_progress'); put('vm-not', 'not_started');
})();

// ---------- the V ----------
dash.draw('vm-diagram', (el) => {
  const d = dash.data('vm_stages');
  el.querySelectorAll(':scope > svg').forEach((n) => n.remove());
  if (d.status !== 'ok' || !d.data) { el.textContent = d.status === 'error' ? 'The diagram failed to load.' : '—'; return; }
  el.classList.remove('dash-skeleton');
  const H = window.pdImpH, tip = H.tip(el); tip.hidden = true;
  const sel = dash.params().vstage || '';
  const rows = d.data;
  const W = Math.max(860, el.clientWidth), Hh = 450, m = { t: 34, r: 10, b: 20, l: 10 };
  const colW = (W - m.l - m.r) / 9, bw = colW - 10, bh = 86;
  const level = [0, 1, 2, 3, 4, 3, 2, 1, 0];
  const cx = (i) => m.l + colW * i + colW / 2;
  const cy = (i) => m.t + 18 + level[i] * ((Hh - m.t - m.b - bh - 18) / 4) + bh / 2;
  const svg = d3.select(el).append('svg').attr('width', W).attr('height', Hh).attr('role', 'img')
    .attr('aria-label', 'The V-model for a law: definition stages down the left, enactment at the bottom, verification and validation up the right, with the readiness of each stage');
  svg.append('text').attr('x', cx(1)).attr('y', 14).attr('text-anchor', 'middle').style('font-weight', 600).text('Define and design the law');
  svg.append('text').attr('x', cx(7)).attr('y', 14).attr('text-anchor', 'middle').style('font-weight', 600).text('Verify and validate the law');
  // verification pairs across the V
  [[0, 8, 'validates purpose'], [1, 7, 'validates requirements'], [2, 6, 'verifies architecture'], [3, 5, 'verifies provisions']].forEach(([a, b, lab]) => {
    svg.append('line').attr('x1', cx(a) + bw / 2).attr('x2', cx(b) - bw / 2).attr('y1', cy(a)).attr('y2', cy(b))
      .style('stroke', 'var(--cds-chart-reference)').style('stroke-dasharray', '3 5');
    svg.append('text').attr('x', (cx(a) + cx(b)) / 2).attr('y', cy(a) - 6).attr('text-anchor', 'middle').style('font-size', '11px').text(lab);
  });
  // the V itself
  svg.append('path').attr('d', d3.line()(rows.map((r, i) => [cx(i), cy(i)])))
    .style('fill', 'none').style('stroke', 'var(--cds-chart-axis)').style('stroke-width', 2);
  const g = svg.append('g').selectAll('g').data(rows).join('g')
    .attr('transform', (r, i) => `translate(${cx(i) - bw / 2},${cy(i) - bh / 2})`).style('cursor', 'pointer')
    .attr('tabindex', 0).attr('role', 'button').attr('aria-label', (r) => `${r.stage}: ${r.built} of ${r.total} built. Show its artifacts`)
    .on('click', (ev, r) => dash.setParams({ vstage: sel === r.stage ? '' : r.stage }))
    .on('keydown', (ev, r) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); dash.setParams({ vstage: sel === r.stage ? '' : r.stage }); } })
    .on('mousemove', (ev, r) => {
      const [mx, my] = d3.pointer(ev, el);
      H.lines(tip, r.stage.replace(/^\d /, ''), [[`${r.built} built · ${r.in_progress} partial or prototype · ${r.not_started} not started`], [`Readiness ${r.readiness}%`, true], ['Click to list its artifacts', true]]);
      H.place(el, tip, mx, my);
    })
    .on('mouseleave', () => { tip.hidden = true; });
  g.append('rect').attr('width', bw).attr('height', bh).attr('rx', 6)
    .style('fill', 'var(--color-panel)').style('stroke', (r) => (r.stage === sel ? 'var(--color-fg)' : 'var(--color-border-line)'))
    .style('stroke-width', (r) => (r.stage === sel ? 2.5 : 1));
  g.each(function (r) {
    const t = d3.select(this);
    const words = r.stage.replace(/^\d /, '').split(' '), lines = [''];
    const max = Math.max(8, Math.floor((bw - 12) / 6.6));
    words.forEach((w) => { const c = lines[lines.length - 1]; if ((c + ' ' + w).trim().length > max && c) lines.push(w); else lines[lines.length - 1] = (c + ' ' + w).trim(); });
    const tx = t.append('text').attr('x', bw / 2).attr('y', 17).attr('text-anchor', 'middle').style('fill', 'var(--color-fg)').style('font-weight', 600);
    lines.slice(0, 3).forEach((ln, i) => tx.append('tspan').attr('x', bw / 2).attr('dy', i ? 13 : 0).text(ln));
    // status bar
    const bx = 8, by = bh - 26, bwid = bw - 16;
    const parts = [['built', 'var(--color-ok)'], ['in_progress', 'var(--color-warn)'], ['not_started', 'var(--cds-chart-muted)']];
    let x0 = bx;
    parts.forEach(([k, c]) => { const w = r.total ? bwid * r[k] / r.total : 0; if (w > 0) t.append('rect').attr('x', x0).attr('y', by).attr('width', w).attr('height', 6).style('fill', c); x0 += w; });
    const lab = t.append('text').attr('x', bw / 2).attr('y', bh - 7).attr('text-anchor', 'middle');
    lab.append('tspan').attr('data-source', 'vm_stages').attr('data-field', 'built').attr('data-where', 'stage=' + r.stage).text(String(r.built));
    lab.append('tspan').text(' of ');
    lab.append('tspan').attr('data-source', 'vm_stages').attr('data-field', 'total').attr('data-where', 'stage=' + r.stage).text(String(r.total));
    lab.append('tspan').text(' built');
  });
});

// ---------- SELAW topic coverage ----------
dash.draw('vm-topics', (el) => {
  const d = dash.data('vm_topics');
  el.querySelectorAll(':scope > svg').forEach((n) => n.remove());
  if (d.status !== 'ok' || !d.data) { el.textContent = d.status === 'error' ? 'This chart failed to load.' : '—'; return; }
  el.classList.remove('dash-skeleton');
  const H = window.pdImpH, tip = H.tip(el); tip.hidden = true;
  const rows = d.data;
  const W = Math.max(300, el.clientWidth), rowH = 26, labW = Math.min(190, W * 0.42), m = { t: 6, r: 40, b: 24, l: labW };
  const Hh = m.t + m.b + rows.length * rowH;
  const x = d3.scaleLinear().domain([0, Math.max(1, d3.max(rows, (r) => r.total))]).nice().range([m.l, W - m.r]);
  const svg = d3.select(el).append('svg').attr('width', W).attr('height', Hh).attr('role', 'img')
    .attr('aria-label', 'Artifacts serving each SELAW manual topic, by status');
  svg.append('g').attr('transform', `translate(0,${Hh - m.b})`).call(d3.axisBottom(x).ticks(Math.min(6, x.domain()[1])).tickFormat(d3.format('d')))
    .call((g) => g.selectAll('line,.domain').style('stroke', 'var(--cds-chart-axis)'));
  rows.forEach((r, i) => {
    const y = m.t + i * rowH;
    svg.append('text').attr('x', m.l - 8).attr('y', y + rowH / 2 + 4).attr('text-anchor', 'end').style('fill', 'var(--color-fg)').text(r.topic);
    let x0 = 0;
    [['built', 'var(--color-ok)', 'Built'], ['in_progress', 'var(--color-warn)', 'Partial or prototype'], ['not_started', 'var(--cds-chart-muted)', 'Not started']].forEach(([k, c, lab]) => {
      if (!r[k]) return;
      svg.append('rect').attr('x', x(x0)).attr('width', x(x0 + r[k]) - x(x0)).attr('y', y + 5).attr('height', rowH - 10).style('fill', c)
        .on('mousemove', (ev) => { const [mx, my] = d3.pointer(ev, el); H.lines(tip, r.topic, [[`${lab}: ${r[k]} of ${r.total}`]]); H.place(el, tip, mx, my); })
        .on('mouseleave', () => { tip.hidden = true; });
      x0 += r[k];
    });
    const t = svg.append('text').attr('x', x(r.total) + 5).attr('y', y + rowH / 2 + 4);
    t.append('tspan').attr('data-source', 'vm_topics').attr('data-field', 'total').attr('data-where', 'topic=' + r.topic).text(String(r.total));
  });
});

// ---------- artifact map ----------
dash.draw('vm-table', (tb) => {
  const d = dash.data('vmodel');
  tb.replaceChildren();
  if (d.status !== 'ok') { const tr = document.createElement('tr'); const td = document.createElement('td'); td.colSpan = 7; td.textContent = d.status === 'error' ? 'This table failed to load.' : '—'; tr.append(td); tb.append(tr); return; }
  const V = window.pdVm, S = window.pdShell;
  const sel = dash.params().vstage || '';
  V.PHASES.forEach((ph) => {
    const rows = d.data.filter((r) => r.phase === ph && (!sel || r.v_stage === sel));
    if (!rows.length) return;
    const h = document.createElement('tr'); h.className = 'vm-phase-row';
    const hc = document.createElement('td'); hc.colSpan = 7; hc.textContent = 'Phase ' + ph; h.append(hc); tb.append(h);
    rows.forEach((r) => {
      const tr = document.createElement('tr'); tr.setAttribute('data-key', r.id);
      const id = document.createElement('td'); id.className = 'vm-id'; id.textContent = r.id;
      const art = document.createElement('td');
      const nm = document.createElement('div'); nm.className = 'vm-name'; nm.textContent = r.policy_artifact;
      const se = document.createElement('div'); se.className = 'vm-se'; se.textContent = 'SE analog: ' + r.se_artifact;
      const ds = document.createElement('div'); ds.className = 'vm-desc'; ds.textContent = r.description;
      art.append(nm, se, ds);
      const iso = document.createElement('td'); iso.textContent = r.iso_process;
      const top = document.createElement('td'); top.textContent = r.selaw_topic;
      const ev = document.createElement('td');
      const evt = document.createElement('div'); evt.textContent = r.evidence; ev.append(evt);
      if (r.evidence_page && S && S.byId(r.evidence_page)) {
        const b = document.createElement('button'); b.type = 'button'; b.className = 'pd-linkbtn'; b.textContent = 'Open ' + S.byId(r.evidence_page).title;
        b.addEventListener('click', () => S.show(r.evidence_page)); ev.append(b);
      }
      const stc = document.createElement('td'); const chip = document.createElement('span'); chip.className = 'chip ' + V.statusClass(r.status); chip.textContent = r.status; stc.append(chip);
      const nx = document.createElement('td'); nx.textContent = r.next_step;
      tr.append(id, art, iso, top, ev, stc, nx); tb.append(tr);
    });
    const g = V.GATES[ph];
    if (g && !sel) {
      const gr = document.createElement('tr'); gr.className = 'vm-gate-row';
      const gc = document.createElement('td'); gc.colSpan = 7;
      const b = document.createElement('b'); b.textContent = g[0] + '. ';
      gc.append(b, document.createTextNode(g[1])); gr.append(gc); tb.append(gr);
    }
  });
});

dash.draw('vm-filter', (el) => {
  dash.data('vm_stages'); // redraw when the stage filter changes
  const sel = dash.params().vstage || '';
  el.replaceChildren();
  if (!sel) { el.hidden = true; return; }
  el.hidden = false;
  const t = document.createElement('span'); t.textContent = 'Showing stage ' + sel + ' ';
  const b = document.createElement('button'); b.type = 'button'; b.className = 'imp-btn'; b.textContent = 'Show all';
  b.addEventListener('click', () => dash.setParams({ vstage: '' }));
  el.append(t, b);
});
