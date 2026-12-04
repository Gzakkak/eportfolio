/* Page behaviour. Everything degrades gracefully: content is in the HTML or rendered once, animations are optional. */
(function () {
'use strict';
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => [...(r || document).querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const S = window.SITE, LOGOS = window.LOGOS;
const STATUS = { res: ['b-res', 'Result'], tgt: ['b-tgt', 'Target'], cw: ['b-cw', 'Coursework'] };

/* logos: light + dark variants swap with the theme */
const logoKey = t => Object.keys(LOGOS).find(k => t.startsWith(k));
const logoImg = (t, cls) => { const k = logoKey(t); if (!k) return ''; const [lt, dk] = LOGOS[k];
  return `<img src="${lt}" alt="${esc(k)}" class="${cls || ''}${dk ? ' lt hasdk' : ''}" loading="lazy">${dk ? `<img src="${dk}" alt="" aria-hidden="true" class="${cls || ''} dk" loading="lazy">` : ''}`; };

/* ---------- résumé: buttons appear only when a file is configured ---------- */
if (S.resume) $$('[data-resume]').forEach(a => { a.href = S.resume; if (/\.pdf$/i.test(S.resume)) a.setAttribute('download', ''); else { a.target = '_blank'; a.rel = 'noopener'; } a.hidden = false; });

/* ---------- logo strip ---------- */
$('#logoRow').innerHTML = ['Axos Bank', 'Amazon', 'Wells Fargo', 'Indiana University', 'San Diego State University']
  .map(k => `<span class="lsi${['Wells Fargo', 'Indiana University', 'San Diego State University'].includes(k) ? ' sq' : ''}">${logoImg(k)}</span>`).join('');

/* ---------- impact dashboard ---------- */
const IM = window.IMPACT;
$('#kpis').innerHTML = IM.map((m, i) => `<button type="button" class="kpi" data-i="${i}" aria-pressed="${i === 0}">
  <span class="kv" data-v="${m.v}" data-suf="${m.suf}">${m.v}${m.suf}</span><span class="kl">${esc(m.label)}</span>
  ${m.ba ? `<span class="kba">${m.ba[0]} → ${m.ba[1]}${m.ba[2]}</span>` : ''}<span class="kt">${m.kind}</span></button>`).join('');
const baBars = m => !m.ba ? '' : `<div class="ro-ba" aria-hidden="true"><span>Before</span><i style="--w:100%"></i><b>${m.ba[0]}${m.ba[2]}</b><span>After</span><i class="a" style="--w:${(m.ba[1] / m.ba[0] * 100).toFixed(1)}%"></i><b>${m.ba[1]}${m.ba[2]}</b></div>`;
const readout = i => { const m = IM[i]; $('#readout').innerHTML = `<p><b>${m.v}${m.suf} ${esc(m.label)}</b><span class="src">${esc(m.src)}</span></p><p>${esc(m.note)}</p>${baBars(m)}`;
  $$('#kpis .kpi').forEach(b => b.setAttribute('aria-pressed', b.dataset.i == i)); };
readout(0);
$('#kpis').addEventListener('click', e => { const b = e.target.closest('.kpi'); if (b) readout(+b.dataset.i); });
$('#trendSlot').innerHTML = G.trend();

/* ---------- Axos: role list + lending lifecycle ---------- */
if ($('#lc')) {
const LC = window.LIFECYCLE; let lcI = 0, lcTimer = null, lcPaused = reduce, lcInView = false;
const lcDraw = i => { lcI = i;
  $('#lcTrack').innerHTML = LC.map((s, k) => `<button type="button" class="lcs${k < i ? ' done' : ''}" role="tab" id="lct${k}" aria-selected="${k === i}" aria-controls="lcPanel" tabindex="${k === i ? 0 : -1}" data-k="${k}"><i>${k + 1}</i><span>${esc(s.t)}</span></button>`).join('') +
    `<span class="lcbar" style="--p:${i / (LC.length - 1)}"></span>`;
  const s = LC[i];
  $('#lcPanel').setAttribute('aria-labelledby', 'lct' + i);
  $('#lcPanel').innerHTML = `<div class="fade"><p class="lcstep">Stage ${i + 1} of ${LC.length}</p><h3>${esc(s.t)}</h3><p>${esc(s.what)}</p>
    <dl><div class="lcauto"><dt>Where automation helps</dt><dd>${esc(s.auto)}</dd></div></dl></div>`; };
const lcSetPaused = p => { lcPaused = p; const b = $('#lcPlay'); b.setAttribute('aria-pressed', p); b.classList.toggle('paused', p); $('.tx', b).textContent = p ? 'Play' : 'Pause'; lcSchedule(); };
const lcSchedule = () => { clearInterval(lcTimer); lcTimer = null; if (!lcPaused && lcInView) lcTimer = setInterval(() => lcDraw((lcI + 1) % LC.length), 6500); };
lcDraw(0); lcSetPaused(lcPaused);
$('#lcTrack').addEventListener('click', e => { const b = e.target.closest('.lcs'); if (!b) return; lcDraw(+b.dataset.k); lcSetPaused(true); $('#lct' + b.dataset.k).focus(); });
$('#lcTrack').addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (d == null) return; e.preventDefault();
  const n = (lcI + d + LC.length) % LC.length; lcDraw(n); lcSetPaused(true); $('#lct' + n).focus(); });
$('#lcPlay').addEventListener('click', () => lcSetPaused(!lcPaused));
['mouseenter', 'focusin'].forEach(ev => $('#lc').addEventListener(ev, () => { clearInterval(lcTimer); lcTimer = null; }));
['mouseleave', 'focusout'].forEach(ev => $('#lc').addEventListener(ev, e => { if (!$('#lc').contains(e.relatedTarget)) lcSchedule(); }));
if ('IntersectionObserver' in window) new IntersectionObserver(es => es.forEach(e => { lcInView = e.isIntersecting; lcSchedule(); }), { threshold: .35 }).observe($('#lc'));
}

/* ---------- projects ---------- */
const F = window.FLAGSHIPS, FT = window.FEATURED, AR = window.ARCHIVE;
const byId = id => F.concat(FT, AR).find(p => p.id === id);
const badge = () => '';
const flagVis = { app: 'concept', opsx: 'trend', llm: 'targets' };
$('#flags').innerHTML = F.map((p, i) => `<article class="flag${i % 2 ? ' rev' : ''}" data-p="${p.id}">
  <div class="flag-copy">
   <p class="fk">${esc(p.kicker)} ${badge(p)}</p>
   <h3>${esc(p.t)}</h3>
   <p class="hook">${esc(p.hook)}</p>
   <dl class="par"><div><dt>Problem</dt><dd>${esc(p.ps)}</dd></div><div><dt>What I did</dt><dd>${esc(p.act)}</dd></div></dl>
   <div class="flag-metric"><div class="fm-k">${p.s === 'res' ? 'Result' : 'Success criteria'}</div><b>${esc(p.metric[0])}</b><span>${esc(p.metric[1])}</span></div>
   <button type="button" class="btn ink" data-open="${p.id}" aria-haspopup="dialog">Read the case study <span aria-hidden="true">→</span></button>
  </div>
  <div class="flag-vis" aria-hidden="false">${p.id === 'app' ? G.concept() : p.id === 'opsx' ? G.trend() : `<figure class="gimg plain"><img src="img/cfpb-flow.jpg" alt="Complaint triage workflow from George's proposal deck"></figure>`}</div>
 </article>`).join('');
$('#feat').innerHTML = FT.map(p => `<article class="fcard" data-p="${p.id}">
  <div class="ftop"><span class="org">${logoImg(p.o, 'olg')}${esc(p.o)}</span>${badge(p)}</div>
  <h4>${esc(p.t)}</h4><p>${esc(p.d)}</p>
  ${p.n.length ? `<div class="nums">${p.n.map(([v, l]) => `<span class="num b-res"><b>${esc(v)}</b>${esc(l)}</span>`).join('')}</div>` : ''}
  <button type="button" class="more" data-open="${p.id}" aria-haspopup="dialog">Details <span aria-hidden="true">→</span></button></article>`).join('');
$('#archCount').textContent = `${AR.length} projects`;
$('#archList').innerHTML = AR.map(p => `<button type="button" class="arow" data-open="${p.id}" aria-haspopup="dialog">
  <span class="acat">${esc(p.c)}</span><span class="at"><b>${esc(p.t)}</b><span>${esc(p.d)}</span></span>${badge(p)}<span class="ago" aria-hidden="true">→</span></button>`).join('');

/* ---------- dialog (case studies + details) ---------- */
const dlg = $('#pm'); let list = [], idx = 0, lastFocus = null;
const section = (h, body) => body ? `<section class="cs"><h4>${h}</h4>${body}</section>` : '';
const fill = p => {
  const isFlag = !!p.summary;
  const nums = (p.results || p.n || []).map(r => `<div class="num b-res"><b>${esc(r[0])}</b>${esc(r[1])}${r[2] ? `<small>${esc(r[2])}</small>` : ''}</div>`).join('');
  $('#pmIn').innerHTML = `<header class="pm-head"><div><p class="org">${logoImg(p.o, 'olg')}${esc(p.o)}</p><h3 id="pmTitle">${esc(p.t)}</h3></div>${badge(p)}
    <button type="button" class="pm-x" id="pmClose" aria-label="Close">✕</button></header>
    ${isFlag ? `<p class="pm-sum">${esc(p.summary)}</p>
      <div class="pm-grid">${section('Problem', `<p>${esc(p.problem)}</p>`)}${section('Objective', `<p>${esc(p.objective)}</p>`)}${section('My role', `<p>${esc(p.role)}</p>`)}</div>
      <div class="pm-g">${p.g()}</div>
      ${section('Approach', `<ol class="steps">${p.approach.map(a => `<li>${esc(a)}</li>`).join('')}</ol>`)}
      ${section(p.s === 'res' ? 'Results' : 'Success criteria', `<div class="nums big">${nums}</div>`)}`
    : `<p class="pm-sum">${esc(p.long)}</p><div class="pm-g">${p.g()}</div>
      ${section('What I did', `<ul class="steps dot">${p.did.map(a => `<li>${esc(a)}</li>`).join('')}</ul>`)}
      ${nums ? section('Numbers', `<div class="nums">${nums}</div>`) : ''}`}
    <div class="tags">${(p.k || []).map(k => `<span>${esc(k)}</span>`).join('')}</div>
    ${list.length > 1 ? `<nav class="pm-nav" aria-label="Case study navigation"><button type="button" id="pmPrev">← ${esc(list[(idx - 1 + list.length) % list.length].t)}</button><span>${idx + 1} / ${list.length}</span><button type="button" id="pmNext">${esc(list[(idx + 1) % list.length].t)} →</button></nav>` : ''}`;
  $('#pmIn').scrollTop = 0;
  $('#pmClose').onclick = close;
  if ($('#pmPrev')) { $('#pmPrev').onclick = () => go(-1); $('#pmNext').onclick = () => go(1); }
  if (p.init) p.init();
  };
const go = d => { idx = (idx + d + list.length) % list.length; fill(list[idx]); $('#pmClose').focus(); };
const open = (items, i) => { list = items; idx = i; lastFocus = document.activeElement; fill(list[idx]);
  try { dlg.showModal(); } catch (e) { dlg.setAttribute('open', ''); }
  document.body.classList.add('locked'); $('#pmClose').focus(); };
const close = () => { $$('#pm video').forEach(v => v.pause()); if (dlg.open) { try { dlg.close(); } catch (e) { dlg.removeAttribute('open'); } } };
dlg.addEventListener('close', () => { $$('#pm video').forEach(v => v.pause()); document.body.classList.remove('locked'); if (lastFocus) lastFocus.focus(); });
dlg.addEventListener('click', e => { if (e.target === dlg) close(); });
dlg.addEventListener('keydown', e => { if (list.length < 2 || e.target.closest('button,a,input')) return; if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); });
const groupOf = id => [F, FT, AR].find(g => g.some(p => p.id === id));
const openById = id => { const g = groupOf(id); if (!g) return; open(g, g.findIndex(p => p.id === id)); };
document.addEventListener('click', e => { const b = e.target.closest('[data-open]'); if (b) { e.preventDefault(); openById(b.dataset.open); } });

