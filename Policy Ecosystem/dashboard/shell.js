// Shell: sidebar navigation, pages, release notes and the overview page list.
// Page changes only set `hidden` and classes; everything drawn is drawn in dash.draw.

window.pdShell = (function () {
  const REG = window.SEPA_REGISTRY || { groups: [], links: [], version: '' };
  const REL = window.SEPA_RELEASES || [];
  const pages = () => Array.from(document.querySelectorAll('.pd-page'));
  const pageIds = () => REG.groups.flatMap((g) => g.pages.map((p) => p.id));
  const byId = (id) => REG.groups.flatMap((g) => g.pages).find((p) => p.id === id);
  const offline = !!window.PD_OFFLINE;
  const linkHref = (l) => (offline ? l.local : l.href) || '';
  const linkOf = (code) => (REG.links || []).find((l) => l.code === code);
  // every drawing on a page, so it can be redrawn at its real width once shown
  const drawsIn = (el) => Array.from(el.querySelectorAll('[data-draw]')).map((d) => d.getAttribute('data-draw'));
  let current = 'overview';

  function show(id, anchor, quiet) {
    if (!pageIds().includes(id)) id = 'overview';
    current = id;
    const isDoc = id.startsWith('doc-');
    if (isDoc) window.pdDoc = id.slice(4);
    const pageEl = 'page-' + (isDoc ? 'doc' : id);
    pages().forEach((p) => { p.hidden = p.id !== pageEl; });
    document.querySelectorAll('.pd-nav-item').forEach((b) => {
      b.classList.toggle('on', b.getAttribute('data-page') === id);
      if (b.getAttribute('data-page') === id) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    });
    const root = document.getElementById('policy-dashboard');
    if (root) root.classList.remove('nav-open');
    const pg = document.getElementById(pageEl);
    if (pg) drawsIn(pg).forEach((n) => dash.draw(n));
    try { dash.setLink(id); } catch (e) { /* links are optional */ }
    const target = anchor && document.getElementById(anchor);
    if (target) target.scrollIntoView({ block: 'start' });
    else if (root && !quiet) root.scrollIntoView({ block: 'start' });
  }

  // print every page, each on a page of its own
  window.addEventListener('beforeprint', () => { pages().forEach((p) => { p.hidden = false; }); pages().forEach((p) => drawsIn(p).forEach((n) => dash.draw(n))); });
  window.addEventListener('afterprint', () => show(current, null, true));

  return { REG, REL, show, byId, linkHref, linkOf, offline, get current() { return current; } };
})();

// ---------- sidebar: pages ----------
dash.draw('nav', (el) => {
  const S = window.pdShell;
  if (el.querySelector('.pd-nav-item')) { // already built: keep the current page marked
    el.querySelectorAll('.pd-nav-item').forEach((b) => b.classList.toggle('on', b.getAttribute('data-page') === S.current));
    return;
  }
  el.replaceChildren();
  S.REG.groups.forEach((g, i) => {
    const grp = document.createElement('div'); grp.className = 'pd-nav-grp';
    const eb = document.createElement('div'); eb.className = 'pd-eyebrow'; eb.textContent = String(i).padStart(2, '0') + ' · ' + g.label;
    grp.append(eb);
    g.pages.forEach((p) => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'pd-nav-item'; b.setAttribute('data-page', p.id); b.title = p.desc;
      const c = document.createElement('span'); c.className = 'pd-code'; c.textContent = p.code;
      const n = document.createElement('span'); n.className = 'pd-nm'; n.textContent = p.title;
      b.append(c, n);
      if (p.isNew) { const t = document.createElement('span'); t.className = 'pd-newtag'; t.textContent = 'NEW'; b.append(t); }
      b.addEventListener('click', () => S.show(p.id));
      grp.append(b);
    });
    el.append(grp);
  });
  el.querySelectorAll('.pd-nav-item[data-page]').forEach((b) => b.classList.toggle('on', b.getAttribute('data-page') === S.current));
});

// ---------- sidebar: releases ----------
dash.draw('nav-releases', (el) => {
  const S = window.pdShell;
  el.replaceChildren();
  const eb = document.createElement('div'); eb.className = 'pd-eyebrow'; eb.textContent = 'Releases';
  el.append(eb);
  S.REL.slice(0, 6).forEach((r) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'pd-rel-item';
    const v = document.createElement('span'); v.className = 'pd-rel-v'; v.textContent = r.version;
    const t = document.createElement('span'); t.className = 'pd-rel-t'; t.textContent = r.title;
    b.append(v, t);
    if (r.version === S.REG.version) { const c = document.createElement('span'); c.className = 'pd-cur-tag'; c.textContent = 'Current'; b.append(c); }
    b.addEventListener('click', () => S.show('releases', 'v' + r.version.replace(/\./g, '-')));
    el.append(b);
  });
});

