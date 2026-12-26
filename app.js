/* Pega! — trilha, lições, treino e plano. O conteúdo está em dados.js. */
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const mix = a => { a = [...a]; for (let i = a.length; i > 1;) { const j = Math.random() * i-- | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const dia = (n = 0) => { const d = new Date(); d.setDate(d.getDate() - n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const calmo = matchMedia('(prefers-reduced-motion:reduce)').matches;
const META = 40;

/* ---------- ícones, mascote e ilustrações ---------- */
const ic = (d, f) => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="${f || 'none'}" stroke="${f ? 'none' : 'currentColor'}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const ESTRELA = '<path d="M12 2l3 6.6 7 .8-5.200 4.800 1.400 7L12 17.700 5.800 21.200l1.400-7L2 9.400l7-.8z"/>';
const I = {
  estrela: ic(ESTRELA, 'currentColor'), ok: ic('<path d="M5 13l5 5L20 6"/>'), cad: ic('<rect x="5" y="11" width="14" height="10" rx="3"/><path d="M8 11V7a4 4 0 018 0v4"/>'),
  lapis: ic('<path d="M4 20l1-5L16 4l4 4L9 19z M14 6l4 4"/>'), x: ic('<path d="M5 5l14 14M19 5L5 19"/>'),
  fogo: ic('<path fill="#ff6542" d="M12 1c1 5 7 7 7 14a7 7 0 01-14 0c0-4 2-5 3-8 2 1 2 3 2 4 2-3 3-6 2-10z"/><path fill="#ffd02e" d="M12 12c2 2 3 3 3 5a3 3 0 01-6 0c0-2 2-3 3-5z"/>', 'none'),
  raio: ic('<path fill="#ffd02e" d="M14 1L4 14h7l-2 9 11-14h-7z"/>', 'none'),
  som: ic('<path d="M4 9v6h4l5 4V5L8 9z M17 9a4 4 0 010 6"/>'), mudo: ic('<path d="M4 9v6h4l5 4V5L8 9z M17 9l5 6M22 9l-5 6"/>') };
const estrelas = (n, vazio = '#0003') => `<span class="est" role="img" aria-label="${n} de 3 estrelas">${[1, 2, 3].map(i => ic(ESTRELA, i <= n ? '#ffd02e' : vazio)).join('')}</span>`;

// Zuzu: a ideia que pega. corpo = grupo SVG centrado em 0,0 com raio ~60
const zuzuG = (cor, esc2, humor = 'feliz') => {
  const pontas = [...Array(9)].map((_, i) => { const a = i * 40 * Math.PI / 180, x = Math.cos(a), y = Math.sin(a);
    return `<path d="M${x * 48} ${y * 48}L${x * 67} ${y * 67}" stroke="${esc2}" stroke-width="9" stroke-linecap="round"/><circle cx="${x * 71}" cy="${y * 71}" r="9.500" fill="${cor}"/>`; }).join('');
  const boca = { feliz: '<path d="M-17 15q17 21 34 0z" fill="#1c1033"/><path d="M-8 22q8-5 16 0q-8 7-16 0" fill="#ff4d8d"/>', uau: '<ellipse cy="22" rx="8" ry="11" fill="#1c1033"/>',
    triste: '<path d="M-13 26q13-14 26 0" fill="none" stroke="#1c1033" stroke-width="5" stroke-linecap="round"/>', festa: '<path d="M-24 11q24 38 48 0z" fill="#1c1033"/><path d="M-12 25q12-8 24 0q-12 11-24 0" fill="#ff4d8d"/>' }[humor];
  return `<g class="zz">${pontas}<circle r="54" fill="${cor}"/><path d="M54 0A54 54 0 01-38 38 58 58 0 0054 0z" fill="${esc2}" opacity=".55"/><ellipse cx="-22" cy="-34" rx="14" ry="7" fill="#fff" opacity=".6" transform="rotate(-35 -22 -34)"/>
  <g class="olho"><ellipse cx="-17" cy="-7" rx="13" ry="15" fill="#fff"/><ellipse cx="17" cy="-7" rx="13" ry="15" fill="#fff"/><circle cx="-14" cy="-5" r="7" fill="#1c1033"/><circle cx="20" cy="-5" r="7" fill="#1c1033"/><circle cx="-11" cy="-8" r="2.500" fill="#fff"/><circle cx="23" cy="-8" r="2.500" fill="#fff"/></g>${boca}</g>`; };
const zuzu = (h, cor = '#17c177', s = '#0c8f56') => `<svg viewBox="-85 -85 170 170" aria-hidden="true"><g class="boia">${zuzuG(cor, s, h)}</g></svg>`;
const CENA = (() => {
  const f = [[92, 70, .5, '#ff6542', '#d9431f', 'uau'], [440, 62, .55, '#1f5eff', '#0b3fc4', 'feliz'], [66, 250, .58, '#ff4d8d', '#cc2463', 'festa'], [452, 262, .5, '#6a35ff', '#4a1dcc', 'uau'], [262, 326, .36, '#12cdb8', '#07998a', 'feliz'], [262, 26, .3, '#fff', '#d9d2ea', 'feliz']];
  return `<svg class="cena" viewBox="0 0 520 360" role="img" aria-label="Zuzu, a ideia que pega, se espalha para seis Zuzus menores">` +
    f.map(([x, y]) => `<path class="fio" d="M262 176Q${(262 + x) / 2 + (y - 176) / 5} ${(176 + y) / 2 - (x - 262) / 8} ${x} ${y}" fill="none" stroke="#1c1033" stroke-width="5" stroke-linecap="round"/>`).join('') +
    f.map(([x, y, s, c, d, h], i) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="nasce" style="animation-delay:${.3 + i * .35}s">${zuzuG(c, d, h)}</g></g>`).join('') +
    `<g transform="translate(262 176) scale(1.300)"><g class="boia">${zuzuG('#17c177', '#0c8f56', 'festa')}</g></g></svg>`; })();
const ARTE = {
  megafone: '<path d="M60 78L150 36v108L60 104z" fill="#fff"/><path d="M60 92l90 22v30L60 104z" fill="#e3daf2"/><ellipse cx="150" cy="90" rx="17" ry="54" fill="#ffd02e"/><ellipse cx="152" cy="90" rx="8" ry="30" fill="#1c1033"/><rect x="34" y="74" width="34" height="34" rx="10" fill="#1c1033"/><path d="M66 108l12 42h20L88 112z" fill="#1c1033"/><path d="M178 58l18-12M184 90h22M178 122l18 12" stroke="#fff" stroke-width="9" stroke-linecap="round"/>',
  cabine: '<rect x="56" y="20" width="104" height="148" rx="8" fill="#ff4d5e"/><path d="M134 20h18a8 8 0 018 8v132a8 8 0 01-8 8h-18z" fill="#c22338"/><rect x="48" y="12" width="120" height="20" rx="8" fill="#ff7280"/><rect x="70" y="42" width="58" height="112" fill="#1c1033"/><path d="M70 42l40 12v112l-40-12z" fill="#ffd02e"/><path d="M110 54l18 0v100h-18z" fill="#7d5cff"/><circle cx="102" cy="112" r="4" fill="#1c1033"/><path d="M80 80q0-14 10-11" stroke="#1c1033" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M80 80v18" stroke="#1c1033" stroke-width="8" stroke-linecap="round"/><path d="M40 168h136" stroke="#fff" stroke-width="8" stroke-linecap="round"/>',
  cafe: '<ellipse cx="96" cy="154" rx="80" ry="13" fill="#d67c00"/><path d="M40 72h104v36a44 44 0 01-44 44H84a44 44 0 01-44-44z" fill="#fff"/><path d="M118 72h26v36a44 44 0 01-44 44c14-10 18-40 18-80z" fill="#e6dcf0"/><path d="M144 84h10a18 18 0 010 36h-12" fill="none" stroke="#fff" stroke-width="10"/><ellipse cx="92" cy="72" rx="52" ry="12" fill="#5a2a12"/><path class="boia" d="M72 52q-10-14 0-26M94 52q-10-16 0-32M116 52q-10-14 0-26" stroke="#1c1033" stroke-width="7" fill="none" stroke-linecap="round"/><g transform="rotate(-18 170 140)"><rect x="142" y="126" width="62" height="13" rx="4" fill="#5a2a12"/><rect x="142" y="142" width="62" height="13" rx="4" fill="#7a3d1e"/><rect x="142" y="124" width="26" height="33" fill="#ff4d5e"/></g>',
  violao: '<g transform="rotate(38 105 95)"><rect x="96" y="-14" width="18" height="86" fill="#5a2a12"/><rect x="90" y="-32" width="30" height="24" rx="5" fill="#1c1033"/><path d="M105 62c34 0 34 26 26 38 22 10 18 62-26 62s-48-52-26-62c-8-12-8-38 26-38z" fill="#ffa51f"/><path d="M105 62c34 0 34 26 26 38 22 10 18 62-26 62 24-20 22-70 0-100z" fill="#d67c00"/><circle cx="105" cy="104" r="14" fill="#1c1033"/><rect x="88" y="138" width="34" height="8" rx="3" fill="#1c1033"/><path d="M101-8v148M109-8v148" stroke="#fff" stroke-width="2"/></g><path d="M62 96l16 10-6 14 18 8" stroke="#fff" stroke-width="6" fill="none" stroke-linejoin="round"/><path d="M164 112l12 16 18-8-6 20 16 12-20 4-2 20-14-14-18 10 6-20-16-12 20-6z" fill="#ffd02e"/>',
  fones: '<rect x="62" y="22" width="90" height="146" rx="18" fill="#1c1033"/><rect x="72" y="34" width="70" height="54" rx="6" fill="#ffd02e"/><path d="M96 74V50l22-5v22" stroke="#1c1033" stroke-width="6" fill="none"/><circle cx="92" cy="74" r="7" fill="#1c1033"/><circle cx="114" cy="68" r="7" fill="#1c1033"/><circle cx="107" cy="128" r="27" fill="#fff"/><circle cx="107" cy="128" r="10" fill="#1c1033"/><path d="M107 24C107-14 22-6 24 52M107 24c0-38 88-34 84 28" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/><g fill="#fff"><circle cx="24" cy="56" r="14"/><rect x="20" y="58" width="11" height="34" rx="5"/><circle cx="191" cy="56" r="14"/><rect x="185" y="58" width="11" height="34" rx="5"/></g>',
  milho: '<path d="M105 12c30 0 38 40 38 78s-14 74-38 74-38-36-38-74 8-78 38-78z" fill="#ffd02e"/><g fill="#ffa51f">' + [0, 1, 2, 3, 4, 5, 6].map(r => [0, 1, 2].map(c => `<circle cx="${86 + c * 19 + (r % 2 ? 4 : -3)}" cy="${32 + r * 17}" r="6.500"/>`).join('')).join('') + '</g><path d="M104 170C50 168 34 120 40 66c26 24 54 56 64 104z" fill="#0c8f56"/><path d="M104 170c54-2 72-52 66-106-28 24-56 58-66 106z" fill="#17c177"/><path d="M104 170c-14-32-30-60-52-84M106 170c12-34 32-62 52-86" stroke="#075c36" stroke-width="4" fill="none"/>',
  cavalo: '<path d="M28 158h150" stroke="#07998a" stroke-width="12" stroke-linecap="round"/><path d="M52 82h84l12-48 14-14 4 16 28 20-8 16-24-4-10 50H52z" fill="#c9793a"/><path d="M52 104h104l-4 14H52z" fill="#8f4d1c"/><path d="M148 34l-14 48h-14l14-48 14-14z" fill="#5a2a12"/><path d="M58 116h20v34H58zM128 116h20v34h-20z" fill="#a85f29"/><path d="M52 84q-20 6-18 40" stroke="#5a2a12" stroke-width="10" fill="none" stroke-linecap="round"/><circle cx="168" cy="46" r="4" fill="#1c1033"/><rect x="82" y="84" width="34" height="28" rx="4" fill="#1c1033"/><circle cx="93" cy="97" r="4.500" fill="#fff"/><circle cx="106" cy="97" r="4.500" fill="#fff"/><g fill="#1c1033"><circle cx="66" cy="154" r="15"/><circle cx="140" cy="154" r="15"/></g><g fill="#ffd02e"><circle cx="66" cy="154" r="5"/><circle cx="140" cy="154" r="5"/></g>',
  foguete: '<g class="boia"><g transform="rotate(28 105 90)"><path d="M88 138q17 52 34 0z" fill="#ffd02e"/><path d="M80 96l-24 30v24l28-14zM130 96l24 30v24l-28-14z" fill="#ff4d8d"/><path d="M105 4c30 26 32 78 20 136H85C73 82 75 30 105 4z" fill="#fff"/><path d="M105 4c30 26 32 78 20 136h-16c14-50 14-100-4-136z" fill="#cfc4e6"/><circle cx="105" cy="70" r="17" fill="#1f5eff"/><circle cx="105" cy="70" r="17" fill="none" stroke="#1c1033" stroke-width="6"/></g></g><g fill="#ffd02e"><circle cx="30" cy="40" r="5"/><circle cx="186" cy="130" r="6"/><circle cx="50" cy="150" r="4"/></g>' };
const arte = n => `<svg class="arte" viewBox="0 0 215 180" aria-hidden="true">${ARTE[n]}</svg>`;

/* ---------- estado: navegador + conta ---------- */
const CH = 'pega-v1', novo = () => ({ dias: {}, feitas: {}, miss: {}, proj: {}, atual: '', som: true, ts: 0 });
let E = novo(); try { E = { ...E, ...JSON.parse(localStorage.getItem(CH) || '{}') }; } catch {}
let doc = null, prazo, gravando = false, sujo = false;
const local = () => { const t = JSON.stringify(E); try { localStorage.setItem(CH, t); } catch {} };
const salva = () => { E.ts = Date.now(); local(); sujo = true; clearTimeout(prazo); prazo = setTimeout(envia, 900); };
async function envia() {
  if (!doc || gravando || !sujo) return;
  gravando = true; sujo = false; let ok = true;
  try { await doc.set(JSON.parse(JSON.stringify(E))); } catch { ok = false; sujo = true; }
  gravando = false; if (sujo) { clearTimeout(prazo); prazo = setTimeout(envia, ok ? 900 : 15000); }
}
function junta(a, b) { // une dois aparelhos sem perder progresso
  const [v, n] = (a.ts || 0) > (b.ts || 0) ? [b, a] : [a, b], r = { ...novo(), ...v, ...n };
  const max = k => { const o = { ...v[k] }; for (const i in n[k]) o[i] = Math.max(o[i] || 0, n[k][i]); return o; };
  r.dias = max('dias'); r.feitas = max('feitas'); r.proj = { ...v.proj };
  for (const i in n.proj) if (!r.proj[i] || (n.proj[i].ts || 0) >= (r.proj[i].ts || 0)) r.proj[i] = n.proj[i];
  return r;
}
// código de progresso: leva os dados de um aparelho ou versão para outra
const PRE = 'PEGA1:', codigo = () => PRE + btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(E))));
function limpa(o) { // só aceita os campos e tipos conhecidos
  if (!o || typeof o !== 'object') return null; const r = novo(), num = (v, m) => Math.max(0, Math.min(m, Math.round(+v) || 0));
  for (const k in o.dias) if (/^\d{4}-\d\d-\d\d$/.test(k)) r.dias[k] = num(o.dias[k], 99999);
  for (const k in o.feitas) if (lic(k)) r.feitas[k] = num(o.feitas[k], 3);
  for (const k in o.miss) if (passo(k)) r.miss[k] = num(o.miss[k], 3);
  for (const k in o.proj) { const p = o.proj[k]; if (!/^[a-z0-9]{1,30}$/i.test(k) || !p) continue; const q = r.proj[k] = { n: String(p.n ?? '').slice(0, 60), r: {}, s: {}, ts: num(p.ts, 9e15) }; if (p.del) q.del = true;
    for (const u of CURSO) { if (Array.isArray(p.r?.[u.id])) q.r[u.id] = u.missao.q.map((_, i) => String(p.r[u.id][i] ?? '').slice(0, 1500)); if (p.s?.[u.id]) q.s[u.id] = num(p.s[u.id], 5); } }
  r.atual = String(o.atual ?? ''); r.som = o.som !== false; r.ts = num(o.ts, 9e15); return r;
}
function restaura(t) { try { t = t.replace(/\s/g, ''); if (!t.startsWith(PRE)) return false; const o = limpa(JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(t.slice(PRE.length)), c => c.charCodeAt(0))))); if (!o) return false; E = junta(E, o); salva(); return true; } catch { return false; } }
async function conecta() {
  try {
    if (!window.claude?.use) return;
    const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]); if (!db || !user) return;
    const id = await user.id(); if (!id) return;
    const d = db.doc('data/users/' + id + '/progresso'); let pronto = false;
    d.onSnapshot(s => {
      if (s.metadata?.fromCache) return;
      const r = s.exists ? JSON.parse(JSON.stringify(s.data())) : null;
      if (r && r.ts !== E.ts) { E = junta(E, r); local(); if (!A && !/INPUT|TEXTAREA/.test(document.activeElement?.tagName)) desenha(); }
      if (!pronto) { pronto = true; doc = d; if (E.ts && (!r || JSON.stringify(r) !== JSON.stringify(E))) { sujo = true; envia(); } }
    }, () => {});
  } catch {}
}

/* ---------- consultas ---------- */
const xpT = () => Object.values(E.dias).reduce((a, b) => a + b, 0);
const sequencia = () => { let n = 0, i = E.dias[dia()] ? 0 : 1; while (E.dias[dia(i)]) { n++; i++; } return n; };
const LIC = CURSO.flatMap(u => [...u.licoes.map(l => ({ ...l, u })), { id: u.id + 'm', nome: u.missao.nome, u, missao: 1 }]);
const lic = id => LIC.find(l => l.id === id);
const TODOS = LIC.flatMap(l => (l.p || []).map((p, i) => ({ ...p, id: l.id + '.' + i, l })));
const passo = id => TODOS.find(p => p.id === id);
const prox = () => LIC.find(l => !E.feitas[l.id]);
const projs = () => Object.entries(E.proj).filter(([, p]) => !p.del).map(([id, p]) => ({ id, ...p }));
const proj = () => { const l = projs(); return l.find(p => p.id === E.atual) || l[0]; };
const grava = (id, f) => { const p = E.proj[id]; f(p); p.ts = Date.now(); salva(); };
const criaProj = n => { const id = 'p' + Date.now().toString(36); E.proj[id] = { n, r: {}, s: {}, ts: Date.now() }; E.atual = id; salva(); return id; };

/* ---------- som, confete, avisos ---------- */
let ac; const nota = (fs, t = .1, w = 'triangle') => { if (!E.som) return; try { ac ??= new AudioContext(); ac.resume(); fs.forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(), s = ac.currentTime + i * t; o.type = w; o.frequency.value = f; g.gain.setValueAtTime(.13, s); g.gain.exponentialRampToValueAtTime(.001, s + t * 1.8); o.connect(g).connect(ac.destination); o.start(s); o.stop(s + t * 2); }); } catch {} };
function confete(n = 70) { if (calmo) return; for (let i = 0; i < n; i++) { const e = document.createElement('i'); e.className = 'cf'; e.style.left = Math.random() * 100 + 'vw'; e.style.background = ['#ffd02e', '#ff4d8d', '#1f5eff', '#17c177', '#ff6542', '#fff'][i % 6]; document.body.append(e);
  e.animate([{ transform: 'none' }, { transform: `translate(${Math.random() * 200 - 100}px,${innerHeight + 60}px) rotate(${Math.random() * 1000}deg)` }], { duration: 1500 + Math.random() * 1600, delay: Math.random() * 400, easing: 'cubic-bezier(.3,.2,.7,1)' }).onfinish = () => e.remove(); } }
let av; const avisa = t => { const a = $('#aviso'); a.textContent = t; a.hidden = false; clearTimeout(av); av = setTimeout(() => a.hidden = true, 3000); };
function pergunta(t, b, ops) { const d = $('#dlg'); d.innerHTML = `<h2>${esc(t)}</h2><p>${esc(b)}</p><div class="lin">${ops.map((o, i) => `<button class="b pq ${i ? 'cl' : ''}">${esc(o[0])}</button>`).join('')}</div>`; $$('button', d).forEach((x, i) => x.onclick = () => { d.close(); ops[i][1]?.(); }); d.showModal(); }

function copiar(t, ok) {
  const manual = () => { pergunta('Copie o texto', 'O navegador não deixou copiar sozinho.', [['Fechar']]); const a = document.createElement('textarea'); a.id = 'txcopia'; a.readOnly = true; a.value = t; $('#dlg p').after(a); a.select(); };
  try { navigator.clipboard.writeText(t).then(() => avisa(ok), manual); } catch { manual(); }
}

/* ---------- telas ---------- */
let V = ['treino', 'plano'].includes(location.hash.slice(1)) ? location.hash.slice(1) : 'trilha';
let A = null; // lição em andamento (JSON simples)
const vars = u => `--c:${u.cor};--t2:${u.tom};--fg:${u.fg}`;
function placar() {
  const s = sequencia(); $('#seq').innerHTML = I.fogo + s; $('#seq').setAttribute('aria-label', s + ' dias seguidos'); $('#xp').innerHTML = I.raio + xpT(); $('#xp').setAttribute('aria-label', xpT() + ' XP');
  $('#som').innerHTML = E.som ? I.som : I.mudo; $('#som').setAttribute('aria-label', E.som ? 'Desligar som' : 'Ligar som');
  $$('[data-ir]').forEach(b => b.dataset.ir === V ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'));
}
function desenha() { placar(); $('#tela').innerHTML = { trilha, treino, plano }[V](); }
function trilha() {
  const p = prox(), hoje = E.dias[dia()] || 0, X = [160, 232, 160, 88, 160], n = Object.keys(E.feitas).filter(lic).length;
  return `<section id="heroi"><div class="cx"><div><h1>Aprenda a criar ideias que pegam</h1><p>Lições de dois a três minutos com as ideias do livro “Contágio”, aplicadas à impressão 3D. No fim de cada unidade, você escreve algo para usar no seu próximo post.</p>
  ${p ? `<button class="b" data-aula="${p.id}">${n ? 'Continuar' : 'Começar'}: ${p.nome}</button>` : '<button class="b" data-ir="plano">Curso completo. Ver meu plano</button>'}
  <button class="b cl" id="instala" ${instala ? '' : 'hidden'}>Instalar no celular</button>
  <div class="meta">${hoje >= META ? 'Meta de hoje cumprida' : 'Meta de hoje'}: ${hoje} de ${META} XP<div class="bar"><i style="width:${Math.min(100, hoje / META * 100)}%"></i></div></div></div>${CENA}</div></section>` +
  CURSO.map((u, k) => `<section class="un" id="${u.id}" style="${vars(u)}"><svg class="onda" viewBox="0 0 1200 34" preserveAspectRatio="none" aria-hidden="true"><path d="M0 34V${k % 2 ? 6 : 24}C300 ${k % 2 ? 46 : -14} 800 ${k % 2 ? -14 : 46} 1200 ${k % 2 ? 24 : 6}V34z"/></svg>
  <div class="cx"><div class="txt">${arte(u.arte)}<h2>${u.nome}</h2><p>${u.ideia}</p></div>
  <div class="trilha" style="height:${(u.licoes.length + 1) * 140}px"><svg viewBox="0 0 320 ${(u.licoes.length + 1) * 140}" aria-hidden="true"><path d="M160 45C250 90 250 140 232 185S170 280 160 325 70 420 88 465${u.licoes.length > 3 ? 'S150 560 160 605' : ''}" fill="none" stroke="${u.fg}" stroke-opacity=".45" stroke-width="8" stroke-linecap="round" stroke-dasharray="1 18"/></svg>
  ${LIC.filter(l => l.u === u).map((l, i) => { const f = E.feitas[l.id], at = p?.id === l.id; return `<div class="pt" style="left:${X[i]}px;top:${i * 140}px"><button class="no ${f ? 'ok' : at ? 'at' : 'tr'}" data-aula="${l.id}" aria-label="${esc(l.nome)}${f ? ', concluída' : at ? ', próxima' : ', bloqueada'}">${l.missao ? I.lapis : f ? I.ok : at ? I.estrela : I.cad}</button>${f && !l.missao ? estrelas(f, u.id === 'u7' ? '#fff5' : '#0003') : ''}<span>${l.missao ? 'Missão: ' : ''}${l.nome}</span></div>`; }).join('')}</div></div></section>`).join('');
}
function treino() {
  const m = Object.keys(E.miss).filter(i => E.miss[i] > 0 && passo(i)), ok = m.length || TODOS.some(p => p.k !== 'c' && E.feitas[p.l.id]);
  const c = [['Liquidificador', 'Teste a peça na frente da câmera.'], ['Bar secreto', 'Dê algo que a pessoa tenha orgulho de contar.'], ['Kit Kat e café', 'Ligue seu post a uma cena da bancada.'], ['Rádio do avô', 'Comece pela pessoa. A configuração vem depois.'], ['Fones brancos', 'Mostre a peça na mão de quem usa.'], ['Regra dos 100', 'Menos de R$ 100, desconto em %. Mais, em reais.'], ['Homem de tutu', 'Se a história funciona sem você, mude o roteiro.']];
  return `<section class="pag" id="pag-treino"><div class="cx"><div class="tre"><div><h1>Treino rápido</h1><p>${m.length ? `Você tem ${m.length} ${m.length > 1 ? 'exercícios' : 'exercício'} para rever. Eles aparecem primeiro.` : ok ? 'Oito exercícios do que você já estudou.' : 'Termine a primeira lição para liberar o treino.'}</p><div class="lin"><button class="b" id="treinar" ${ok ? '' : 'disabled'}>Treinar agora</button></div></div>${zuzu(m.length ? 'uau' : 'festa', '#ffd02e', '#e0a800')}</div>
  <h2>Casos para lembrar</h2><div class="casos">${c.map(x => `<div><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join('')}</div></div></section>`;
}
function plano() {
  const l = projs(), p = proj(), S = CURSO.slice(1, 7), notas = p ? S.filter(u => p.s[u.id]) : [];
  const fraco = notas.length === 6 && S.reduce((a, u) => p.s[u.id] < p.s[a.id] ? u : a);
  return `<section class="pag" id="pag-plano"><div class="cx"><h1>Meu plano</h1><p>As respostas das missões ficam aqui, separadas por projeto.</p>
  <div class="lin">${l.map(x => `<button class="chip" data-proj="${x.id}" aria-pressed="${x.id === p.id}">${esc(x.n)}</button>`).join('')}<form id="fproj"><input type="text" id="nproj" maxlength="60" aria-label="Nome do novo projeto" placeholder="${l.length ? 'Outro projeto' : 'Nome do seu projeto'}"><button class="b pq">Criar</button></form></div>
  ${p ? `<p class="dica">${fraco ? `Princípio com menor nota: ${fraco.nome}. Comece por ele.` : `Dê uma nota de 1 a 5 a cada um dos seis princípios. Faltam ${6 - notas.length}.`}</p>` + CURSO.map(u => `<article class="pr" style="${vars(u)}"><h2>${u.nome}</h2><button class="b cl pq" data-aula="${u.id}m">${p.r[u.id]?.some(Boolean) ? 'Editar' : 'Fazer missão'}</button>
  ${S.includes(u) ? `<div class="nota" role="group" aria-label="Nota de ${u.nome}"><span>Hoje, está em</span>${[1, 2, 3, 4, 5].map(n => `<button data-nota="${u.id}-${n}" class="${n <= p.s[u.id] ? 'on' : ''}" aria-pressed="${n === p.s[u.id]}">${n}</button>`).join('')}</div>` : ''}
  ${p.r[u.id]?.some(Boolean) ? `<dl>${u.missao.q.map((q, i) => p.r[u.id][i] ? `<div><dt>${q[0]}</dt><dd>${esc(p.r[u.id][i])}</dd></div>` : '').join('')}</dl>` : ''}</article>`).join('') +
  `<div class="lin"><button class="b" id="copia">Copiar plano</button><button class="b cl" id="apaga">Excluir projeto</button></div>` : `<div class="tre">${zuzu('feliz')}<p>Crie um projeto para começar. Vale um produto, um canal, um serviço ou uma campanha.</p></div>`}
  <div class="guarda"><h2>Seu progresso</h2><p>Salvo sozinho neste aparelho a cada resposta. Para levar a outro aparelho, copie o código lá de onde você estudou e cole no outro. O app junta os dois sem perder nada.</p><div class="lin"><button class="b pq" id="leva">Copiar código</button><button class="b cl pq" id="traz">Colar código</button><button class="b cl pq" id="zera">Zerar progresso</button></div></div></div></section>`;
}

/* ---------- lição ---------- */
const aula = $('#aula'); let ex = null, volta;
function abre(id) {
  const l = lic(id); volta = id;
  if (l.missao) A = { id, m: 1 };
  else { const q = l.sorteio ? mix(TODOS.filter(p => p.k !== 'c')).slice(0, l.sorteio).map(p => p.id) : l.p.map((_, i) => id + '.' + i); A = { id, q, i: 0, tot: q.length, feito: 0, er: [], combo: 0, mx: 0 }; }
  mostra();
}
function abreTreino() {
  const m = mix(Object.keys(E.miss).filter(i => E.miss[i] > 0 && passo(i))), r = mix(TODOS.filter(p => p.k !== 'c' && E.feitas[p.l.id] && !m.includes(p.id)).map(p => p.id)), q = [...m, ...r].slice(0, 8);
  A = { id: 'treino', q, i: 0, tot: q.length, feito: 0, er: [], combo: 0, mx: 0 }; mostra();
}
function fecha() { setTimeout(() => nova && ofereceNova(), 300); A = null; ex = null; aula.hidden = true; document.body.style.overflow = ''; $('#tela').inert = $('#topo').inert = false; desenha(); $(`#tela [data-aula="${volta}"].no`)?.focus({ preventScroll: true }); }
function mostra() {
  aula.hidden = false; document.body.style.overflow = 'hidden'; $('#tela').inert = $('#topo').inert = true;
  const u = A.id === 'treino' ? CURSO[3] : lic(A.id).u; aula.style.cssText = vars(u);
  aula.innerHTML = `<div class="topo"><button class="x" id="sai" aria-label="Sair">${I.x}</button><div class="bar"><i style="width:0"></i></div><span id="combo"></span></div><div id="meio"></div><div id="pe"></div>`;
  $('#sai').onclick = () => A.m || A.fim || !A.i ? fecha() : pergunta('Sair da lição?', 'O progresso desta lição será perdido.', [['Continuar lição'], ['Sair', fecha]]);
  A.m ? missao(u) : A.fim ? fim() : rodada();
}
const pe = (cls, msg, bt, fn, off) => { const p = $('#pe'); p.className = cls; p.innerHTML = `<div><div class="msg" role="status">${msg}</div><button class="b" id="vai" ${off ? 'disabled' : ''}>${bt}</button></div>`; $('#vai').onclick = fn; };
const libera = v => { $('#vai').disabled = !v; };
const HUM = ['feliz', 'uau'];
// último cartão antes do exercício, para reler sem sair da pergunta
const dica = p => { const i = +p.id.split('.')[1]; return p.l.p.slice(0, i).reverse().find(x => x.k === 'c'); };
function rodada() {
  $('.topo .bar i', aula).style.width = A.feito / A.tot * 100 + '%'; $('#combo').textContent = A.combo > 1 ? A.combo + ' seguidas' : '';
  if (A.i >= A.q.length) return conclui();
  const p = passo(A.q[A.i]), m = $('#meio'); m.scrollTop = 0;
  if (p.k === 'c') {
    m.innerHTML = `<div id="ex"><div class="fala">${zuzu(HUM[A.i % 2])}</div><div class="cartao"><h2 tabindex="-1">${p.t}</h2><p>${p.b}</p>${p.n ? `<p style="margin-top:14px"><b>Na prática:</b> ${p.n}</p>` : ''}</div></div>`;
    ex = null; pe('', '', 'Entendi', () => { A.feito++; A.i++; nota([520]); rodada(); });
  } else {
    m.innerHTML = `<div id="ex"><div class="fala">${zuzu(A.er.includes(p.id) ? 'triste' : HUM[A.i % 2])}<h2 tabindex="-1">${p.k === 'g' ? 'Complete a frase' : p.q}</h2></div><div id="corpo"></div>${dica(p) ? '<div class="lin" style="margin-top:18px"><button class="b cl pq" id="rever">Rever a explicação</button></div>' : ''}</div>`;
    const dc = dica(p); if (dc) $('#rever').onclick = () => pergunta(dc.t, dc.b + (dc.n ? ' Na prática: ' + dc.n : ''), [['Voltar à pergunta']]);
    pe('', A.er.includes(p.id) ? 'Mais uma tentativa' : '', 'Verificar', () => { const r = ex.ver(); julga(p, r[0], r[1]); }, true);
    ex = TIPOS[p.k](p, $('#corpo')) || {};
  }
  $('#ex h2').focus({ preventScroll: true });
}
function julga(p, ok, certa) {
  ex = { feito: 1 }; $$('#corpo button').forEach(b => b.disabled = true);
  const primeira = !A.er.includes(p.id);
  if (ok) { A.feito++; A.combo++; A.mx = Math.max(A.mx, A.combo); nota([523, 659, 784].slice(0, 1 + Math.min(2, A.combo))); if (A.combo === 5) confete(30); if (E.miss[p.id] && primeira) E.miss[p.id]--; }
  else { A.combo = 0; if (primeira) A.er.push(p.id); A.q.push(p.id); E.miss[p.id] = Math.min(3, (E.miss[p.id] || 0) + 1); nota([220, 165], .14, 'sawtooth'); }
  salva(); $('.topo .bar i', aula).style.width = A.feito / A.tot * 100 + '%'; $('#combo').textContent = A.combo > 1 ? A.combo + ' seguidas' : '';
  const z = $('.fala svg'); if (z) z.outerHTML = zuzu(ok ? 'festa' : 'triste');
  pe(ok ? 'certo' : 'errado', `<b>${ok ? ['Pegou!', 'Isso aí!', 'Na mosca!'][A.feito % 3] : 'Quase'}</b>${!ok && certa ? `Resposta: ${certa}. ` : ''}${p.w || (ok ? '' : 'Este exercício volta no fim da lição.')}`, 'Continuar', () => { A.i++; rodada(); });
  $('#vai').focus({ preventScroll: true });
}
const TIPOS = {
  q(p, c) { const o = mix(p.o.map((t, i) => [t, i])); let s = -1; c.innerHTML = `<div class="ops">${o.map(x => `<button class="op" aria-pressed="false">${x[0]}</button>`).join('')}</div>`; const B = $$('button', c);
    B.forEach((b, i) => b.onclick = () => { s = i; B.forEach((x, j) => { x.classList.toggle('sel', i === j); x.setAttribute('aria-pressed', i === j); }); libera(1); });
    return { ver() { const ok = !o[s][1]; B[s].className = 'op ' + (ok ? 'certo' : 'errado'); if (!ok) B[o.findIndex(x => !x[1])].classList.add('certo'); return [ok, p.o[0]]; } }; },
  t(p, c) { let s; c.innerHTML = '<div class="ops dois"><button class="op">Verdadeiro</button><button class="op">Falso</button></div>'; const B = $$('button', c);
    B.forEach((b, i) => b.onclick = () => { s = i; B.forEach((x, j) => x.classList.toggle('sel', i === j)); libera(1); });
    return { ver() { const ok = !s === p.a; B[s].className = 'op ' + (ok ? 'certo' : 'errado'); return [ok, p.a ? 'verdadeiro' : 'falso']; } }; },
  g(p, c) { const w = mix([...p.a, ...p.x]), s = p.a.map(() => -1); let k = 0;
    c.innerHTML = `<p class="frase">${p.q.replace(/___/g, () => `<button data-l="${k++}" aria-label="Lacuna vazia"></button>`)}</p><div class="banco" style="margin-top:22px">${w.map((x, i) => `<button class="op" data-w="${i}">${x}</button>`).join('')}</div>`;
    const pinta = () => { $$('[data-l]', c).forEach((b, i) => { b.textContent = s[i] < 0 ? '' : w[s[i]]; b.setAttribute('aria-label', s[i] < 0 ? 'Lacuna vazia' : w[s[i]] + ', tocar para tirar'); }); $$('[data-w]', c).forEach((b, i) => { b.disabled = s.includes(i); b.classList.toggle('foi', b.disabled); }); libera(!s.includes(-1)); };
    $$('[data-w]', c).forEach((b, i) => b.onclick = () => { const v = s.indexOf(-1); if (v >= 0) s[v] = i; pinta(); }); $$('[data-l]', c).forEach((b, i) => b.onclick = () => { s[i] = -1; pinta(); });
    return { ver() { let ok = true; $$('[data-l]', c).forEach((b, i) => { const v = w[s[i]] === p.a[i]; if (!v) ok = false; b.style.cssText = v ? 'background:#17c177' : 'background:#d1213d;color:#fff'; });
      if (!ok && p.a.length > 1 && /mais ___ e mais ___/.test(p.q) && s.every(i => p.a.includes(w[i]))) { ok = true; $$('[data-l]', c).forEach(b => b.style.cssText = 'background:#17c177'); }
      return [ok, p.a.join(', ')]; } }; },
  o(p, c) { let r, n = 0; do r = mix(p.a); while (r.every((x, i) => x === p.a[i]) && ++n < 9); const s = [];
    c.innerHTML = '<ol class="lista"></ol><div class="ops" style="margin-top:14px"></div>';
    const pinta = () => { $('.lista', c).innerHTML = s.map((x, i) => `<li><button class="op sel" data-t="${i}" aria-label="${i + 1}: ${x}, tocar para tirar">${i + 1}. ${x}</button></li>`).join(''); $('.ops', c).innerHTML = r.filter(x => !s.includes(x)).map(x => `<button class="op">${x}</button>`).join('');
      $$('.ops button', c).forEach(b => b.onclick = () => { s.push(b.textContent); nota([400 + s.length * 70]); pinta(); }); $$('[data-t]', c).forEach(b => b.onclick = () => { s.splice(+b.dataset.t, 1); pinta(); }); libera(s.length === p.a.length); };
    pinta(); return { ver() { const ok = s.every((x, i) => x === p.a[i]); $$('[data-t]', c).forEach((b, i) => b.className = 'op ' + (s[i] === p.a[i] ? 'certo' : 'errado')); return [ok, p.a.join(' → ')]; } }; },
  m(p, c) { const e = mix(p.p.map((x, i) => i)), d = mix(e); let s = null, n = 0, er = 0; $('#vai').hidden = true;
    const linha = (i, l) => `<button class="op" data-i="${i}" data-l="${l}">${p.p[i][l]}</button>`; c.innerHTML = `<div class="ops dois pares">${e.map((x, i) => linha(x, 0) + linha(d[i], 1)).join('')}</div>`;
    $$('button', c).forEach(b => b.onclick = () => { if (!s || s.dataset.l === b.dataset.l) { s?.classList.remove('sel'); s = s === b ? null : b; s?.classList.add('sel'); return; }
      const a = s; s = null; a.classList.remove('sel');
      if (a.dataset.i === b.dataset.i) { [a, b].forEach(x => { x.classList.add('certo'); x.disabled = true; }); nota([600 + n * 80]); if (++n === p.p.length) julga(p, er < 2, ''); }
      else { er++; nota([200], .12, 'sawtooth'); [a, b].forEach(x => { x.classList.add('errado'); setTimeout(() => x.classList.remove('errado'), 450); }); } }); },
  s(p, c) { const l = mix(p.i); let i = 0, er = 0; $('#vai').hidden = true;
    const mostraItem = () => { c.innerHTML = `<div class="item" aria-live="polite">${l[i][0]}</div><div class="ops dois" style="margin-top:20px">${p.c.map(x => `<button class="op">${x}</button>`).join('')}</div>`;
      $$('button', c).forEach((b, j) => b.onclick = () => { const ok = l[i][1] === j; if (!ok) er++; $('.item', c).classList.add(ok ? 'certo' : 'errado'); nota([ok ? 600 + i * 70 : 200], .1, ok ? 'triangle' : 'sawtooth'); $$('button', c).forEach((x, k) => { x.disabled = true; if (l[i][1] === k) x.classList.add('certo'); });
        const eu = A; setTimeout(() => { if (A !== eu || !c.isConnected) return; if (++i < l.length) mostraItem(); else julga(p, !er, ''); }, ok ? 550 : 1300); }); }; mostraItem(); }
};
function conclui() {
  const e = A.er.length, est = e ? e < 3 ? 2 : 1 : 3, n = A.q.filter((x, i, a) => a.indexOf(x) === i && passo(x).k !== 'c').length, g = 10 + (n - e) * 2 + (e ? 0 : 5);
  E.dias[dia()] = (E.dias[dia()] || 0) + g; if (A.id !== 'treino') E.feitas[A.id] = Math.max(E.feitas[A.id] || 0, est); salva();
  A.fim = { est, g, pc: Math.round((n - e) / n * 100) }; fim(); confete(); nota([523, 659, 784, 1047], .12);
}
function fim() {
  const f = A.fim, l = lic(A.id), i = LIC.findIndex(x => x.id === A.id), pr = i >= 0 && LIC[i + 1]; $('.topo .bar i', aula).style.width = '100%'; $('#combo').textContent = '';
  $('#meio').innerHTML = `<div id="ex" class="fim">${zuzu('festa')}<h2 tabindex="-1">${l ? 'Lição concluída' : 'Treino concluído'}</h2>${estrelas(f.est, '#0004')}<div class="nums"><div><b>+${f.g}</b>XP</div><div><b>${f.pc}%</b>de primeira</div><div><b>${sequencia()}</b>${sequencia() > 1 ? 'dias seguidos' : 'dia seguido'}</div></div></div>`;
  pe('', pr?.missao ? 'A seguir: aplique no seu projeto' : '', pr ? pr.missao ? 'Fazer missão' : 'Próxima lição' : 'Concluir', () => pr ? abre(pr.id) : fecha());
}
function missao(u) {
  const p = proj(); $('.topo .bar', aula).style.visibility = 'hidden';
  if (!p) {
    $('#meio').innerHTML = `<div id="ex"><div class="fala">${zuzu('uau')}<h2 tabindex="-1">Em qual projeto você quer aplicar?</h2></div><div class="campo"><label for="np">Nome do projeto</label><input type="text" id="np" maxlength="60"><small>Vale um produto, um canal, um serviço ou uma campanha. Dá para criar outros depois.</small></div></div>`;
    const ir = () => { const n = $('#np').value.trim(); if (n) { criaProj(n); missao(u); } }; pe('', '', 'Criar projeto', ir, true); $('#np').oninput = e => libera(e.target.value.trim()); $('#np').onkeydown = e => e.key === 'Enter' && ir(); $('#np').focus(); return;
  }
  const r = p.r[u.id] || [];
  $('#meio').innerHTML = `<div id="ex" style="justify-content:flex-start"><div class="fala">${zuzu('feliz')}<div><h2 tabindex="-1">${u.missao.nome}</h2><p>Projeto: ${esc(p.n)}</p></div></div>${u.missao.q.map((q, i) => `<div class="campo"><label for="${u.id}-r${i}">${q[0]}</label><small id="${u.id}-d${i}">${q[1]}</small><textarea id="${u.id}-r${i}" maxlength="1500" aria-describedby="${u.id}-d${i}"></textarea>${q[2] ? `<div class="lin"><button class="b cl pq" data-mod="${i}">Usar modelo</button></div>` : ''}</div>`).join('')}</div>`;
  const T = $$('textarea', aula), cheio = () => T.every(t => t.value.trim().length > 2 && !t.value.includes('___')), ja = E.feitas[u.id + 'm'];
  T.forEach((t, i) => { t.value = r[i] || ''; t.oninput = () => { grava(p.id, x => x.r[u.id] = T.map(y => y.value)); libera(cheio()); }; });
  // o modelo só entra em campo vazio, para nunca apagar uma resposta; ___ marca o que falta preencher
  $$('[data-mod]', aula).forEach(b => { const i = +b.dataset.mod, t = T[i], ve = () => b.parentNode.hidden = !!t.value.trim(); ve(); t.addEventListener('input', ve);
    b.onclick = () => { t.value = u.missao.q[i][2]; t.dispatchEvent(new Event('input')); t.focus(); const k = t.value.indexOf('___'); t.setSelectionRange(k, k + 3); }; });
  pe('', ja ? 'Salvo enquanto você escreve' : 'Vale 30 XP. Se usar o modelo, troque cada ___ pelo seu texto', ja ? 'Pronto' : 'Concluir missão', () => {
    if (!ja) { E.feitas[u.id + 'm'] = 3; E.dias[dia()] = (E.dias[dia()] || 0) + 30; salva(); confete(); nota([523, 659, 784, 1047], .12); avisa('Missão cumprida: +30 XP'); } fecha(); }, !cheio());
  $('#ex h2').focus({ preventScroll: true });
}

/* ---------- instalação e atualização ---------- */
// O sw.js guarda o app para abrir sem internet. Quando lanca.py muda a versão, o navegador baixa a nova e o app oferece.
let reg = null, nova = null, visto = 0, trocando = false, instala = null;
async function preparaApp() {
  if (!('serviceWorker' in navigator) || window.top !== window || !/^https?:$/.test(location.protocol)) return;
  try {
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (trocando) location.reload(); });
    reg = await navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }); visto = Date.now();
    const espera = w => { const ve = () => { if (w.state === 'installed' && navigator.serviceWorker.controller) { nova = w; ofereceNova(); } }; ve(); w.addEventListener('statechange', ve); };
    for (const w of [reg.waiting, reg.installing]) if (w) espera(w);
    reg.addEventListener('updatefound', () => reg.installing && espera(reg.installing));
    navigator.storage?.persist?.().catch(() => {});
  } catch {}
}
async function ofereceNova() {
  let t = 'Melhorias no curso.'; try { t = (await fetch('versao.json', { cache: 'no-store' }).then(r => r.json())).novidades || t; } catch {}
  if (!nova || A || $('#dlg').open || /INPUT|TEXTAREA/.test(document.activeElement?.tagName)) return; // nunca interrompe uma lição
  const w = nova; nova = null;
  pergunta('Nova versão disponível', t + ' Seu progresso continua salvo.', [['Atualizar agora', () => { trocando = true; local(); w.postMessage('troca'); avisa('Atualizando…'); }], ['Depois']]);
}
document.addEventListener('visibilitychange', () => { if (document.hidden) return; if (reg?.waiting) nova = reg.waiting; if (nova) ofereceNova(); if (reg && Date.now() - visto > 6e5) { visto = Date.now(); reg.update().catch(() => {}); } });
addEventListener('beforeinstallprompt', e => { e.preventDefault(); instala = e; const b = $('#instala'); if (b) b.hidden = false; });
addEventListener('appinstalled', () => { instala = null; const b = $('#instala'); if (b) b.hidden = true; avisa('App instalado'); });

/* ---------- eventos ---------- */
function vai(v) { V = v; history.replaceState(null, '', '#' + v); desenha(); scrollTo(0, 0); }
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || aula.contains(b)) return; const d = b.dataset;
  if (d.ir) vai(d.ir);
  else if (d.aula) { const p = prox(); b.classList.contains('tr') && p ? pergunta('Lição bloqueada', `A próxima da trilha é “${p.nome}”. Se já conhece o assunto, pode pular.`, [['Ir para a próxima', () => abre(p.id)], ['Pular para cá', () => abre(d.aula)]]) : abre(d.aula); }
  else if (b.id === 'instala') { instala?.prompt(); }
  else if (b.id === 'treinar') abreTreino();
  else if (b.id === 'som') { E.som = !E.som; salva(); placar(); nota([660]); }
  else if (d.proj) { E.atual = d.proj; salva(); desenha(); }
  else if (d.nota) { const [u, n] = d.nota.split('-'); grava(proj().id, p => p.s[u] = +n); desenha(); $(`[data-nota="${d.nota}"]`).focus({ preventScroll: true }); }
  else if (b.id === 'copia') { const p = proj(), t = 'Plano: ' + p.n + '\n' + CURSO.map(u => { const r = p.r[u.id] || []; return r.some(Boolean) || p.s[u.id] ? `\n${u.nome}${p.s[u.id] ? ` (nota ${p.s[u.id]} de 5)` : ''}\n` + u.missao.q.map((q, i) => r[i] ? `- ${q[0]}\n  ${r[i]}\n` : '').join('') : ''; }).join(''); copiar(t, 'Plano copiado'); }
  else if (b.id === 'leva') copiar(codigo(), 'Código copiado');
  else if (b.id === 'traz') { let v = ''; pergunta('Colar código', 'Cole aqui o código que começa com PEGA1.', [['Trazer progresso', () => { const ok = restaura(v); desenha(); avisa(ok ? 'Progresso atualizado' : 'Esse código não é válido'); }], ['Cancelar']]); const a = document.createElement('textarea'); a.id = 'txcodigo'; a.setAttribute('aria-label', 'Código de progresso'); a.oninput = () => v = a.value; $('#dlg p').after(a); a.focus(); }
  else if (b.id === 'zera') {
    const z = tudo => () => { const n = novo(); n.som = E.som; if (!tudo) { n.proj = E.proj; n.atual = E.atual; } n.ts = Date.now(); E = n; salva(); vai('trilha'); avisa('Progresso zerado'); };
    pergunta('Zerar progresso?', 'As lições, os pontos e os dias seguidos voltam a zero neste aparelho. Não dá para desfazer.', [['Cancelar'], ['Zerar e manter meus projetos', z(false)], ['Zerar tudo, com os projetos', z(true)]]);
  }
  else if (b.id === 'apaga') { const p = proj(); pergunta('Excluir projeto?', `As respostas de “${p.n}” serão apagadas.`, [['Manter'], ['Excluir', () => { E.proj[p.id] = { del: true, n: '', r: {}, s: {}, ts: Date.now() }; salva(); desenha(); }]]); }
});
document.addEventListener('submit', e => { e.preventDefault(); const n = $('#nproj').value.trim(); if (n) { criaProj(n); desenha(); } });
document.addEventListener('keydown', e => {
  if (!A || $('#dlg').open || /INPUT|TEXTAREA/.test(e.target.tagName)) return;
  if (e.key === 'Escape') $('#sai').click();
  else if (e.key === 'Enter' && e.target.tagName !== 'BUTTON') { const v = $('#vai'); if (v && !v.hidden && !v.disabled) { e.preventDefault(); v.click(); } }
  else if (/^[1-9]$/.test(e.key)) $$('#corpo .ops button:not(:disabled)')[e.key - 1]?.click();
});
addEventListener('hashchange', () => { const h = location.hash.slice(1); if (['trilha', 'treino', 'plano'].includes(h) && h !== V) { V = h; desenha(); } });
addEventListener('pagehide', () => { local(); envia(); });

const inicia = d => { if (d?.V) V = d.V; desenha(); if (d?.A && (d.A.id === 'treino' || lic(d.A.id))) { A = d.A; volta = A.id; mostra(); } conecta(); preparaApp(); };
const hot = window.claude?.hot; hot?.snapshot?.(() => ({ V, A })); hot?.ready ? hot.ready(inicia) : inicia(hot?.data);
}