/* ---------- career journey ---------- */
const X = window.EXPERIENCE.slice().reverse(); // oldest → newest
let jI = X.length - 1;
$('#jrail').innerHTML = `<div class="jline" aria-hidden="true"><i></i></div>` + X.map((x, k) => {
  const key = logoKey(x.co), src = key ? (x.logoVariant === 'dk' && LOGOS[key][1] ? LOGOS[key][1] : LOGOS[key][0]) : '';
  return `<button type="button" class="jn${x.current ? ' cur' : ''}" role="tab" id="jt${k}" aria-controls="jdetail" data-k="${k}" style="--dbg:${x.color}">
   <span class="dot">${src ? `<img src="${src}" alt="">` : ''}</span><span class="yr">${esc(x.when)}</span><b>${esc(x.co)}</b><span class="rl">${esc(x.role)}</span></button>`; }).join('');
$('#jrail').insertAdjacentHTML('beforebegin', `<div class="jhint" id="jhint">
  <span class="jh-tx"><b>${matchMedia('(hover:none)').matches ? 'Tap' : 'Click'} any role</b> for highlighted accomplishments</span>
  <span class="jh-nav"><button type="button" class="jh-b" id="jPrev" aria-label="Previous role">←</button><span class="jh-ct" id="jCt" aria-live="polite"></span><button type="button" class="jh-b" id="jNext" aria-label="Next role">→</button></span></div>`);