// ---------- version chips ----------
dash.draw('version', (el) => { el.textContent = 'v' + window.pdShell.REG.version; });

// ---------- release notes page ----------
dash.draw('releases', (el) => {
  const S = window.pdShell;
  const label = { breaking: 'Breaking changes', new: 'New', changed: 'Changed', improved: 'Improved', fixed: 'Fixed', removed: 'Removed' };
  const fmt = (d) => { try { return new Date(d + 'T12:00:00').toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }); } catch (e) { return d; } };
  el.replaceChildren();
  const toc = document.createElement('nav'); toc.className = 'pd-toc'; toc.setAttribute('aria-label', 'Releases');
  S.REL.forEach((r) => {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = r.version;
    if (r.version === S.REG.version) b.className = 'cur';
    b.addEventListener('click', () => { const t = document.getElementById('v' + r.version.replace(/\./g, '-')); if (t) t.scrollIntoView({ block: 'start' }); });
    toc.append(b);
  });
  el.append(toc);
  S.REL.forEach((r) => {
    const sec = document.createElement('section'); sec.className = 'pd-rel'; sec.id = 'v' + r.version.replace(/\./g, '-');
    const h = document.createElement('div'); h.className = 'pd-rel-h';
    const v = document.createElement('span'); v.className = 'v'; v.textContent = r.version;
    const t = document.createElement('span'); t.className = 't'; t.textContent = r.title || '';
    h.append(v, t);
    if (r.version === S.REG.version) { const c = document.createElement('span'); c.className = 'pd-cur-tag'; c.textContent = 'Current'; h.append(c); }
    const d = document.createElement('span'); d.className = 'd'; d.textContent = fmt(r.date); h.append(d);
    const body = document.createElement('div'); body.className = 'pd-rel-b';
    r.groups.forEach((g) => {
      const grp = document.createElement('div'); grp.className = 'pd-grp';
      const gh = document.createElement('div'); gh.className = 'pd-grp-h ' + g.kind; gh.textContent = label[g.kind] || g.kind;
      const ul = document.createElement('ul');
      g.items.forEach((it) => { const li = document.createElement('li'); li.textContent = it; ul.append(li); });
      grp.append(gh, ul); body.append(grp);
    });
    const refs = (r.links || []).filter((l) => (window.SEPA_DOCS || []).some((d) => d.code === l.ref));
    if (refs.length) {
      const grp = document.createElement('div'); grp.className = 'pd-grp';
      const gh = document.createElement('div'); gh.className = 'pd-grp-h ref'; gh.textContent = 'Reference';
      const ul = document.createElement('ul');
      refs.forEach((l) => {
        const li = document.createElement('li'); const b = document.createElement('button'); b.type = 'button'; b.className = 'pd-linkbtn';
        b.textContent = l.label + ' (PDF)'; b.addEventListener('click', () => S.show('doc-' + l.ref));
        li.append(b); ul.append(li);
      });
      grp.append(gh, ul); body.append(grp);
    }
    sec.append(h, body); el.append(sec);
  });
});

// ---------- overview: list of pages ----------
dash.draw('ov-pages', (el) => {
  const S = window.pdShell;
  el.replaceChildren();
  S.REG.groups.forEach((g) => g.pages.filter((p) => p.id !== 'overview').forEach((p) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'pd-ov-card';
    const c = document.createElement('span'); c.className = 'pd-code'; c.textContent = p.code;
    const t = document.createElement('b'); t.textContent = p.title;
    const d = document.createElement('span'); d.textContent = p.desc;
    b.append(c, t, d);
    b.addEventListener('click', () => S.show(p.id));
    el.append(b);
  }));
});