const jDraw = k => { jI = k; const x = X[k];
  $$('#jrail .jn').forEach(b => { const on = +b.dataset.k === k; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; if (on) b.classList.add('seen'); });
  $('#jCt').textContent = `${k + 1} of ${X.length}`; $('#jPrev').disabled = k === 0; $('#jNext').disabled = k === X.length - 1;
  $('#jdetail').setAttribute('aria-labelledby', 'jt' + k);
  const projs = x.projects.map(id => byId(id)).filter(Boolean);
  $('#jdetail').innerHTML = `<div class="fade jd${x.photo ? ' has-photo' : ''}">
   ${x.photo ? `<figure class="jd-photo"><img src="${x.photo[0]}" alt="${esc(x.photo[1])}" loading="lazy"></figure>` : ''}
   <div class="jd-head"><span class="jd-logo" style="--dbg:${x.color}">${logoImg(x.co)}</span>
    <div><p class="jd-when">${esc(x.when)}${x.where ? ' · ' + esc(x.where) : ''}${x.current ? ' <span class="badge b-now">Current</span>' : ''}</p>
    <h3>${esc(x.role)}</h3><p class="jd-co">${esc(x.co)}${x.team ? ' · ' + esc(x.team) : ''}</p></div></div>
   <p class="jd-sum">${esc(x.summary)}</p>
   <ul class="ticks">${x.pts.map(p => `<li>${esc(p)}</li>`).join('')}</ul>
   <div class="jd-foot"><div><span class="jd-l">Skills developed</span><div class="tags">${x.skills.map(s => `<span>${esc(s)}</span>`).join('')}</div></div>
   ${projs.length ? `<div><span class="jd-l">Related work</span><div class="jd-links">${projs.map(p => `<button type="button" class="lnk" data-open="${p.id}">${esc(p.t)} →</button>`).join('')}</div></div>` : x.link ? `<div><span class="jd-l">Related</span><div class="jd-links"><a class="lnk" href="${x.link}">More on my Axos work →</a></div></div>` : ''}</div>
  </div>`; };
jDraw(jI);
$('#jrail').addEventListener('click', e => { const b = e.target.closest('.jn'); if (b) { jDraw(+b.dataset.k); $('#jhint').classList.add('used'); } });
$('#jPrev').addEventListener('click', () => { jDraw(Math.max(0, jI - 1)); $('#jhint').classList.add('used'); });
$('#jNext').addEventListener('click', () => { jDraw(Math.min(X.length - 1, jI + 1)); $('#jhint').classList.add('used'); });
$('#jrail').addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d == null) return; e.preventDefault(); const n = Math.max(0, Math.min(X.length - 1, jI + d)); jDraw(n); $('#jt' + n).focus(); });

document.addEventListener('click', e => { const b = e.target.closest('[data-jump]'); if (!b) return; const k = X.findIndex(x => x.id === b.dataset.jump);
  if (k < 0) return; jDraw(k); $('#journey').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); });

/* ---------- nav, scroll progress, scrollspy, back to top ---------- */
const mb = $('#menuBtn'), ln = $('#links');
mb.addEventListener('click', () => { const o = ln.classList.toggle('open'); mb.setAttribute('aria-expanded', o); });
$$('a', ln).forEach(a => a.addEventListener('click', () => { ln.classList.remove('open'); mb.setAttribute('aria-expanded', false); }));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && ln.classList.contains('open')) { ln.classList.remove('open'); mb.setAttribute('aria-expanded', false); mb.focus(); } });
const secs = ['impact', 'now', 'journey', 'work', 'skills', 'education', 'about'].map(id => document.getElementById(id));
const navA = $$('#links a');
let ticking = false;
const onScroll = () => { ticking = false; const h = document.documentElement, sc = h.scrollTop, max = h.scrollHeight - h.clientHeight;
  $('#progress').style.transform = `scaleX(${max > 0 ? sc / max : 0})`;
  $('#totop').classList.toggle('show', sc > 900);
  let cur = ''; for (const s of secs) if (s && s.getBoundingClientRect().top < 160) cur = s.id;
  navA.forEach(a => { const on = a.getAttribute('href') === '#' + cur; a.classList.toggle('on', on); on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); }); };
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true }); onScroll();
$('#totop').addEventListener('click', () => scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));

/* ---------- copy email ---------- */
const copyBtn = $('#copyBtn'); let copyT = null;
const legacyCopy = () => { const ta = document.createElement('textarea'); ta.value = S.email; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(ta); ta.select();
  let ok = false; try { ok = document.execCommand('copy'); } catch (e) {} ta.remove(); return ok; };
copyBtn.addEventListener('click', async () => { const m = $('#copyMsg'); let ok = false;
  try { await navigator.clipboard.writeText(S.email); ok = true; } catch (e) { ok = legacyCopy(); }
  if (ok) { copyBtn.textContent = 'Copied ✓'; copyBtn.classList.add('done'); m.textContent = 'Email address copied to clipboard'; clearTimeout(copyT);
    copyT = setTimeout(() => { copyBtn.textContent = 'Copy email'; copyBtn.classList.remove('done'); m.textContent = ''; }, 2400); }
  else { const r = document.createRange(); r.selectNodeContents($('.mail')); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); m.textContent = 'Address selected: press Ctrl/⌘ + C to copy.'; } });

/* ---------- reveal on scroll + KPI count-up (content is visible without JS / with reduced motion) ---------- */
const countUp = el => { const end = +el.dataset.v, suf = el.dataset.suf; if (reduce || !end) return; const t0 = performance.now(), D = 1100;
  const tick = t => { const k = Math.min(1, (t - t0) / D); el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))) + suf; if (k < 1) requestAnimationFrame(tick); }; requestAnimationFrame(tick); };