// open the page named in the link, once the page is in place
(function () {
  const h = (location.hash || '').replace(/^#/, '');
  const S = window.pdShell;
  const ids = S.REG.groups.flatMap((g) => g.pages.map((p) => p.id));
  if (ids.includes(h)) S.show(h, null, true);
  else if (h.startsWith('page-') && ids.includes(h.slice(5))) S.show(h.slice(5), null, true);
  else {
    const el = h && document.getElementById(h);
    const pg = el && el.closest('.pd-page');
    S.show(pg ? pg.id.replace(/^page-/, '') : 'overview', el ? h : null, true);
  }
})();

// ---------- document viewer: PDFs shown inside the dashboard ----------
dash.draw('doc-viewer', (el) => {
  const S = window.pdShell;
  const DOCS = window.SEPA_DOCS || [];
  const doc = DOCS.find((d) => d.code === window.pdDoc) || DOCS[0];
  el.replaceChildren();
  if (!doc) { el.textContent = 'No documents are configured.'; return; }
  const head = document.createElement('div'); head.className = 'pd-doc-head';
  const eb = document.createElement('div'); eb.className = 'pd-eyebrow'; eb.textContent = '04 · Policy architecture and SEPA · PDF';
  const h1 = document.createElement('h1'); h1.textContent = doc.title;
  const lede = document.createElement('p'); lede.className = 'pd-lede'; lede.textContent = doc.desc + ' ' + doc.pages.length + ' pages.';
  head.append(eb, h1, lede);
  // switch between documents
  const sw = document.createElement('div'); sw.className = 'pd-toc'; sw.setAttribute('role', 'group'); sw.setAttribute('aria-label', 'Documents');
  DOCS.forEach((d) => {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = d.code + ' · ' + d.title;
    if (d.code === doc.code) { b.className = 'cur'; b.setAttribute('aria-pressed', 'true'); }
    b.addEventListener('click', () => S.show('doc-' + d.code, null, true));
    sw.append(b);
  });
  head.append(sw);
  el.append(head);

  if (S.offline) {
    // offline: the browser's own PDF viewer, with search and zoom
    const fr = document.createElement('iframe'); fr.className = 'pd-pdf-frame'; fr.src = doc.pdf; fr.title = doc.title;
    el.append(fr);
    return;
  }
  // hosted: the PDF's pages as images, with page chips and zoom
  const bar = document.createElement('div'); bar.className = 'pd-doc-bar';
  const chips = document.createElement('div'); chips.className = 'pd-doc-chips'; chips.setAttribute('aria-label', 'Pages');
  const zoom = document.createElement('div'); zoom.className = 'pd-doc-zoom'; zoom.setAttribute('role', 'group'); zoom.setAttribute('aria-label', 'Zoom');
  const scroller = document.createElement('div'); scroller.className = 'pd-doc-scroll'; scroller.tabIndex = 0;
  scroller.setAttribute('aria-label', doc.title + ', ' + doc.pages.length + ' pages');
  const stack = document.createElement('div'); stack.className = 'pd-doc-pages';
  const imgs = doc.pages.map((src, i) => {
    const fig = document.createElement('figure'); fig.className = 'pd-doc-page'; fig.id = 'docpg-' + doc.code + '-' + (i + 1);
    const im = document.createElement('img'); im.src = src; im.alt = doc.title + ', page ' + (i + 1); im.loading = i < 2 ? 'eager' : 'lazy'; im.decoding = 'async';
    const cap = document.createElement('figcaption'); cap.textContent = (i + 1) + ' / ' + doc.pages.length;
    fig.append(im, cap); stack.append(fig);
    const c = document.createElement('button'); c.type = 'button'; c.textContent = String(i + 1); c.title = 'Page ' + (i + 1);
    if (i === 0) c.className = 'on';
    c.addEventListener('click', () => { scroller.scrollTo({ top: fig.offsetTop - stack.offsetTop, behavior: 'smooth' }); });
    chips.append(c);
    return fig;
  });
  [['Fit', '100%'], ['75%', '75%'], ['50%', '50%']].forEach(([lab, w], i) => {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = lab; if (i === 0) b.className = 'cur';
    b.addEventListener('click', () => { stack.style.width = w; zoom.querySelectorAll('button').forEach((o) => o.classList.toggle('cur', o === b)); });
    zoom.append(b);
  });
  scroller.addEventListener('scroll', () => {
    const top = scroller.scrollTop + 40;
    let cur = 0;
    imgs.forEach((f, i) => { if (f.offsetTop - stack.offsetTop <= top) cur = i; });
    chips.querySelectorAll('button').forEach((c, i) => c.classList.toggle('on', i === cur));
  });
  bar.append(chips, zoom);
  scroller.append(stack);
  el.append(bar, scroller);
});