/* count up the number inside a text like "1.48 hrs" or "−31%", keeping its format */
const countText = el => { const m = el.textContent.match(/^([^\d]*)([\d.]+)(.*)$/); if (!m || reduce) return; const [, pre, num, suf] = m, end = +num, dp = (num.split('.')[1] || '').length, t0 = performance.now(), D = 1000;
  const tick = t => { const k = Math.min(1, (t - t0) / D); el.textContent = pre + (end * (1 - Math.pow(1 - k, 3))).toFixed(dp) + suf; if (k < 1) requestAnimationFrame(tick); }; requestAnimationFrame(tick); };
const revealSel = '.sechead,.kpi,.panel,.howstrip,.flag,.fcard,.degree,.certs,.now-copy,.lc,.glance,.jrail,.sx,.about-body';
if ('IntersectionObserver' in window && !reduce) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; const el = e.target; el.classList.add('in');
    if (el.classList.contains('kpi')) countUp($('.kv', el)); if (el.classList.contains('jrail')) el.classList.add('drawn');
    if (el.classList.contains('p-cycle')) $$('.cyc-row b,.cyc-note strong', el).forEach((b, i) => setTimeout(() => countText(b), 250 + i * 120)); io.unobserve(el); }), { threshold: .1, rootMargin: '0px 0px -30px 0px' });
  $$(revealSel).forEach((el, i) => { el.classList.add('rv'); el.style.setProperty('--d', (i % 5) * 70 + 'ms'); io.observe(el); });
} else { $$('.jrail').forEach(el => el.classList.add('drawn')); }
/* journey: the line fills as you scroll and each stop lights up when the line reaches it */
(() => { const rail = $('#jrail'); if (!rail) return; const stops = $$('.jn', rail), n = stops.length;
  if (reduce) { rail.style.setProperty('--p', 1); stops.forEach(s => s.classList.add('lit')); return; }
  rail.classList.add('scrub');
  const upd = () => { const r = rail.getBoundingClientRect(), vh = innerHeight, mob = innerWidth <= 760;
    const a = mob ? vh * .78 : vh * .88, b = mob ? vh * .45 - r.height * .55 : vh * .40;
    const p = Math.min(1, Math.max(0, (a - r.top) / (a - b))); rail.style.setProperty('--p', p.toFixed(3));
    stops.forEach((s, k) => { const on = p >= (n > 1 ? k / (n - 1) : 0) - .001; if (on && !s.classList.contains('lit')) s.classList.add('lit', 'ping'); else if (!on) s.classList.remove('lit'); }); };
  let tk = false; addEventListener('scroll', () => { if (!tk) { tk = true; requestAnimationFrame(() => { tk = false; upd(); }); } }, { passive: true }); addEventListener('resize', upd); upd();
  stops.forEach(s => s.addEventListener('animationend', () => s.classList.remove('ping')));
})();
// safety net: never leave content hidden (e.g. print, or an observer that never fires)
addEventListener('beforeprint', () => $$('.rv').forEach(el => el.classList.add('in')));
setTimeout(() => $$('.rv').forEach(el => { const r = el.getBoundingClientRect(); if (r.top < innerHeight) el.classList.add('in'); }), 2500);

/* ---------- pointer spotlight on interactive surfaces ---------- */
document.addEventListener('pointermove', e => { const c = e.target.closest && e.target.closest('.fcard,.kpi,.lcpanel,.jdetail,.flag'); if (!c) return;
  const r = c.getBoundingClientRect(); c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px'); }, { passive: true });

/* ---------- floating section jump: desktop rail + mobile bar ---------- */
const FJ = [['top', 'Top'], ['impact', 'Impact'], ['now', 'Axos'], ['journey', 'Journey'], ['work', 'Work'], ['skills', 'Skills'], ['education', 'Education'], ['about', 'About'], ['contact', 'Contact']];
const fjEls = FJ.map(([id]) => document.getElementById(id));
document.body.insertAdjacentHTML('beforeend',
  `<nav class="fj-rail" id="fjRail" aria-label="Jump to section"><ol>${FJ.map(([id, l]) => `<li><a href="#${id}" data-fj="${id}" aria-label="${l}"><i></i><span>${l}</span></a></li>`).join('')}</ol></nav>
   <nav class="fj-bar" id="fjBar" aria-label="Section navigation">
    <button type="button" class="fj-step" id="fjPrev" aria-label="Previous section"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg></button>
    <button type="button" class="fj-cur" id="fjCur" aria-haspopup="dialog" aria-expanded="false" aria-controls="fjSheet"><span id="fjLbl">Top</span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg></button>
    <button type="button" class="fj-step" id="fjNext" aria-label="Next section"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>
   </nav>
   <div class="fj-sheet" id="fjSheet" hidden><div class="fj-back" id="fjBack"></div><div class="fj-panel" role="dialog" aria-modal="true" aria-label="Jump to section"><ul>${FJ.map(([id, l]) => `<li><a href="#${id}" data-fj="${id}"><span>${l}</span><i></i></a></li>`).join('')}</ul></div></div>`);
let fjI = 0, fjTick = false;
const fjGo = i => { const el = fjEls[i]; if (!el) return; if (i === 0) scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); else el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); };
const fjSheet = $('#fjSheet'), fjCur = $('#fjCur');
const fjOpen = o => { fjSheet.hidden = !o; fjCur.setAttribute('aria-expanded', o); document.body.classList.toggle('fj-lock', o); if (o) ($('.fj-panel a.on', fjSheet) || $('.fj-panel a', fjSheet)).focus(); else fjCur.focus(); };
const fjUpdate = () => { fjTick = false; let cur = 0;
  fjEls.forEach((s, i) => { if (s && s.getBoundingClientRect().top < innerHeight * .4) cur = i; });
  fjI = cur; const shown = scrollY > 500;
  $('#fjRail').classList.toggle('show', shown); $('#fjBar').classList.toggle('show', shown);
  $$('[data-fj]').forEach(a => { const on = a.dataset.fj === FJ[cur][0]; a.classList.toggle('on', on); on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); });
  $('#fjLbl').textContent = FJ[cur][1]; $('#fjPrev').disabled = cur === 0; $('#fjNext').disabled = cur === FJ.length - 1; };
addEventListener('scroll', () => { if (!fjTick) { fjTick = true; requestAnimationFrame(fjUpdate); } }, { passive: true }); fjUpdate();
/* mobile: side button that fans out a half circle of sections */
(() => {
  const n = FJ.length, rm = 136, ymax = 124;
  document.body.insertAdjacentHTML('beforeend', `<div class="fj-fan" id="fjFan">
    <div class="fj-arc" aria-hidden="true"></div>
    <svg class="fj-rays" width="1" height="1" aria-hidden="true">${FJ.map((f, i) => { const y = -ymax + i * (2 * ymax / (n - 1)), x = -Math.sqrt(rm * rm - y * y), L = Math.hypot(x, y), sx = x / L * 30, sy = y / L * 30; return `<line x1="${sx.toFixed(1)}" y1="${sy.toFixed(1)}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" style="--d:${i * 18}ms"/>`; }).join('')}</svg>
    <ul id="fjFanList" role="menu" aria-label="Jump to section">${FJ.map(([id, l], i) => {
      const y = -ymax + i * (2 * ymax / (n - 1)), x = -Math.sqrt(rm * rm - y * y);
      return `<li role="none" style="--x:${x.toFixed(1)}px;--y:${y.toFixed(1)}px;--d:${i * 18}ms"><a role="menuitem" href="#${id}" data-fan="${id}">${l}</a></li>`; }).join('')}</ul>
    <button type="button" class="fj-fab" id="fjFab" aria-expanded="false" aria-controls="fjFanList" aria-label="Jump to section">
      <svg class="i-menu" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"/></svg><svg class="i-x" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
    </button>
    <svg class="fj-prog" width="58" height="58" viewBox="0 0 58 58" aria-hidden="true"><circle class="trk" cx="29" cy="29" r="27"/><circle class="bar" id="fjProg" cx="29" cy="29" r="27" pathLength="100"/></svg></div>`);
  const fan = $('#fjFan'), fab = $('#fjFab'), prog = $('#fjProg'), rays = $$('#fjFan .fj-rays line');
  const buzz = ms => { try { navigator.vibrate && navigator.vibrate(ms); } catch (_) {} };
  const set = o => { fan.classList.toggle('open', o); fab.setAttribute('aria-expanded', o); };
  fab.addEventListener('click', () => { const o = !fan.classList.contains('open'); set(o); if (o) buzz(8); });
  $$('#fjFanList a').forEach((a, i) => a.addEventListener('click', e => { e.preventDefault(); buzz(12); a.classList.add('tap');
    setTimeout(() => { a.classList.remove('tap'); set(false); fjGo(i); }, reduce ? 0 : 190); }));
  document.addEventListener('click', e => { if (!fan.contains(e.target)) set(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && fan.classList.contains('open')) { set(false); fab.focus(); } });
  const sync = () => { fan.classList.toggle('show', scrollY > 500);
    $$('#fjFanList a').forEach((a, i) => { const on = a.dataset.fan === FJ[fjI][0]; a.classList.toggle('on', on); rays[i] && rays[i].classList.toggle('on', on); });
    const max = document.documentElement.scrollHeight - innerHeight; prog.style.strokeDashoffset = 100 - Math.min(100, Math.max(0, max > 0 ? scrollY / max * 100 : 0)); };
  addEventListener('scroll', () => requestAnimationFrame(sync), { passive: true }); sync();
})();
/* mobile: show three skill groups, the rest behind a button */
(() => { const sx = $('#sxGroups'); if (!sx) return; const n = sx.querySelectorAll('.sxg').length - 3; if (n <= 0) return;
  sx.insertAdjacentHTML('afterend', `<button type="button" class="sx-more" id="sxMore" aria-expanded="false" aria-controls="sxGroups">Show all skills <span>(${n} more)</span></button>`);
  $('#sxMore').addEventListener('click', e => { const o = sx.classList.toggle('open'); e.currentTarget.setAttribute('aria-expanded', o);
    e.currentTarget.innerHTML = o ? 'Show fewer skills' : `Show all skills <span>(${n} more)</span>`; if (!o) sx.scrollIntoView({ block: 'start' }); }); })();
const fjPrevGo = () => { const el = fjEls[fjI]; const into = el && el.getBoundingClientRect().top < -120; fjGo(into ? fjI : Math.max(0, fjI - 1)); };
const fjNextGo = () => fjGo(Math.min(FJ.length - 1, fjI + 1));
$('#fjPrev').addEventListener('click', fjPrevGo);
$('#fjNext').addEventListener('click', fjNextGo);
/* J / K keyboard shortcuts (ignored while typing, in dialogs or with modifier keys) */
document.addEventListener('keydown', e => { if (e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented) return; const k = e.key.toLowerCase(); if (k !== 'j' && k !== 'k') return;
  if (e.target.closest && e.target.closest('input,textarea,select,[contenteditable]')) return; if (dlg.open || !fjSheet.hidden) return; e.preventDefault(); k === 'j' ? fjNextGo() : fjPrevGo(); });
fjCur.addEventListener('click', () => fjOpen(fjSheet.hidden));
$('#fjBack').addEventListener('click', () => fjOpen(false));
fjSheet.addEventListener('click', e => { const a = e.target.closest('a[data-fj]'); if (!a) return; e.preventDefault(); fjOpen(false); fjGo(FJ.findIndex(f => f[0] === a.dataset.fj)); });
document.addEventListener('keydown', e => { if (fjSheet.hidden) return; if (e.key === 'Escape') { fjOpen(false); return; }
  if (e.key === 'Tab') { const l = $$('.fj-panel a', fjSheet), f = l[0], z = l[l.length - 1];
    if (e.shiftKey && document.activeElement === f) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); f.focus(); } } });
$('#fjRail').addEventListener('click', e => { const a = e.target.closest('a[data-fj]'); if (!a) return; e.preventDefault(); fjGo(FJ.findIndex(f => f[0] === a.dataset.fj)); });

/* ---------- plain-English definitions for jargon (first mention only) ---------- */
const GLOSS = [
  ['ICQA', 'Inventory Control & Quality Assurance: the Amazon team responsible for inventory accuracy and quality.'],
  ['LGB8', 'Amazon site code for the Rialto, CA facility.'],
  ['SCA7', 'Amazon site code for the San Diego, CA facility.'],
  ['DEA', 'A quality metric tracked in basis points. Lower is better.'],
  ['bps', 'Basis points. 100 bps = 1 percentage point.'],
  ['UAT', 'User acceptance testing: the people who will use a change confirm it works before it goes live.'],
  ['C&I', 'Commercial & Industrial lending.'],
  ['CRE', 'Commercial real estate lending.'],
  ['5S', 'Sort, Set in order, Shine, Standardize, Sustain: a method for keeping a workspace organized and consistent.']];
const glRe = new RegExp('(?<![\\w&])(' + GLOSS.map(g => g[0].replace(/[&]/g, '&')).join('|') + ')(?![\\w])', 'g');
const glMap = Object.fromEntries(GLOSS);
function gloss(root) { if (!root) return; const seen = new Set(); let n = 0;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: t => (!t.nodeValue.trim() || t.parentElement.closest('button,a,abbr,script,style,svg,noscript,[aria-hidden=true],.tags,.chips,.sxc,summary')) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
  const nodes = []; while (w.nextNode()) nodes.push(w.currentNode);
  nodes.forEach(t => { glRe.lastIndex = 0; if (!glRe.test(t.nodeValue)) return; glRe.lastIndex = 0; const frag = document.createDocumentFragment(); let last = 0, m, hit = false; const s = t.nodeValue;
    while ((m = glRe.exec(s))) { if (seen.has(m[1])) continue; seen.add(m[1]); hit = true; frag.append(s.slice(last, m.index)); const a = document.createElement('abbr'); a.className = 'gl'; a.tabIndex = 0; a.dataset.def = glMap[m[1]]; a.setAttribute('role', 'note'); a.textContent = m[1]; frag.append(a); last = m.index + m[1].length; n++; }
    if (hit) { frag.append(s.slice(last)); t.replaceWith(frag); } });
  return n; }
const tip = document.createElement('div'); tip.className = 'gl-tip'; tip.id = 'glTip'; tip.setAttribute('role', 'tooltip'); tip.hidden = true;
let tipFor = null;
const tipShow = a => { tipFor = a; tip.textContent = a.dataset.def; (a.closest('dialog') || document.body).appendChild(tip); tip.hidden = false; a.setAttribute('aria-describedby', 'glTip');
  const r = a.getBoundingClientRect(), tw = Math.min(280, innerWidth - 24); tip.style.width = tw + 'px';
  let x = Math.max(12, Math.min(innerWidth - tw - 12, r.left + r.width / 2 - tw / 2)); tip.style.left = x + 'px';
  const th = tip.offsetHeight; tip.style.top = (r.top - th - 10 > 8 ? r.top - th - 10 : r.bottom + 10) + 'px'; };
const tipHide = () => { if (tipFor) tipFor.removeAttribute('aria-describedby'); tipFor = null; tip.hidden = true; };
document.addEventListener('mouseover', e => { const a = e.target.closest && e.target.closest('abbr.gl'); if (a) tipShow(a); });
document.addEventListener('mouseout', e => { if (e.target.closest && e.target.closest('abbr.gl') && document.activeElement !== e.target) tipHide(); });
document.addEventListener('focusin', e => { const a = e.target.closest && e.target.closest('abbr.gl'); if (a) tipShow(a); });
document.addEventListener('focusout', e => { if (e.target.closest && e.target.closest('abbr.gl')) tipHide(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !tip.hidden) { tipHide(); } });
addEventListener('scroll', tipHide, { passive: true });

/* ---------- theme toggle (remembers the choice; follows the system until used) ---------- */
const root = document.documentElement, tb = $('#themeBtn'), mq = matchMedia('(prefers-color-scheme: dark)');
let stored = null; try { stored = localStorage.getItem('gz-theme'); } catch (e) {}
if (stored === 'light' || stored === 'dark') root.dataset.theme = stored;
const eff = () => root.dataset.theme || (mq.matches ? 'dark' : 'light');
const ICON = { light: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>',
  dark: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>' };
const themeDraw = () => { const t = eff(); tb.innerHTML = ICON[t]; tb.setAttribute('aria-label', t === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'); };
tb.addEventListener('click', () => { const n = eff() === 'dark' ? 'light' : 'dark'; root.dataset.theme = n; try { localStorage.setItem('gz-theme', n); } catch (e) {} themeDraw(); });
mq.addEventListener && mq.addEventListener('change', themeDraw); themeDraw();

/* ---------- images fade in once loaded (no layout shift: sizes are reserved) ---------- */
$$('.portrait,.p-photo img').forEach(i => { const ok = () => i.classList.add('ok'); if (i.complete && i.naturalWidth) ok(); else { i.addEventListener('load', ok); i.addEventListener('error', ok); } });
setTimeout(() => $$('.portrait,.p-photo img').forEach(i => i.classList.add('ok')), 3500);

/* ---------- hero threads: keep the four lines joined to the portrait at any width ---------- */
(() => { const svg = $('.hero-pic .threads'), pic = $('.hero-pic'), img = $('.portrait'); if (!svg || !pic || !img) return;
  const ys = [120, 240, 450, 570].map(v => v / 640), paths = ['th1', 'th2', 'th3', 'th4'].map(id => document.getElementById(id));
  const labels = $$('.tlabels > g', svg), rings = $$(':scope > circle', svg), merge = $('.merge', svg);
  paths.forEach(p => p.setAttribute('pathLength', '1'));
  const draw = () => { const pr = pic.getBoundingClientRect(), ir = img.getBoundingClientRect(); const W = pr.width, H = pr.height; if (!W || !H || !ir.width) return;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('preserveAspectRatio', 'none');
    const tx = ir.left - pr.left + ir.width * .5, ty = ir.top - pr.top + ir.height * .58, x0 = 14, k = Math.min(1, Math.max(.78, W / 460));
    ys.forEach((f, i) => { const y = Math.max(20, Math.min(H - 20, f * H)); const span = Math.max(60, tx - x0);
      paths[i].setAttribute('d', `M${tx} ${ty} C ${tx - span * .45} ${ty + (y - ty) * .15}, ${x0 + span * .5} ${y}, ${x0 + 40 * k} ${y}`);
      if (labels[i]) labels[i].setAttribute('transform', `translate(0 ${y}) scale(${k})`); });
    rings.forEach(c => { c.setAttribute('cx', tx); c.setAttribute('cy', ty); });
    if (merge) { merge.setAttribute('cx', tx); merge.setAttribute('cy', ty); merge.style.transformOrigin = `${tx}px ${ty}px`; } };
  const go = () => requestAnimationFrame(draw);
  if (img.complete) go(); else img.addEventListener('load', go);
  addEventListener('resize', go, { passive: true }); if ('ResizeObserver' in window) new ResizeObserver(go).observe(pic); go(); })();

/* ---------- reduced motion: also stop the SVG animation ---------- */
if (reduce) $$('svg').forEach(s => { try { s.pauseAnimations(); } catch (e) {} });
})();
