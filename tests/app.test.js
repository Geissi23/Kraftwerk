// Automatische Tests für Kraftwerk (nur Testdaten, nie echte Daten).
// Nutzung: node tests/app.test.js [pfad/zur/index.html]
// Umgebungsvariable BROWSERS (z. B. "chromium,webkit"), Standard: chromium.
const fs = require('fs');
const path = require('path');
const { chromium, webkit, devices } = require('playwright');

const HTML = path.resolve(process.argv[2] || path.join(__dirname, '..', 'index.html'));
const BROWSERS = (process.env.BROWSERS || 'chromium').split(',').map(s => s.trim()).filter(Boolean);
const OUT = process.env.TEST_OUT || '';
const fails = [];
const ok = (cond, msg) => { if (!cond) { fails.push(msg); console.log('  ✗ ' + msg); } else console.log('  ✓ ' + msg); };

// 1) JavaScript-Syntax
function syntaxCheck() {
  console.log('Syntax');
  const src = fs.readFileSync(HTML, 'utf8');
  const scripts = [...src.matchAll(/<script(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/g)].map(m => m[1]);
  ok(scripts.length > 0, 'Inline-Skript gefunden');
  // Gleicher Funktionsname zweimal: die zweite überschreibt die erste still (7.12.2026: coachCard)
  const names = scripts.flatMap(s => [...s.matchAll(/^(?:(?:async )?function\*? (\w+)|(ACT\.\w+)=)/gm)].map(m => m[1] || m[2]));
  const dup = [...new Set(names.filter((n, i) => names.indexOf(n) !== i))];
  ok(names.length > 100 && !dup.length, 'Keine doppelten Funktionsnamen' + (dup.length ? ': ' + dup.join(', ') : ''));
  const tmp = path.join(require('os').tmpdir(), 'kraftwerk-syntax.js');
  scripts.forEach((s, i) => {
    fs.writeFileSync(tmp, s);
    try { require('child_process').execFileSync(process.execPath, ['--check', tmp], { stdio: 'pipe' }); ok(true, 'Skript ' + (i + 1) + ' ist gültiges JavaScript'); }
    catch (e) { ok(false, 'Skript ' + (i + 1) + ' Syntaxfehler: ' + String(e.stderr || e).slice(0, 400)); }
  });
}

// Testdaten (läuft im Browser): 9 Wochen, 3 Trainings pro Woche, plus Körperwerte.
const seed = () => {
  const day = 864e5, now = Date.now(), rs = S.routines.filter(r => r.rot); let k = 0; S.workouts = [];
  for (let w = 8; w >= 0; w--) for (const d of [0, 2, 4]) {
    const t = now - (w * 7 + (6 - d)) * day - 3 * day; if (t > now - day) continue; const r = rs[k++ % rs.length];
    const exs = r.ex.map((e, i) => { const base = [60, 52.5, 45, 37.5, 25, 17.5, 12][i % 7] + (8 - w) * 1.25;
      return { key: exKey(e.name), name: e.name, sets: e.sets, repMin: e.repMin, repMax: e.repMax, rest: e.rest, ss: e.ss || '',
        rows: Array.from({ length: e.sets }, (_, j) => ({ w: Math.round(base * 2) / 2, r: e.repMax - j, done: true })) }; });
    S.workouts.push({ id: 'test' + k, routineId: r.id, name: r.name, start: t, end: t + 50 * 60e3, kind: 'gym', exs, prs: 0 });
  }
  S.bodyweight = [{ d: ymd(new Date(now - 20 * day)), kg: 80.4 }, { d: ymd(new Date(now - 3 * day)), kg: 81.3 }];
  S.gear = {}; S.jarvisNotes = [{ t: now - day, text: 'Testnotiz' }]; persist();
  localStorage.setItem('kraftwerk.ghsync', JSON.stringify({ repo: 'test/test', token: 'test', last: now, err: '' }));
  const days = {}; for (let i = 0; i < 14; i++) days[ymd(new Date(now - i * day))] = { sl: 7.5 * 3600, hv: 50, hs: 'BALANCED', hb: [44, 66], rh: 52, bb: 70 };
  localStorage.setItem('kraftwerk.garmin', JSON.stringify({ t: now, repo: 'test/test', days, at: new Date(now).toISOString(), err: '' }));
};
const snapshot = () => { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); o[k] = localStorage.getItem(k); } return o; };

async function runDevice(browserType, bname, devName, scheme) {
  const label = `${bname} ${devName} ${scheme}`;
  console.log(label);
  const b = await browserType.launch();
  const ctx = await b.newContext({ ...devices[devName], colorScheme: scheme });
  const p = await ctx.newPage();
  p.setDefaultTimeout(5000);
  const errs = [];
  p.on('pageerror', e => errs.push('PAGEERR ' + e.message));
  p.on('console', m => { if (m.type() === 'error' && !/ERR_FAILED|Failed to fetch|ERR_ABORTED|Failed to load resource|Load failed|network connection/i.test(m.text())) errs.push(m.text()); });
  // Kein echtes Netz. GitHub-API wird simuliert, damit der Jarvis-Sync geprüft werden kann.
  const puts = [];
  await p.route(/^https?:\/\//, async r => {
    const u = r.request().url();
    if (u.startsWith('https://api.github.com/repos/test/test/contents/')) {
      if (r.request().method() === 'PUT') { puts.push(JSON.parse(r.request().postData() || '{}')); return r.fulfill({ status: 200, contentType: 'application/json', body: '{"content":{"sha":"b"}}' }); }
      return r.fulfill({ status: 404, contentType: 'application/json', body: '{}' });
    }
    return r.abort();
  });
  await p.goto('file://' + HTML); await p.waitForTimeout(300);
  await p.evaluate(seed); await p.reload(); await p.waitForTimeout(500);
  const before = await p.evaluate(snapshot);
  const oldWorkouts = JSON.parse(before['kraftwerk.v1']).workouts;
  ok(oldWorkouts.length > 10, label + ': Testdaten geladen');
  // Coach: Split folgt der Häufigkeit (1–2×/Woche → Ganzkörper, ab 3 → Rotation)
  const sp = await p.evaluate(() => { const W = S.workouts, R = S.routines.map(r => r.rot), o = {};
    try {
      const rotPick = () => { const rot = S.routines.filter(r => r.rot && r.ex.length); let b = null, bt = Infinity; rot.forEach(r => { const t = routineLast(r.id).t; if (t < bt) { bt = t; b = r; } }); return b; };
      const now = Date.now(), mk = (d, rid) => ({ ...W[0], id: 'sp' + d + rid, routineId: rid, start: now - d * 864e5, end: now - d * 864e5 + 3e6 });
      S.workouts = W.filter(w => w.start < now - 60 * 864e5).concat([20, 13, 6].map(d => mk(d, 'r_k1')));
      const w1 = nextWhy(); o.lo = !!w1 && nextRoutine().id === 'r_k3' && /1× pro Woche/.test(w1.txt);
      S.workouts = W.filter(w => w.start < now - 60 * 864e5).concat([26, 24, 22, 19, 17, 15, 12, 10, 8, 5, 3, 1].map(d => mk(d, 'r_k1')));
      o.three = !nextWhy(); o.hi = nextRoutine().id === rotPick().id && rotPick().id !== 'r_k1';
      S.workouts = []; o.none = !nextWhy();
      S.workouts = W.filter(w => w.start < now - 60 * 864e5).concat([20, 13, 6].map(d => mk(d, 'r_k1'))); S.routines.forEach(r => { if (r.id === 'r_k3') r.rot = false; });
      o.noGk = !nextWhy() || nextWhy().r.rot;
      S.routines.forEach((r, k) => r.rot = R[k]); render(); o.dom = !!document.querySelector('.hc-why');
    } finally { S.workouts = W; S.routines.forEach((r, k) => r.rot = R[k]); }
    render(); return o; });
  ok(sp.hi && sp.three, label + ': Coach: ab 3×/Woche Rotation (am längsten her)');
  ok(sp.lo && sp.dom, label + ': Coach: 1×/Woche → Ganzkörper mit Begründung');
  ok(sp.none && sp.noGk, label + ': Coach: ohne Trainings / ohne Ganzkörper in der Rotation keine Regel');
  // Fortschritt › Training: Coach-Empfehlung (eigene Zahlen), nicht die Tagesbotschaft der Übersicht
  const ce = await p.evaluate(() => { const t = TAB, d = document.createElement('div'), off = S.beta; let o;
    try { d.innerHTML = coachTipCard(); o = { tip: !!d.querySelector('.coach .ctip') };
      KEPT.coach = false; d.innerHTML = coachTipCard(); o.beta = !!d.querySelector('.coach .ctip'); KEPT.coach = true;
      TAB = 'stats'; render(); const el = document.querySelectorAll('section.coach .ctip'); o.dom = el.length > 0 && !document.querySelector('.coachc'); }
    finally { S.beta = off; KEPT.coach = true; TAB = t; render(); }
    return o; });
  ok(ce.tip && ce.beta && ce.dom, label + ': Fortschritt zeigt die Coach-Empfehlung ' + JSON.stringify(ce));
  // Vorgabe: nie unter dem letzten Mal, echte Gewichte, ohne Gewicht mehr Wdh; im Bereich kein Gewichtsvorschlag (Janis 7.12.)
  const vg = await p.evaluate(() => { const W = S.workouts, now = Date.now(), o = {}, nm = 'Vgtest (Maschine)', key = exKey(nm);
    const mk = (d, rows) => ({ id: 'vg' + d, routineId: 'r_k1', name: 'T', kind: 'gym', start: now - d * 864e5, end: now - d * 864e5 + 3e6, prs: 0, exs: [{ key, name: nm, sets: rows.length, repMin: 8, repMax: 10, rest: 90, ss: '', rows: rows.map(([w, r]) => ({ w, r, done: true })) }] });
    const b = (rows, cb, more) => { S.workouts = (more || []).concat([mk(3, rows)]); return buildEx({ name: nm, sets: rows.length, repMin: 8, repMax: 10, rest: 90, ss: '' }, cb).rows.map(r => r.w + 'x' + r.r).join(' '); };
    const sg = (w, r, next) => { const x = suggestNext({ key, name: nm, repMin: 8, repMax: 10, rows: [{ w, r, done: true }, { w: next || w, r: 8 }] }); return x ? x.w : 0; };
    try { o.nie = b([[70, 12], [70, 10], [70, 7]]); o.max = b([[70, 12], [70, 10], [70, 10]]); o.echt = b([[73, 10], [73, 10]], false, [mk(9, [[75.3, 5]])]);
      o.knapp = b([[73, 12], [75.3, 8], [75.3, 5]]); o.mix = b([[70, 12], [72.5, 10], [72.5, 10]]); o.topr = b([[73, 12], [75.3, 12], [75.3, 7]]);
      o.adj = [[40, 1], [40, -1], [37.5, 1], [45, -1], [10, 1]].map(([w, d]) => cAdj({ key: 'adjtest', name: 'Adjtest (Maschine)' }, w, .1, d)).join(' '); o.rampe = b([[50, 12], [80, 11], [100, 8]]); o.kg0 = b([[0, 20], [0, 20], [0, 16]]); o.cb = b([[70, 12], [70, 10], [70, 7]], true);
      S.workouts = [mk(9, [[75.3, 5]])]; o.sg = [sg(73, 8), sg(73, 10), sg(73, 11), sg(73, 7), sg(73, 12), sg(73, 12, 75.3), sg(73, 6), sg(70, 13), sg(73, 14)].join(' ');
      S.workouts = [mk(9, [[75.3, 5]]), mk(6, [[73, 12], [73, 12], [73, 11]]), mk(4, [[73, 12], [73, 12], [73, 12]])]; o.sg2 = [sg(73, 12), sg(73, 11)].join(' '); } finally { S.workouts = W; }
    return o; });
  ok(vg.nie === '70x12 70x10 70x8' && vg.max === '72.5x8 72.5x8 72.5x8' && vg.echt === '75.3x8 75.3x8' && vg.knapp === '75.3x9 75.3x9 75.3x6' && vg.rampe === '50x12 80x11 100x9' && vg.kg0 === '0x21 0x21 0x17' && vg.cb === '62.5x10 62.5x10', label + ': Vorgabe nie unter dem letzten Mal ' + JSON.stringify(vg));
  ok(vg.mix === '75x8 75x8 75x8' && vg.topr === '75.3x12 75.3x12 75.3x8', label + ': Vorgabe bei gemischten Gewichten (' + vg.mix + ' / ' + vg.topr + ')');
  ok(vg.adj === '42.5 37.5 40 42.5 12.5', label + ': Gewichtsänderung höchstens 10 % oder ein Schritt (' + vg.adj + ')');
  ok(vg.sg === '0 0 0 0 0 0 67.5 0 75.3', label + ': Gewichtsvorschlag nur ausserhalb des Bereichs, nach oben erst wenn auch der nächste Satz drüber läge (' + vg.sg + ')');
  ok(vg.sg2 === '75.3 0', label + ': ohne übliche Ermüdung reicht schon ein Satz 2 Wdh. über dem Bereich (' + vg.sg2 + ')');
  // Tagesform: bei tiefer Erholung 1 Satz weniger anbieten, rückgängig, Doppeltipp, nie unter 2 Sätze
  const tf = await p.evaluate(() => { const keep = [S.active, GA.c, S.beta], o = {}, row = w => ({ w, r: 10, done: false }), ban = () => document.querySelector('#wkbody .cbban button');
    const ex = (n, k) => ({ key: exKey(n), name: n, sets: k, repMin: 8, repMax: 10, rest: 90, ss: '', rows: Array.from({ length: k }, (_, j) => row(50 - j)) });
    const day = sl => ({ ...keep[1], days: { [ymd(new Date())]: { sl: sl * 3600, hv: 50, hs: 'BALANCED' } } }), cnt = () => S.active.exs.map(e => e.rows.length).join('');
    try { S.active = { id: 'tftest', routineId: 'r_k1', name: 'T', start: Date.now(), exs: [ex('Tfa', 3), ex('Tfb', 2), ex('Tfc', 4)] };
      GA.c = day(7); renderWorkout(); o.normal = !ban();
      GA.c = day(5); renderWorkout(); o.offer = !!ban() && ban().dataset.act === 'tfon' && cnt() === '324';
      ban().click(); o.less = cnt() === '223' && S.active.exs.map(e => e.sets).join('') === '223' && ban().dataset.act === 'tfoff'; ban().click(); o.dbl = cnt() === '223';
      S.active.exs[0].rows.forEach(r => r.done = true); S.active.exs[2].rows[0].done = true; TF_T = 0; ban().click();
      o.back = cnt() === '224' && S.active.exs[2].rows[3].w === 47 && !localStorage.getItem(TF_KEY); o.late = !ban();
      S.active.exs = [ex('Tfd', 2), ex('Tfd', 4), ex('Tfe', 3)]; TF_T = 0; renderWorkout(); ban().click(); o.dup1 = cnt() === '232'; S.active.exs[2].rows.forEach(r => r.w = 45);
      TF_T = 0; ban().click(); o.dup2 = cnt() === '243' && S.active.exs[2].rows[2].w === 45 && S.active.exs[1].rows[3].w === 47; ban().click(); o.dblBack = cnt() === '243';
      S.active.exs.forEach(e => e.rows.forEach(r => r.done = false)); KEPT.coach = false; renderWorkout(); o.off = !ban(); KEPT.coach = true;
    } finally { [S.active, GA.c, S.beta] = keep; KEPT.coach = true; tfSet(null); persist(); document.getElementById('wkbody').innerHTML = ''; }
    return o; });
  ok(Object.keys(tf).length === 10 && Object.values(tf).every(Boolean), label + ': Tagesform: 1 Satz weniger anbieten und zurück ' + JSON.stringify(tf));
  // Das Angebot muss beim Start sichtbar sein (wurde sonst weggescrollt)
  const tv = await p.evaluate(async () => { const c = GA.c, a = S.active; let v = false;
    try { GA.c = { ...c, days: { [ymd(new Date())]: { sl: 5 * 3600, hv: 50, hs: 'BALANCED' } } }; S.active = null; TF_T = 0; ACT.start({ dataset: { id: 'r_k1' } });
      await new Promise(f => setTimeout(f, 600)); const b = document.querySelector('#wkbody [data-act="tfon"]'), w = document.getElementById('wkbody').getBoundingClientRect();
      v = !!b && b.getBoundingClientRect().top >= w.top && b.getBoundingClientRect().bottom <= w.bottom;
    } finally { GA.c = c; S.active = a; tfSet(null); persist(); ACT.wkclose(); document.getElementById('wkbody').innerHTML = ''; }
    return v; });
  ok(tv, label + ': Tagesform: Angebot beim Start im Bild');
  // Plateau: nach einer Pause über 14 Tage zählen nur die Trainings seither
  const pl = await p.evaluate(() => { const W = S.workouts, now = Date.now(), o = {};
    const mk = (d, w) => ({ id: 'pl' + d, routineId: 'r_k1', name: 'T', kind: 'gym', start: now - d * 864e5, end: now - d * 864e5 + 3e6, prs: 0, exs: [{ key: 'pltest', name: 'Pltest', sets: 1, repMin: 8, repMax: 10, rows: [{ w, r: 8, done: true }] }] });
    try { S.workouts = [mk(20, 80), mk(15, 70), mk(10, 70), mk(5, 70)]; const a = plateauInfo({ key: 'pltest' }); o.real = !!a && a.streak === 3;
      S.workouts = [mk(40, 80), mk(15, 70), mk(10, 70), mk(5, 70)]; o.pause = plateauInfo({ key: 'pltest' }) === null;
      S.workouts = [mk(50, 80), mk(20, 72), mk(15, 70), mk(10, 70), mk(5, 70)]; const b = plateauInfo({ key: 'pltest' }); o.after = !!b && b.streak === 3 && b.top === 70;
      S.workouts = []; o.none = plateauInfo({ key: 'pltest' }) === null; } finally { S.workouts = W; render(); }
    return o; });
  ok(pl.real && pl.pause && pl.after && pl.none, label + ': Plateau zählt nach einer Pause neu ' + JSON.stringify(pl));
  // Körper-Rhythmus: Gewicht einmal pro Woche, Körpermasse am Monatsanfang (feste Uhrzeit: Mi 2.12.2026)
  const kr = await p.evaluate(() => { const RD = Date, T = new RD(2026, 11, 2, 9).getTime(), BW = S.bodyweight, MS = S.measures, HC = S.heightCm, o = {}; S.heightCm = 0;
    const keep = ['kraftwerk.bwskip', 'kraftwerk.msskip'].map(k => [k, localStorage.getItem(k)]);
    window.Date = class extends RD { constructor(...a) { super(...(a.length ? a : [T])); } static now() { return T; } };
    try {
      keep.forEach(([k]) => localStorage.removeItem(k)); BWQ = null;
      S.bodyweight = [{ d: '2026-11-27', kg: 80 }]; o.due = /bwqsave/.test(bwQuick());
      S.bodyweight = [{ d: '2026-11-27', kg: 80 }, { d: '2026-11-30', kg: 80.2 }]; o.done = bwQuick() === '';
      S.bodyweight = [{ d: '2026-11-27', kg: 80 }]; ACT.bwqskip(); o.skip = bwQuick() === '';
      localStorage.setItem('kraftwerk.bwskip', '2026-11-28'); o.oldSkip = /bwqsave/.test(bwQuick()); localStorage.setItem('kraftwerk.bwskip', '2026-11-30'); o.oldSkip2 = bwQuick() === '';
      localStorage.setItem('kraftwerk.bwskip', 'x'); o.bad = /bwqsave/.test(bwQuick()); localStorage.removeItem('kraftwerk.bwskip');
      S.bodyweight = [{ d: '2026-11-27', kg: 80 }, { d: '2026-12-20', kg: 81 }]; o.future = /bwqsave/.test(bwQuick());
      S.bodyweight = [{ d: '2026-10-05', kg: 79 }, { d: '2026-10-07', kg: 79.4 }, { d: '2026-11-02', kg: 80 }, { d: '2026-11-30', kg: 80.6 }];
      o.mean = bwWeekMeans(S.bodyweight).length === 3 && /Wochenmittel \+0,15 kg\/Woche \(4 Wo/.test(weightCard());
      { const D2 = window.Date, at = t => { window.Date = class extends RD { constructor(...a) { super(...(a.length ? a : [t])); } static now() { return t; } }; };
        S.bodyweight = [{ d: '2026-11-27', kg: 80 }]; at(new RD(2026, 11, 6, 20).getTime()); ACT.bwqskip(); o.sun = bwQuick() === ''; at(new RD(2026, 11, 7, 8).getTime()); o.mon = /bwqsave/.test(bwQuick());
        window.Date = D2; localStorage.removeItem('kraftwerk.bwskip'); }
      S.measures = []; o.mq = /msqskip/.test(measQuick());
      S.measures = [{ d: '2026-12-01', taille: 80 }]; o.mqDone = measQuick() === '' && /ab 1\. Januar/.test(measureCard());
      S.measures = []; ACT.msqskip(); o.mqSkip = measQuick() === '';
      localStorage.removeItem('kraftwerk.msskip'); window.Date = class extends RD { constructor(...a) { super(...(a.length ? a : [T + 8 * 864e5])); } static now() { return T + 8 * 864e5; } };
      o.mqLate = measQuick() === '' && /Am Monatsanfang/.test(measureCard());
    } finally { window.Date = RD; S.bodyweight = BW; S.measures = MS; S.heightCm = HC; BWQ = null; keep.forEach(([k, v]) => v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v)); render(); }
    return o; });
  ok(kr.due && kr.done && kr.skip && kr.oldSkip && kr.oldSkip2 && kr.bad && kr.future && kr.sun && kr.mon, label + ': Gewicht: Karte bis zum Eintrag dieser Woche, × gilt für die Woche' + JSON.stringify(kr));
  ok(kr.mean, label + ': Gewicht: Trend als Wochenmittel');
  ok(kr.mq && kr.mqDone && kr.mqSkip && kr.mqLate, label + ': Körpermasse nur am Monatsanfang (1.–7.), einmal pro Monat');
  // Plan v6: Supersätze aus dem Standard-Plan, eigene Anpassungen bleiben
  const mg = await p.evaluate(() => {
    const st = { planVer: 5, routines: JSON.parse(JSON.stringify(defaultPlan().routines)), workouts: [{ id: 'w', exs: [{ name: 'Seated Row (Kabel)', ss: 'A', rest: 60 }] }] };
    const set = (rid, n, o) => Object.assign(st.routines.find(r => r.id === rid).ex.find(e => e.name === n), o);
    [['r_k1', 'Seated Row (Kabel)', 'A'], ['r_k1', 'Lateral Raise (Maschine)', 'A'], ['r_k1', 'Bizeps-Curl (Langhantel)', 'B'], ['r_k1', 'Triceps Extension (Kabel)', 'B'],
     ['r_k2', 'Seated Leg Curl (Maschine)', 'A'], ['r_k2', 'Leg Extension (Maschine)', 'A'], ['r_k3', 'Reverse Fly (Maschine)', 'A'], ['r_k3', 'Seated Row (Kabel)', 'A'],
     ['r_k3', 'Liegender Beinbeuger (Maschine)', 'B'], ['r_bonus', 'Lateral Raise (Maschine)', 'A'], ['r_bonus', 'Face Pulls', 'A'],
     ['r_bonus', 'Bizeps-Curl (Langhantel)', 'B'], ['r_bonus', 'Triceps Extension (Kabel)', 'B']].forEach(([r, n, ss]) => set(r, n, { ss, rest: 60 }));
    set('r_k3', 'Sit-up', { ss: 'B', rest: 45 });
    set('r_k1', 'Bizeps-Curl (Langhantel)', { rest: 75 });            // eigene Pause bleibt
    set('r_bonus', 'Face Pulls', { ss: 'C' }); set('r_bonus', 'Lateral Raise (Maschine)', { ss: 'C' }); // eigener Supersatz bleibt
    st.routines.push({ id: 'eigen', name: 'Eigen', ex: [{ name: 'Seated Row (Kabel)', ss: 'A', rest: 60 }] });
    migratePlan(st, 5);
    const g = (rid, n) => st.routines.find(r => r.id === rid).ex.find(e => e.name === n);
    const std = st.routines.filter(r => r.id !== 'eigen').flatMap(r => r.ex).filter(e => !(['Face Pulls', 'Lateral Raise (Maschine)'].includes(e.name) && e.ss === 'C'));
    return { ver: st.planVer === PLAN_VER, noSs: std.every(e => !e.ss), rest: g('r_k1', 'Seated Row (Kabel)').rest === 90 && g('r_k3', 'Liegender Beinbeuger (Maschine)').rest === 90 && g('r_k3', 'Sit-up').rest === 45,
      own: g('r_k1', 'Bizeps-Curl (Langhantel)').rest === 75 && g('r_bonus', 'Face Pulls').ss === 'C' && g('r_bonus', 'Face Pulls').rest === 60 && st.routines.find(r => r.id === 'eigen').ex[0].ss === 'A',
      hist: st.workouts[0].exs[0].ss === 'A', def: defaultPlan().routines.every(r => r.ex.every(e => !e.ss)) };
  });
  ok(mg.ver && mg.noSs && mg.rest && mg.hist && mg.def, label + ': Plan v6: Supersätze raus, Pause 90 s, Verlauf unverändert ' + JSON.stringify(mg));
  ok(mg.own, label + ': Plan v6: eigene Pausen, eigene Supersätze und eigene Trainings bleiben');
  // Plan v7: Bonus echtes Schultern & Arme (Schrägbank → Schulterdrücken, Wadenheben → Hammer Curl)
  const m7 = await p.evaluate(() => {
    const old = () => ({ id: 'r_bonus', name: 'Bonus: Schultern & Arme', ex: [
      { id: 'a', name: 'Schrägbankdrücken (Maschine)', sets: 3, repMin: 10, repMax: 12, rest: 90, ss: '' }, { id: 'b', name: 'Face Pulls', sets: 3, repMin: 15, repMax: 15, rest: 90, ss: '' },
      { id: 'c', name: 'Wadenheben sitzend', sets: 3, repMin: 12, repMax: 15, rest: 45, ss: '' }] });
    const st = { planVer: 6, routines: [old(), { id: 'r_k2', name: 'Unterkörper', ex: [{ id: 'w', name: 'Wadenheben sitzend', sets: 4, repMin: 10, repMax: 15, rest: 45, ss: '' }] }],
      workouts: [{ id: 'w1', exs: [{ name: 'Wadenheben sitzend' }] }] };
    migratePlan(st, 6);
    const b = st.routines[0].ex, own = { planVer: 6, routines: [{ id: 'r_bonus', ex: [{ id: 'x', name: 'Konzentrationscurl', sets: 2 }] }] };
    migratePlan(own, 6);
    const d = defaultPlan().routines.find(r => r.id === 'r_bonus').ex.map(e => e.name);
    return { ver: st.planVer === PLAN_VER, swap: b[0].name === 'Schulterdrücken (Kurzhantel)' && b[0].repMin === 8 && b[0].id === 'a' && b[2].name === 'Hammer Curl (Kurzhantel)' && b[2].rest === 90 && b[1].name === 'Face Pulls',
      keep: st.routines[1].ex[0].name === 'Wadenheben sitzend' && st.workouts[0].exs[0].name === 'Wadenheben sitzend' && own.routines[0].ex[0].name === 'Konzentrationscurl',
      def: !d.includes('Wadenheben sitzend') && !d.includes('Schrägbankdrücken (Maschine)') && d.includes('Hammer Curl (Kurzhantel)') && d.includes('Schulterdrücken (Kurzhantel)') };
  });
  ok(m7.ver && m7.swap && m7.def, label + ': Plan v7: Bonus Schultern & Arme ' + JSON.stringify(m7));
  ok(m7.keep, label + ': Plan v7: Unterkörper, Verlauf und eigene Übungen bleiben');
  // Plan v8: Waden im Ganzkörper, Sit-up 3 → 2 Sätze
  const m8 = await p.evaluate(() => {
    const mk = ex => ({ planVer: 7, routines: [{ id: 'r_k3', name: 'Ganzkörper', ex }, { id: 'eigen', name: 'Eigenes', ex: [{ id: 'q', name: 'Sit-up', sets: 3 }] }], workouts: [{ id: 'w', exs: [{ name: 'Sit-up', sets: 3 }] }] });
    const run = ex => { const st = mk(ex); migratePlan(st, 7); return st; };
    const su = sets => ({ id: 's', name: 'Sit-up', sets, repMin: 12, repMax: 15, rest: 45, ss: '' });
    const a = run([su(3), { id: 'b', name: 'Liegender Beinbeuger (Maschine)', sets: 3 }]), e = a.routines[0].ex, l = e[e.length - 1];
    const b = run([su(4), { id: 'w', name: 'Wadenheben stehend', sets: 3 }]).routines[0].ex, c = run([]).routines[0].ex;
    migratePlan(a, 7);
    const d = defaultPlan().routines.find(r => r.id === 'r_k3').ex;
    return { ver: a.planVer === PLAN_VER, add: e.length === 3 && l.name === 'Wadenheben sitzend' && l.sets === 2 && l.repMin === 10 && l.repMax === 15 && !!l.id && e[0].sets === 2,
      own: b.length === 2 && b[0].sets === 4 && b[1].name === 'Wadenheben stehend' && c.length === 0 && a.routines[1].ex[0].sets === 3 && a.routines[1].ex.length === 1 && a.workouts[0].exs[0].sets === 3,
      def: d[d.length - 1].name === 'Wadenheben sitzend' && d.find(x => x.name === 'Sit-up').sets === 2 };
  });
  ok(m8.ver && m8.add && m8.def, label + ': Plan v8: Waden im Ganzkörper, einmalig ' + JSON.stringify(m8));
  ok(m8.own, label + ': Plan v8: eigene Anpassungen, eigene Trainings und Verlauf bleiben');
  // Plan v9: Ganzkörper-Latzug normaler Griff (Janis 15.12.), nur wenn der enge Griff dort noch steht
  const m9 = await p.evaluate(() => {
    const mk = n => ({ planVer: 8, routines: [{ id: 'r_k3', name: 'Ganzkörper', ex: [{ id: 'l', name: n, sets: 4, repMin: 8, repMax: 10, rest: 120, ss: '' }] },
      { id: 'eigen', name: 'Eigenes', ex: [{ id: 'q', name: 'Lat Pulldown (enger Griff)', sets: 3 }] }], workouts: [{ id: 'w', exs: [{ name: 'Lat Pulldown (enger Griff)' }] }] });
    const a = mk('Lat Pulldown (enger Griff)'); migratePlan(a, 8); const b = mk('Klimmzüge'); migratePlan(b, 8);
    const x = a.routines[0].ex[0], d = defaultPlan().routines.find(r => r.id === 'r_k3').ex.map(e => e.name);
    return { ver: a.planVer === PLAN_VER && PLAN_VER === 9, swap: x.name === 'Lat Pulldown (Kabel)' && x.id === 'l' && x.sets === 4 && x.repMin === 8 && x.rest === 120,
      keep: b.routines[0].ex[0].name === 'Klimmzüge' && a.routines[1].ex[0].name === 'Lat Pulldown (enger Griff)' && a.workouts[0].exs[0].name === 'Lat Pulldown (enger Griff)',
      def: d.includes('Lat Pulldown (Kabel)') && !d.includes('Lat Pulldown (enger Griff)') };
  });
  ok(m9.ver && m9.swap && m9.def, label + ': Plan v9: Ganzkörper-Latzug normaler Griff ' + JSON.stringify(m9));
  ok(m9.keep, label + ': Plan v9: eigene Übungen, eigene Trainings und Verlauf bleiben');
  const shot = async n => { if (OUT) await p.screenshot({ path: path.join(OUT, `${bname}-${devName.replace(/\s/g, '')}-${scheme}-${n}.png`) }); };

  // Alle Screens
  const noHScroll = async where => {
    const r = await p.evaluate(() => { const W = innerWidth; if (document.documentElement.scrollWidth <= W + 1) return '';
      const clipped = e => { for (let a = e.parentElement; a && a !== document.body; a = a.parentElement) if (getComputedStyle(a).overflowX !== 'visible') return true; return false; };
      const bad = [...document.querySelectorAll('body *')].filter(e => e.getBoundingClientRect().right > W + 1 && !clipped(e)).sort((x, y) => y.getBoundingClientRect().right - x.getBoundingClientRect().right)
        .slice(0, 4).map(e => (e.id ? '#' + e.id : '') + '.' + ((typeof e.className === 'string' && e.className) || e.tagName) + (getComputedStyle(e).position === 'fixed' ? '[fixed]' : '') + ':' + Math.round(e.getBoundingClientRect().right));
      return document.documentElement.scrollWidth + 'px > ' + W + 'px ' + bad.join(' '); });
    ok(!r, label + ': kein horizontales Scrollen (' + where + ')' + (r ? ' → ' + r : ''));
  };
  await noHScroll('Übersicht'); await shot('1-uebersicht');
  await p.click('[data-tab="plan"]'); await p.waitForTimeout(200); await noHScroll('Plan'); await shot('2-plan');
  await p.click('[data-tab="stats"]'); await p.waitForTimeout(200);
  for (const s of ['tr', 'body', 'rec']) { await p.click(`[data-act="statsub"][data-s="${s}"]`); await p.waitForTimeout(200); await noHScroll('Fortschritt ' + s); }
  await shot('3-fortschritt');
  // Monats-Bilanz (9.12.2026): öffnet aus Fortschritt, 4 Zeilen, Monat wechseln, «Als Story» schliesst das Blatt
  await p.click('[data-act="statsub"][data-s="tr"]'); await p.waitForTimeout(150);
  await p.click('[data-act="bilanz"]'); await p.waitForTimeout(300);
  const bil = await p.evaluate(() => ({ rows: document.querySelectorAll('#sheetc .bilr').length, tr: (document.querySelector('#sheetc .bilr .num') || {}).textContent || '',
    txt: document.querySelector('#sheetc').innerText }));
  ok(bil.rows === 4 && /\d+\s*\/\s*\d+/.test(bil.tr) && /Kraft/.test(bil.txt) && /Was fehlte/.test(bil.txt) && !/NaN|undefined|Infinity/.test(bil.txt), label + ': Monats-Bilanz zeigt Trainings, Kraft, Gewicht, was fehlte');
  await noHScroll('Monats-Bilanz');
  await p.click('#sheetc [data-act="bilnav"][data-d="1"]'); await p.waitForTimeout(200);
  ok(await p.evaluate(() => /bis heute/.test(document.querySelector('#sheetc').innerText) && document.querySelector('#sheetc [data-act="bilnav"][data-d="1"]').disabled), label + ': Monats-Bilanz: aktueller Monat, nicht weiter in die Zukunft');
  await p.click('#sheetc [data-act="review"]'); await p.waitForTimeout(300);
  ok(await p.evaluate(() => document.querySelector('#story').classList.contains('open') && !document.querySelector('#sheetbg').classList.contains('open')), label + ': Monats-Bilanz → Als Story');
  await p.evaluate(() => ACT.storyx && ACT.storyx()); await p.waitForTimeout(200);
  // Story und Bilanz zählen «Wochen mit Ziel» gleich (nur volle Wochen), für die letzten 3 Monate
  ok(await p.evaluate(() => { const n = new Date(); return [0, 1, 2].every(i => { const d = new Date(n.getFullYear(), n.getMonth() - i, 1);
    return monthData(d.getFullYear(), d.getMonth()).weeksMet === bilanzData(d.getFullYear(), d.getMonth()).wkMet; }); }), label + ': Story und Bilanz zählen Zielwochen gleich');
  await p.click('[data-tab="plan"]'); await p.waitForTimeout(200);
  await p.evaluate(() => ACT.settings()); await p.waitForTimeout(200);
  ok(await p.isVisible('#sheet, .sheet.open, [role="dialog"]').catch(() => true), label + ': Einstellungen öffnen');
  await shot('4-einstellungen');
  // Trainingstage im Kalender: Tage wählen, Zeit, Link auf die passende .ics-Datei; Trainingsdaten bleiben unverändert
  {
    const wk = () => p.evaluate(() => { const d = JSON.parse(localStorage.getItem('kraftwerk.v1')); return JSON.stringify([d.workouts, d.routines, d.goal]); }); const before = await wk();
    await p.click('[data-act="iksheet"]'); await p.waitForTimeout(200);
    ok(await p.evaluate(() => document.querySelectorAll('[data-act="ikday"].on').length === Math.min(7, S.goal)), label + ': Kalender – Standardtage nach Wochenziel');
    await p.click('[data-act="ikday"][data-d="sa"]'); await p.waitForTimeout(100);
    await p.selectOption('#ikh', '19'); await p.waitForTimeout(150);
    const cal = await p.evaluate(() => { const a = document.querySelector('a[data-ik="sa"]'); const href = a.href;
      a.addEventListener('click', e => e.preventDefault(), { once: true }); a.click(); return { href, t: a.target, c: JSON.parse(localStorage.getItem('kraftwerk.cal')) }; });
    ok(/\/kalender\/sa-19\.ics$/.test(cal.href) && cal.t === '_blank' && cal.c.h === 19 && cal.c.d.includes('sa') && cal.c.ok.includes('sa-19'), label + ': Kalender – Link und Auswahl gespeichert');
    await p.waitForTimeout(500);
    ok(await p.evaluate(() => /Geöffnet/.test(document.querySelector('a[data-ik="sa"]').textContent)), label + ': Kalender – Tag als geöffnet markiert');
    ok(await p.evaluate(() => { const k = 'kraftwerk.cal', o = localStorage.getItem(k); localStorage.setItem(k, '{"d":"x","h":99,"ok":5}'); const a = ikGet(); localStorage.setItem(k, '{kaputt'); const b = ikGet(); localStorage.setItem(k, o);
      return a.h === 18 && a.d.length === Math.min(7, S.goal) && Array.isArray(a.ok) && b.h === 18; }), label + ': Kalender – ungültige gespeicherte Werte');
    ok(fs.existsSync(path.join(path.dirname(HTML), 'kalender', 'sa-19.ics')), label + ': Kalender – Datei vorhanden');
    await noHScroll('Kalender'); await shot('4b-kalender');
    ok(await wk() === before, label + ': Kalender ändert keine Trainingsdaten');
  }
  await p.evaluate(() => closeSheet()); await p.waitForTimeout(200);
  // Neu im Test: Schalter erscheint, lässt sich ausschalten, wird gespeichert
  await p.evaluate(() => { BETA.push({ id: 'testfunktion', name: 'Testfunktion', desc: 'Nur für den Test', since: ymd(new Date()) }); ACT.settings(); });
  await p.waitForTimeout(200);
  ok(await p.evaluate(() => betaOn('testfunktion')), label + ': Neu im Test standardmässig an');
  await p.click('[data-act="betatog"][data-id="testfunktion"]'); await p.waitForTimeout(150);
  ok(await p.evaluate(() => !betaOn('testfunktion') && JSON.parse(localStorage.getItem('kraftwerk.v1')).beta.testfunktion === false), label + ': Neu im Test ausschalten wird gespeichert');
  ok(await p.evaluate(() => { const b0 = S.beta; S.beta = { coach: false, wuauto: false }; const r = betaOn('coach') && betaOn('wuauto') && !document.querySelector('[data-act="betatog"][data-id="coach"],[data-act="betatog"][data-id="wuauto"]'); S.beta = b0; return r; }), label + ': Coach + Aufwärmen bereit behalten: immer an, kein Schalter');
  await p.evaluate(() => { window.__BETA0 = BETA.filter(b => b.id !== 'testfunktion'); S.beta = {}; BETA.length = 0; KEPT.coach = false; KEPT.wuauto = false; persist(); closeSheet(); }); await p.waitForTimeout(200);
  // Coach-Karte + Coach-Seite (coach.json aus dem Cache, Neu im Test «coach»)
  if (await p.evaluate(() => 'coach' in KEPT)) {
    const cc = await p.evaluate(() => {
      window.__co0 = localStorage.getItem('kraftwerk.coach'); window.__co1 = CO.c;
      const o = {}, other = S.routines.find(r => r.rot && r.id !== (nextRoutine() || {}).id);
      const file = { v: 1, stand: new Date().toISOString(), heute: { text: 'Beine sind dran: seit 6 Tagen kein Unterkörper.', warum: 'P2 · Testquelle', ev: 'stark', act: 'start:' + other.id },
        nachrichten: [{ id: 'a', t: ymd(new Date(Date.now() - 864e5)), art: 'lob', titel: 'Alt', text: 'gestern' }, { id: 'b', t: ymd(new Date()), art: 'plan', titel: 'Woche <b>49</b>', text: 'Mo GK', quelle: 'P13', ev: 'mittel' }, { bad: 1 }, 'x'] };
      CO.c = Object.assign({ t: Date.now(), repo: GH.repo, err: '' }, coParse(file)); coSave();
      KEPT.coach = true; TAB = 'today'; render();
      const card = document.querySelector('#main .coachc');
      o.card = !!card && /Beine sind dran:/.test(card.querySelector('p b').textContent) && !document.querySelector('#main .jmeint:not(.coachc)');
      // Coach wählt das Training von heute: Hauptkarte und Plan zeigen es, kein doppelter Knopf in der Coach-Karte
      const heroGo = document.querySelector('#main .hcard .hc-go');
      o.go = !!card && !card.querySelector('[data-act="start"]') && !!heroGo && heroGo.dataset.id === other.id && /Vom Coach/.test(document.querySelector('#main .hcard').textContent) && nextRoutine().id === other.id;
      { const st = CO.c.stand; CO.c.stand = Date.now() - 864e5 * 1.5; o.old = coachPick() === null; CO.c.stand = st;
        const W = S.workouts.length; S.workouts.push({ id: 'cp_t', routineId: 'x', name: 'x', start: Date.now() - 60e3, end: Date.now(), kind: 'gym', exs: [] });
        o.done = coachPick() === null; S.workouts.length = W;
        const h = CO.c.heute.act; CO.c.heute.act = 'start:gibtsnicht'; o.bad = coachPick() === null; CO.c.heute.act = h; render(); }
      o.parse = CO.c.msgs.length === 2 && CO.c.msgs[0].id === 'b';
      ACT.coachpage(); const sh = document.querySelector('#sheetc');
      o.page = !!sh.querySelector('[data-coachpg]') && sh.querySelectorAll('.cmsg').length === 2 && !sh.querySelector('.cmsg b b') && /Woche <b>49<\/b>/.test(sh.querySelector('.cmsg b').textContent);
      o.store = !('coach' in JSON.parse(localStorage.getItem('kraftwerk.v1')));
      return o; });
    ok(cc.card, label + ': Coach-Karte «heute» ersetzt «Jarvis meint»');
    ok(cc.go, label + ': Coach wählt das Training von heute (Hauptkarte, ohne doppelten Knopf)');
    ok(cc.old && cc.done && cc.bad, label + ': Coach-Wahl nur am selben Tag, vor dem Training und für bestehende Trainings');
    ok(cc.parse, label + ': coach.json wird geprüft (Ungültiges fällt weg, neueste zuerst)');
    ok(cc.page, label + ': Coach-Seite zeigt Nachrichten (Text escaped)');
    ok(cc.store, label + ': Coach-Daten nicht im App-Speicher');
    await p.waitForTimeout(400); await noHScroll('Coach-Seite'); await shot('1b-coach-seite');
    await p.evaluate(() => { const n = S.jarvisNotes.length; window.__jn = n; window.__GS2 = ghSchedule; window.ghSchedule = () => {}; ACT.coachask(); document.querySelector('#jnin').value = 'Reicht 1× Beine?'; ACT.jnsave(); window.ghSchedule = window.__GS2; });
    ok(await p.evaluate(() => { const n = S.jarvisNotes[S.jarvisNotes.length - 1]; const r = S.jarvisNotes.length === window.__jn + 1 && n.ctx === 'Frage an den Coach'; S.jarvisNotes.pop(); persist(); return r; }), label + ': Frage an den Coach landet als Notiz');
    await p.evaluate(() => { closeSheet(); render(); window.scrollTo(0, 0); }); await p.waitForTimeout(150); await shot('1c-coach-wahl');
    await p.evaluate(() => { closeSheet(); render(); document.querySelector('#main .coachc').scrollIntoView({ block: 'center' }); }); await p.waitForTimeout(150); await noHScroll('Coach-Karte'); await shot('1c-coach-karte');
    ok(await p.evaluate(() => { const s0 = localStorage.getItem('kraftwerk.coachSeen'), m0 = CO.c.msgs; localStorage.removeItem('kraftwerk.coachSeen');
      try { closeSheet(); TAB = 'today'; render(); const o = { none: !document.querySelector('#main .coachc .cnew') };
        CO.c.msgs = [{ id: 'n1', t: ymd(new Date()), art: 'antwort', titel: 'Zu <b>3/7</b>', text: 'x' }].concat(m0); render();
        const b = document.querySelector('#main .coachc .cnew'); o.one = !!b && /^Neue Antwort: Zu <b>3\/7<\/b>$/.test(b.textContent);
        CO.c.msgs = [{ id: 'n2', t: ymd(new Date()), art: 'antwort', titel: 'Y' }].concat(CO.c.msgs); render();
        o.two = /^2 neue Antworten/.test(document.querySelector('#main .coachc .cnew').textContent);
        document.querySelector('#main .coachc .cnew').click(); o.page = !!document.querySelector('#sheetc [data-coachpg]');
        closeSheet(); render(); o.read = !document.querySelector('#main .coachc .cnew') && !('coachSeen' in JSON.parse(localStorage.getItem('kraftwerk.v1')));
        return Object.values(o).every(Boolean) || JSON.stringify(o);
      } finally { CO.c.msgs = m0; if (s0 === null) localStorage.removeItem('kraftwerk.coachSeen'); else localStorage.setItem('kraftwerk.coachSeen', s0); closeSheet(); render(); } }) === true, label + ': neue Antwort auf der Coach-Karte, nach dem Lesen weg');
    ok(await p.evaluate(() => { CO.c.stand = Date.now() - 864e5 * 1.5; render(); const r = !document.querySelector('#main .coachc'); return r; }), label + ': alte Tagesbotschaft wird nicht gezeigt');
    ok(await p.evaluate(() => { CO.c.stand = Date.now(); KEPT.coach = false; render(); const r = !document.querySelector('#main .coachc') && !document.querySelector('[data-act="coachpage"]'); KEPT.coach = true; return r; }), label + ': Coach aus → wie bisher');
    // Plan-Vorschlag mit «Übernehmen» (Feld vorschlag in coach.json, Antwort in S.coachApplied)
    const cv = await p.evaluate(() => {
      const o = {}, R0 = JSON.stringify(S.routines), W0 = JSON.stringify(S.workouts), A0 = S.coachApplied, act = S.active, GS = ghSchedule; window.ghSchedule = () => {}; S.active = null;
      const r = S.routines[0], e = r.ex[0], nm = 'Testübung <b>neu</b>';
      const mk = (id, aend) => ({ id, titel: 'Tausch:', text: 'Weil <i>du</i> sie nie machst.', aend });
      const set = v => { CO.c = Object.assign({ t: Date.now(), repo: GH.repo, err: '' }, coParse({ stand: new Date().toISOString(), vorschlag: v })); coSave(); TAB = 'today'; render(); return document.querySelector('#main .coachv'); };
      const good = [{ r: r.id, ex: e.name, neu: { name: nm, sets: 2 } }, { r: r.id, neu: { name: 'Zusatz', sets: 2, repMin: 10, repMax: 15, rest: 60 } }];
      try {
        S.coachApplied = {}; let c = set(mk('v1', good));
        o.card = !!c && c.querySelectorAll('.cvd>div').length === 2 && !c.querySelector('.cvd b b') && !c.querySelector('p i') && JSON.stringify(S.routines) === R0;
        c.querySelector('[data-act="cvyes"]').click();
        o.yes = S.routines[0].ex[0].name === nm && S.routines[0].ex[0].sets === 2 && S.routines[0].ex[0].id === e.id && S.routines[0].ex.at(-1).name === 'Zusatz' && S.coachApplied.v1 === 1 && JSON.stringify(S.workouts) === W0 && JSON.parse(LS.getItem(KEY)).coachApplied.v1 === 1;
        document.querySelector('[data-act="cvundo"]').click(); o.dbl = S.coachApplied.v1 === 1 && S.routines[0].ex[0].name === nm;
        CV_UNDO.t = 0; document.querySelector('[data-act="cvundo"]').click();
        o.undo = JSON.stringify(S.routines) === R0 && !('v1' in S.coachApplied) && !!document.querySelector('#main [data-act="cvyes"]');
        c = set(mk('v2', good)); c.querySelector('[data-act="cvno"]').click();
        o.no = JSON.stringify(S.routines) === R0 && S.coachApplied.v2 === -1 && !!document.querySelector('#main [data-act="cvundo"]') && !document.querySelector('#main [data-act="cvyes"]');
        o.next = !!set(mk('v5', good)).querySelector('[data-act="cvyes"]'); CV_UNDO = null; o.no = o.no && !set(mk('v2', good));
        o.bad = [mk('x1', good), mk('v3', []), mk('v3', [{ r: r.id, ex: 'Gibt es nicht', neu: { sets: 2 } }]), mk('v3', [{ r: r.id, ex: e.name, neu: { name: 'Hip Thrust' } }]), mk('v3', [{ r: r.id, ex: e.name, neu: { sets: 99 } }]),
          mk('v3', [{ r: r.id, ex: e.name, neu: { sets: e.sets } }]), mk('v3', [good[0], { r: 'weg', ex: 'a', neu: { sets: 2 } }]), mk('v3', [{ r: r.id, ex: e.name, neu: { name: r.ex[1].name } }]), mk('v3', [{ r: r.id, neu: { name: 'Halb' } }]),
          mk(['v3'], good), mk('v3', [{ r: r.id, ex: e.name, neu: { name: 5, sets: 2 } }]), mk('v3', [{ ...good[1], ex: '' }]), mk('v3', [{ r: r.id, ex: e.name, neu: { name: 'Hip-Thrust' } }])].every(v => !set(v));
        o.norm = (() => { S.coachApplied = { v1: 1, v2: 5, '__proto__x': 1 }; normExtras(); return JSON.stringify(S.coachApplied) === '{"v1":1}'; })();
        S.coachApplied = {}; o.show = !!set(mk('v4', [{ r: r.id, ex: e.name, neu: { name: 'Lat Pulldown (breiter Griff)' } }]));
        o.sync = 'coachApplied' in planPart();
      } finally { window.__cvBack = () => { S.routines = JSON.parse(R0); S.coachApplied = A0; S.active = act; CV_UNDO = null; persist(); window.ghSchedule = GS; }; }
      return o; });
    ok(cv.card && cv.show, label + ': Plan-Vorschlag zeigt Vorher → Nachher (Text escaped) ' + JSON.stringify(cv));
    ok(cv.yes && cv.undo && cv.dbl && cv.next, label + ': Plan-Vorschlag übernehmen und rückgängig (Doppeltipp sicher), Verlauf bleibt');
    ok(cv.no && cv.bad, label + ': Plan-Vorschlag ablehnen; Ungültiges, Tabu und Unpassendes wird nie gezeigt');
    ok(cv.norm && cv.sync, label + ': Plan-Vorschlag: Antworten geprüft und im Sync');
    await p.evaluate(() => document.querySelector('#main .coachv').scrollIntoView({ block: 'center' })); await p.waitForTimeout(150); await noHScroll('Plan-Vorschlag'); await shot('1d-plan-vorschlag');
    await p.evaluate(() => window.__cvBack());
    await p.evaluate(() => { BETA.length = 0; KEPT.coach = false; if (window.__co0 === null) localStorage.removeItem('kraftwerk.coach'); else localStorage.setItem('kraftwerk.coach', window.__co0); CO.c = window.__co1; render(); window.scrollTo(0, 0); }); await p.waitForTimeout(150);
  }
  // Eiweiss-Tracker entfernt (15.12.2026): nirgends sichtbar, gespeicherte Werte bleiben erhalten
  await p.evaluate(() => { window.__n0 = JSON.stringify([S.nutri, S.nport]); S.nutri['2026-11-30'] = { p: 120 }; S.nport = [{ n: 'Skyr', g: 25 }]; persist(); STATS_SUB = 'body'; ACT.tab({ dataset: { tab: 'stats' } }); }); await p.waitForTimeout(200);
  ok(await p.evaluate(() => !document.querySelector('#nutri,[data-act="nadd"],[data-act="nutriedit"]') && !/Eiweiss/.test(document.querySelector('#main').textContent)), label + ': Körper-Tab ohne Eiweiss');
  await p.evaluate(() => ACT.tab({ dataset: { tab: 'today' } })); await p.waitForTimeout(200);
  ok(await p.evaluate(() => !/Eiweiss/.test(document.querySelector('#main').textContent) && document.querySelectorAll('#main .tiles4 > .tl').length === 3), label + ': Übersicht ohne Eiweiss-Kachel (3 Kacheln)');
  ok(await p.evaluate(() => { const d = JSON.parse(localStorage.getItem('kraftwerk.v1')); return d.nutri['2026-11-30'].p === 120 && d.nport[0].n === 'Skyr' && planPart().nport.length === 1; }), label + ': Eiweiss-Daten bleiben in Speicher und Sync');
  await p.evaluate(() => { const [n, q] = JSON.parse(window.__n0); S.nutri = n; S.nport = q; persist(); render(); }); await p.waitForTimeout(150);

  // Training komplett durchklicken
  await p.click('[data-tab="today"]'); await p.waitForTimeout(200);
  await p.locator('#main [data-act="start"]').first().click(); await p.waitForTimeout(400);
  ok(await p.evaluate(() => !!S.active), label + ': Training gestartet');
  // Gewichtsschritt pro Übung: im Übungsmenü 5 kg wählen, «+» springt um 5 kg, gespeichert; danach zurück auf Standard
  const w00 = await p.evaluate(() => S.active.exs[0].rows[0].w);
  await p.evaluate(() => { S.active.exs[0].rows[0].w = 20; renderWorkout(); ACT.wstepedit({ dataset: { i: '0' } }); }); await p.waitForTimeout(200);
  const own = await p.evaluate(() => wStepStd(S.active.exs[0]) === 10 ? 5 : 10);
  await p.click(`#sheet [data-act="wstepset"][data-v="${own}"]`); await p.waitForTimeout(200);
  await p.locator('#wk .tafel [data-act="step"][data-f="w"][data-d="1"]').first().click(); await p.waitForTimeout(400);
  ok(await p.evaluate(o => num(S.active.exs[0].rows[0].w) === 20 + o && JSON.parse(localStorage.getItem('kraftwerk.v1')).wstep[S.active.exs[0].key] === o, own), label + ': eigener Gewichtsschritt wirkt und wird gespeichert');
  await p.evaluate(() => { const ex = S.active.exs[0], std = wStepStd(ex); ACT.wstepedit({ dataset: { i: '0' } }); return std; }); await p.waitForTimeout(200);
  await shot('5a-gewichtsschritt');
  await p.click('#sheet [data-act="wstepset"][data-v="0"]'); await p.waitForTimeout(200);
  ok(await p.evaluate(() => !(S.active.exs[0].key in S.wstep) && wStep(S.active.exs[0]) === wStepStd(S.active.exs[0])), label + ': Gewichtsschritt zurück auf Standard');
  await p.evaluate(w => { S.active.exs[0].rows[0].w = w; renderWorkout(); persist(); }, w00);
  // Stange pro Übung (7,5 kg): Wahl gilt nur für diese Übung, bleibt gespeichert, Rechner rechnet damit
  const st = await p.evaluate(() => { const A = S.active, b = A.exs.findIndex(isBarbell), i = b < 0 ? 0 : b;
    const keep = A.exs[i].rows.map(r => r.w); A.exs[i].rows.forEach(r => { r.w = 27.5; }); renderWorkout(); PL_CUR = { w: 27.5, i }; openPlates(); return { i, keep }; });
  if (!st.skip) {
    await p.waitForTimeout(150);
    ok(await p.locator('#sheet [data-act="plbar"]').count() === 4, label + ': Stange: vier Grössen inkl. 7,5 kg');
    await p.click('#sheet [data-act="plbar"][data-b="7.5"]'); await p.waitForTimeout(200);
    ok(await p.evaluate(i => { const c = JSON.parse(localStorage.getItem('kraftwerk.plates')); const ex = S.active.exs[i], other = { key: 'zz-andere-uebung' };
      return c.ex[ex.key] === 7.5 && c.bar === 20 && barOf(ex) === 7.5 && barOf(other) === 20 && /Pro Seite: <b>10 kg/.test(document.querySelector('#plout').innerHTML) && (!document.querySelector('#tfpl') || /Stange 7,5/.test(document.querySelector('#tfpl').textContent)); }, st.i), label + ': Stange 7,5 kg gilt nur für diese Übung und rechnet richtig');
    await p.evaluate(o => { const ex = S.active.exs[o.i]; delete PL.ex[ex.key]; plSave(); closeSheet(); ex.rows.forEach((r, k) => { r.w = o.keep[k]; }); renderWorkout(); persist(); }, st); await p.waitForTimeout(150);
  }
  // Blätter dürfen nicht seitlich scrollen (langer Titel «Scheibenrechner» auf dem SE)
  ok(await p.evaluate(() => { PL_CUR = { w: 60, i: 0 }; openPlates(); const sh = document.querySelector('#sheet'), r = sh.scrollWidth <= sh.clientWidth + 1; closeSheet(); return r; }), label + ': Scheibenrechner-Blatt ohne seitliches Scrollen');
  // Neu im Test «Aufwärmen bereit»: Vorschlagszeile bei der ersten schweren Übung, Haken speichert alle (zählen nicht)
  if (await p.evaluate(() => 'wuauto' in KEPT)) {
    const calc = await p.evaluate(() => { const mk = (key, w) => ({ key, name: key, rows: [{ w, r: 8 }] }); const f = (key, w) => warmupSets(mk(key, w)).map(x => x.w + 'x' + x.r).join(',');
      const bb = Object.keys(EX_LIB).find(k => isBarbell(mk(k, 50))), db = Object.keys(EX_LIB).find(k => gearOf(mk(k, 20)) === 'Kurzhantel');
      const off = { bb50: bb && f(bb, 50) }; KEPT.wuauto = true;
      const on = { bb50: bb && f(bb, 50), bb80: bb && f(bb, 80), db30: db && f(db, 30) }; KEPT.wuauto = false; const off2 = bb && f(bb, 50); KEPT.wuauto = true;
      return { bar: PL.bar, off, on, off2, bb: !!bb, db: !!db }; });
    if (calc.bb) {
      ok(calc.off.bb50 === calc.off2, label + ': Aufwärmen bereit aus = Prozente wie bisher');
      ok(calc.on.bb50.startsWith(calc.bar + 'x10,') && calc.on.bb80 === '32.5x10,47.5x5,65x2', label + ': Aufwärmen bereit: Stange nur wenn 40 % darunter (' + calc.on.bb50 + ' / ' + calc.on.bb80 + ')');
    }
    if (calc.db) ok(calc.on.db30 === '12x10,18x5,24x2', label + ': Aufwärmen bereit: Kurzhantel in 2-kg-Schritten (' + calc.on.db30 + ')');
    const wa = await p.evaluate(() => { const A = S.active, i = firstHeavy(); if (i < 0) return { skip: true };
      const ex = A.exs[i], w0 = ex.rows.map(r => r.w); if (!(topW(ex) > 0)) ex.rows.forEach(r => { r.w = 60; }); ex.wu = []; WK_FOCUS = { id: A.id, i, j: 0 }; renderWorkout();
      return { i, w0, d: doneCount(A), v: vol(A) }; });
    if (!wa.skip) {
      await p.waitForTimeout(150);
      ok(await p.isVisible('#wkbody .wuline.sug'), label + ': Aufwärmen bereit: Vorschlagszeile sichtbar');
      await shot('5a-aufwaermen-bereit');
      await p.locator('#wkbody .wuline.sug [data-act="wutoggle"]').click(); await p.waitForTimeout(150);
      ok(await p.evaluate(() => !!document.querySelector('#wkbody .wu') && !document.querySelector('#wkbody .wuline.sug') && !!document.querySelector('#wkbody .pill[data-act="wutoggle"][aria-expanded="true"]')), label + ': Aufwärmen bereit: Text öffnet Einzel-Abhaken');
      // Aufwärmsätze anpassen: Feld ändern → Haken speichert den neuen Wert; nächstes Mal im Verhältnis zum Arbeitsgewicht
      await shot('5a2-aufwaermen-anpassen');
      await p.fill('#wkbody .wuset [data-wuf="w"][data-j="0"]', '22,5'); await p.fill('#wkbody .wuset [data-wuf="r"][data-j="0"]', '12');
      await p.evaluate(() => document.querySelector('#wkbody .wuset [data-act="wucheck"][data-j="0"]').click()); await p.waitForTimeout(150);
      const wo = await p.evaluate(o => { const A = S.active, ex = A.exs[o.i], W0 = S.workouts, r = {}; r.saved = JSON.stringify(wuList(ex)) === '[{"w":22.5,"r":12}]' && wuDone(ex)[0] && doneCount(A) === o.d;
        const x = { key: ex.key, name: ex.name, rows: [{ w: 100, r: 8, done: false }] }, f = () => warmupSets(x).map(y => y.w + 'x' + y.r).join(','), calc = wuCalc(x, 100).map(y => y.w + 'x' + y.r).join(',');
        const past = wu => [{ id: 'wo', kind: 'gym', start: 1, end: 2, exs: [{ key: ex.key, name: ex.name, rows: [{ w: 80, r: 8, done: true }], wu }] }];
        try { S.workouts = past([{ w: 40, r: 12 }, { w: 64, r: 4 }]); r.next = f() === '50x12,80x4'; S.workouts = past(wuCalc(x, 80).slice(0, 2).map(y => ({ w: y.w, r: y.r }))); r.std = f() === calc;
          const bx = { key: 'wubb (langhantel)', name: 'Wubb (Langhantel)', rows: [{ w: 80, r: 8, done: false }] }, g = () => warmupSets(bx).map(y => y.w + 'x' + y.r).join(','), c80 = wuCalc(bx, 80), cs = c80.map(y => y.w + 'x' + y.r).join(',');
          const pb = (w, wu) => { S.workouts = [{ id: 'wb', kind: 'gym', start: 1, end: 2, exs: [{ key: bx.key, name: bx.name, rows: [{ w, r: 8, done: true }], wu: wu.map(y => ({ w: y.w, r: y.r })) }] }]; return g(); };
          r.leichter = pb(75, c80) === cs && pb(75, c80.slice(0, 1)) === cs; r.prozent = pb(80, wuCalc(bx, 80, false)) === cs; r.rest = pb(80, [{ w: 30, r: 12 }]).startsWith('30x12,') && g().split(',').length === c80.length; } finally { S.workouts = W0; }
        const inp = (j, f) => document.querySelector(`#wkbody .wuset [data-wuf="${f}"][data-j="${j}"]`), tick = j => document.querySelector(`#wkbody .wuset [data-act="wucheck"][data-j="${j}"]`).click();
        if (A.exs.length > 1) { const k0 = JSON.stringify(warmupSets(ex)); A.exs.push(A.exs.shift()); r.order = JSON.stringify(warmupSets(ex)) === k0; A.exs.unshift(A.exs.pop()); }
        inp(1, 'w').value = '22,5'; inp(1, 'r').value = '12'; tick(1); r.gleich = wuList(ex).length === 2;
        ex.wu = []; delete WU[wuKey(ex)].ov; S.wstep = { [ex.key]: 1.25 }; const tw = ex.rows.map(y => y.w); ex.rows.forEach(y => { y.w = 27.5; }); renderWorkout(); const x0 = warmupSets(ex)[0].w; tick(0); r.zwei = wuList(ex)[0].w === x0;
        S.wstep = {}; ex.rows.forEach((y, q) => { y.w = tw[q]; }); WU[wuKey(ex)].ov = { 0: { w: 1000 } }; r.ueber = warmupSets(ex).every(y => y.w < topW(ex));
        ex.wu = []; delete WU[wuKey(ex)].ov; renderWorkout(); r.sw = document.documentElement.scrollWidth <= innerWidth && document.querySelector('#wkbody').scrollWidth <= document.querySelector('#wkbody').clientWidth + 1; return r; }, wa);
      ok(Object.keys(wo).length >= 10 && Object.values(wo).every(Boolean), label + ': Aufwärmsätze anpassen, gilt fürs nächste Mal ' + JSON.stringify(wo));
      await p.locator('#wkbody .pill[data-act="wutoggle"]').click(); await p.waitForTimeout(150);
      ok(await p.evaluate(i => { const ex = S.active.exs[i], v0 = document.querySelector('#wusug' + i + ' [data-act="wuall"]').dataset.v; for (let k = 0; k < 4; k++) ACT.step({ dataset: { i: String(i), j: '0', d: '1', f: 'w' } });
        const b = document.querySelector('#wusug' + i + ' [data-act="wuall"]'); return !!b && b.dataset.v === warmupSets(ex).map(x => x.w + 'x' + x.r).join(',') && b.dataset.v !== v0; }, wa.i), label + ': Aufwärmen bereit: Zeile folgt dem Gewicht');
      await p.locator('#wkbody .wuline.sug [data-act="wuall"]').click(); await p.waitForTimeout(200);
      ok(await p.evaluate(o => { const ex = S.active.exs[o.i]; return wuList(ex).length === warmupSets(ex).length && wuDone(ex).every(Boolean) && doneCount(S.active) === o.d && vol(S.active) === o.v && !document.querySelector('#wkbody .wuline.sug') && JSON.parse(localStorage.getItem('kraftwerk.v1')).active.exs[o.i].wu.length === wuList(ex).length; }, wa), label + ': Aufwärmen bereit: Haken speichert alle, zählt nicht');
      ok(await p.evaluate(i => { const ex = S.active.exs[i]; ex.wu = []; KEPT.wuauto = false; renderWorkout(); const r = !document.querySelector('#wkbody .wuline.sug'); KEPT.wuauto = true; return r; }, wa.i), label + ': Aufwärmen bereit aus: keine Vorschlagszeile');
      await p.evaluate(o => { const ex = S.active.exs[o.i]; ex.wu = []; ex.rows.forEach((r, k) => { r.w = o.w0[k]; }); WK_FOCUS = null; persist(); renderWorkout(); }, wa); await p.waitForTimeout(150);
    }
    await p.evaluate(() => { BETA.length = 0; KEPT.wuauto = false; S.beta = {}; persist(); renderWorkout(); });
  }
  // Neu im Test «Coach im Training»: Sofort-Hilfe (Zustand danach vollständig zurücksetzen)
  if (await p.evaluate(() => 'coach' in KEPT)) {
    await p.evaluate(() => { window.__CS = JSON.stringify({ a: S.active, n: S.jarvisNotes }); window.__GS = ghSchedule; window.ghSchedule = () => {}; KEPT.coach = true; renderWorkout(); });
    await p.waitForTimeout(150);
    ok(await p.isVisible('#wkbody [data-act="coach"]'), label + ': Coach-Knopf an der Übung');
    await p.locator('#wkbody [data-act="coach"]').first().click(); await p.waitForTimeout(250);
    ok(await p.evaluate(() => document.querySelectorAll('#sheet .cq button').length >= 6), label + ': Coach zeigt die Fragen');
    await shot('5c-coach');
    // Coach A: eigene Frage sofort in Claude (vorausgefüllt + Zwischenablage), Notizen bleiben unverändert
    await p.locator('#sheet [data-act="cfrage"]').click(); await p.waitForTimeout(200);
    ok(await p.evaluate(() => !!document.querySelector('#sheet [data-act="cclaude"]') && !!document.querySelector('#sheet [data-act="jnsave"]')), label + ': Eigene Frage: In Claude fragen + An Jarvis');
    await shot('5c-coach-frage');
    // Coach B: Offline-Wissen beim Tippen
    const fq = await p.evaluate(() => { const t = document.querySelector('#jnin'); t.value = 'Wie lange Pause zwischen den Sätzen?'; t.dispatchEvent(new Event('input', { bubbles: true }));
      const a = [...document.querySelectorAll('#jnfaq .cfaq b')].map(b => b.textContent);
      t.value = 'Wie tief soll ich runter?'; t.dispatchEvent(new Event('input', { bubbles: true })); const b = document.querySelector('#jnfaq .cfaq b');
      t.value = 'xyz'; t.dispatchEvent(new Event('input', { bubbles: true })); const c = document.querySelectorAll('#jnfaq .cfaq').length;
      t.value = 'Wie lange Pause?'; t.dispatchEvent(new Event('input', { bubbles: true }));
      return { a: a[0], b: b && b.textContent, c, all: C_FAQ.every(f => f.a && f.ev && /^P\d+$/.test(f.q) && f.k.every(k => k === cNorm(k))) }; });
    ok(fq.a === 'Satzpause' && /tief/i.test(fq.b || '') && fq.c === 0 && fq.all, label + ': Offline-Wissen zur eigenen Frage ' + JSON.stringify(fq));
    await shot('5c-coach-wissen');
    await p.evaluate(() => { const t = document.querySelector('#jnin'); t.value = ''; t.dispatchEvent(new Event('input', { bubbles: true })); });
    const cq = await p.evaluate(() => { const r = {}, n0 = S.jarvisNotes.length, wo = window.open; let url = '', clip = '';
      window.open = u => { url = u; return {}; }; try { Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: t => { clip = t; return Promise.resolve(); } } }); } catch (e) {}
      ACT.cclaude(); r.empty = !!document.querySelector('#sheet [data-act="cclaude"]') && url === '';
      document.querySelector('#jnin').value = 'Wie tief runter & warum?'; ACT.cclaude(); window.open = wo;
      const q = decodeURIComponent((url.split('?q=')[1] || ''));
      r.url = url.startsWith('https://claude.ai/new?q=') && q.includes('Meine Frage: Wie tief runter & warum?') && q.includes('Übung: ' + S.active.exs[0].name);
      r.clip = clip === q; r.notes = S.jarvisNotes.length === n0; r.closed = !document.querySelector('#sheetbg.open'); return r; });
    ok(cq.empty && cq.url && cq.clip && cq.notes && cq.closed, label + ': Frage geht vorausgefüllt an Claude und in die Zwischenablage ' + JSON.stringify(cq));
    await p.locator('#wkbody [data-act="coach"]').first().click(); await p.waitForTimeout(250);
    const cr = await p.evaluate(() => {
      const A = S.active, i = A.exs.findIndex(e => e.repMin > 3 && gearOf(e) !== 'Körpergewicht'), r = {}; if (i < 0) return { skip: true }; const ex = A.exs[i];
      ex.rows.forEach(x => { x.w = 60; x.done = false; }); ex.rows[0].done = true; ex.rows[0].r = ex.repMin - 2;
      ACT.cschwer({ dataset: { i: String(i) } }); let bt = document.querySelector('#sheet [data-act="csetw"]'); r.schwer = bt ? num(bt.dataset.w) : -1;
      if (bt) bt.click(); r.set = ex.rows.slice(1).every(x => num(x.w) === r.schwer);
      ex.rows[0].r = ex.repMax + 3; ex.rows[0].w = 60; ACT.cleicht({ dataset: { i: String(i) } }); bt = document.querySelector('#sheet [data-act="csetw"]'); r.leicht = bt ? num(bt.dataset.w) : -1;
      ex.rows[0].r = ex.repMin; ex.rows[0].rir = 2; ACT.cleicht({ dataset: { i: String(i) } }); r.leichtHalten = !document.querySelector('#sheet [data-act="csetw"]');
      ex.rows[0].rir = 3; ACT.cleicht({ dataset: { i: String(i) } }); r.rir3 = !!document.querySelector('#sheet [data-act="csetw"]'); delete ex.rows[0].rir;
      ex.rows[0].r = ex.repMin - 1; ACT.cschwer({ dataset: { i: String(i) } }); r.halten = !document.querySelector('#sheet [data-act="csetw"]') && /halten/i.test(document.getElementById('sheet').textContent);
      ACT.cbesetzt({ dataset: { i: String(i) } }); r.alts = [...document.querySelectorAll('#sheet [data-act="cswap"]')].map(x => x.dataset.name);
      if (r.alts.length) { const n0 = A.exs.length, key0 = ex.key; document.querySelector('#sheet [data-act="cswap"]').click();
        r.swap = A.exs.length === n0 + 1 && A.exs[i].key === key0 && A.exs[i].rows.length === 1 && A.exs[i].rows[0].done && A.exs[i + 1].name === r.alts[0]; A.exs.splice(i + 1, 1); } else r.swap = true;
      ACT.czwickt({ dataset: { i: String(i) } }); r.zwickt = document.querySelectorAll('#sheet .cq button').length >= 2;
      ACT.csatz({ dataset: { i: String(i) } }); r.satz = !!document.querySelector('#sheet .cans .big');
      ex.rest = 45; ACT.cpause({ dataset: { i: String(i) } }); bt = document.querySelector('#sheet [data-act="crest"]'); if (bt) bt.click(); r.rest = ex.rest;
      const n0 = A.exs.length, nn = S.jarvisNotes.length, name = A.exs[A.exs.length - 1].name; ACT.cweg({ dataset: { i: String(A.exs.length - 1) } });
      r.weg = A.exs.length === n0 - 1 && S.jarvisNotes.length === nn + 1 && S.jarvisNotes[nn].text.includes(name);
      return r; });
    if (!cr.skip) {
    ok(cr.swap, label + ': Coach-Tausch behält erledigte Sätze');
    ok(cr.leichtHalten && cr.rir3, label + ': Coach «Zu leicht»: im Bereich halten, RIR 3 → rauf');
    ok(cr.schwer > 0 && cr.schwer < 60 && cr.schwer >= 54 && cr.set, label + ': Coach «Zu schwer» rechnet und setzt (' + cr.schwer + ' kg)');
    ok(cr.leicht > 60 && cr.leicht <= 66, label + ': Coach «Zu leicht» rechnet (' + cr.leicht + ' kg)');
    ok(cr.halten, label + ': Coach: 1 Wdh darunter → Gewicht halten');
    ok(cr.alts.every(n => !/hip thrust|kreuzheben|deadlift/i.test(n)), label + ': Coach-Alternativen ohne Tabu-Übungen');
    ok(cr.zwickt && cr.satz, label + ': Coach «Zwickt» und «Noch ein Satz?» antworten');
    ok(cr.rest === 90 || cr.rest === 150, label + ': Coach setzt die Pause (' + cr.rest + ' s)');
    ok(cr.weg, label + ': Coach «weglassen» entfernt die Übung und notiert es');
    }
    ok(await p.evaluate(() => { KEPT.coach = false; renderWorkout(); const r = !document.querySelector('#wkbody [data-act="coach"]') && (!EX_LIB[S.active.exs[0].key] || !!document.querySelector('#wkbody [data-act="exinfo"]')); S.beta = {}; return r; }), label + ': Coach aus → wie bisher (ⓘ)');
    await p.evaluate(() => { const o = JSON.parse(window.__CS); S.active = o.a; S.jarvisNotes = o.n; window.ghSchedule = window.__GS; KEPT.coach = false; persist(); closeSheet(); renderWorkout(); updateWk(); });
    await p.waitForTimeout(200);
  }
  const confirm = async () => {
    const rir = p.locator('#wk [data-act="rir"][data-v="2"]').first();
    if (await rir.count()) await rir.click();
    await p.locator('#wk [data-act="check"][aria-label$="bestätigen"]').first().click(); await p.waitForTimeout(150);
  };
  const ex0 = await p.evaluate(() => S.active.exs[0].name);
  const sets0 = await p.evaluate(() => S.active.exs[0].rows.length);
  await confirm();
  ok(await p.evaluate(() => S.active.exs[0].rows[0].done && S.active.exs[0].rows[0].rir === 2), label + ': Satz eingetragen (mit RIR)');
  ok(await p.evaluate(() => document.getElementById('rest').classList.contains('on')), label + ': Pause läuft als Leiste');
  await p.waitForTimeout(900);
  ok(await p.evaluate(() => { const r = document.getElementById('rest').getBoundingClientRect(); return Math.abs(r.bottom - innerHeight) < 14 && r.left < 1 && getComputedStyle(document.getElementById('wkdock')).display === 'none'; }), label + ': Pause-Leiste unten angedockt, ersetzt den unteren Knopf');
  await p.evaluate(() => { const b = document.getElementById('wkbody'); b.scrollTop = b.scrollHeight; }); await p.waitForTimeout(250);
  ok(await p.evaluate(() => { const d = document.getElementById('wkdock'), r = document.getElementById('rest').getBoundingClientRect(); return getComputedStyle(d).display !== 'none' && r.bottom <= d.getBoundingClientRect().top + 2; }), label + ': Tafel ausser Sicht → unterer Knopf bleibt, Leiste darüber');
  await p.evaluate(() => { const b = document.getElementById('wkbody'), ok = b.querySelector('.tf-ok'), rs = document.getElementById('rest'); b.scrollTop += ok.getBoundingClientRect().bottom - (innerHeight - rs.offsetHeight) + 30; }); await p.waitForTimeout(250);
  ok(await p.evaluate(() => { const d = document.getElementById('wkdock'), ok = document.querySelector('#wkbody .tf-ok').getBoundingClientRect(), r = document.getElementById('rest').getBoundingClientRect(); return getComputedStyle(d).display !== 'none' || ok.bottom <= r.top + 4; }), label + ': Tafel-Knopf hinter der Leiste → unterer Knopf sichtbar');
  ok(await p.evaluate(() => !!document.querySelector('#wkbody .row.just') && /gespeichert/.test(document.querySelector('#restsaved .ok').textContent)), label + ': gespeicherter Satz wird sichtbar bestätigt');
  await shot('5-training-pause');
  await p.click('#rest [data-act="restundo"]'); await p.waitForTimeout(150);
  ok(await p.evaluate(() => !S.active.exs[0].rows[0].done), label + ': Rückgängig öffnet den Satz wieder');
  await confirm();
  // Pausenton (simulierte Tonausgabe): angehaltene oder stehende Ausgabe nach dem Hintergrund → neu anstossen
  const pt = await p.evaluate(async () => { const keep = [window.AudioContext, window.webkitAudioContext, AC, S.sound, restState && { ...restState }], o = {}, made = [], wait = ms => new Promise(r => setTimeout(r, ms));
    class Fake { constructor() { this.state = Fake.st; this.t0 = performance.now(); this.stuck = Fake.stuck; this.n = 0; this.res = 0; this.destination = {}; made.push(this); }
      get currentTime() { return this.stuck || this.state !== 'running' ? 0 : (performance.now() - this.t0) / 1000; }
      async resume() { this.res++; if (!this.dead) this.state = 'running'; } async suspend() { if (!this.dead) this.state = 'suspended'; } async close() { this.state = 'closed'; }
      createDynamicsCompressor() { return { threshold: {}, ratio: {}, connect() {} }; }
      createGain() { return { gain: { setValueAtTime() {}, exponentialRampToValueAtTime() {} }, connect() {} }; }
      createOscillator() { const c = this; return { frequency: {}, connect() {}, start() { c.n++; }, stop() {} }; } }
    const end = async (ms = 1, w = 600) => { AC_BEEP = 0; restState = { end: Date.now() - ms, total: 60, label: 'T', fired: false }; tickRest(); await wait(w); };
    const hide = v => Object.defineProperty(document, 'hidden', { configurable: true, get: () => v });
    try { window.AudioContext = window.webkitAudioContext = Fake; S.sound = true; AC_STALE = false; AC = null; Fake.st = 'running'; Fake.stuck = false;
      unlockAudio(); await end(1, 50); const n = made[0].n; tapAudio(); await wait(500); tapAudio(); o.ok = made.length === 1 && n > 0 && made[0].n === n;
      made[0].state = 'interrupted'; unlockAudio(); await wait(20); o.inter = made[0].state === 'running';
      made[0].stuck = true; await end(1, 2300); o.drop = made[0].state === 'closed' && AC === null;
      AC_BEEP = 0; tapAudio(); o.neu = made.length === 2 && made[1].n === 0;
      AC_STALE = true; tapAudio(); o.fresh = made.length === 3 && !AC_STALE; tapAudio(); o.once = made.length === 3;
      hide(true); await end(1, 50); o.hid = made[2].n === 0 && !restState.fired; hide(false); tickRest(); o.back = made[2].n > 0;
      const k = made[2].n; await end(60000, 50); o.late = made[2].n === k;
      S.sound = false; await end(1, 50); o.off = made[2].n === k;
    } finally { delete document.hidden; [window.AudioContext, window.webkitAudioContext, AC, S.sound, restState] = keep; AC_STALE = false; AC_BEEP = 0; tickRest(); }
    return o; });
  ok(Object.keys(pt).length === 10 && Object.values(pt).every(Boolean), label + ': Pausenton kommt auch nach dem Hintergrund, nie doppelt oder zu spät ' + JSON.stringify(pt));
  await p.click('#rest [data-act="restskip"]'); await p.waitForTimeout(100);
  ok(await p.evaluate(() => !document.getElementById('rest').classList.contains('on')), label + ': Pause beenden');
  // Restliche Sätze der ersten Übung (bei Supersätzen auch die Partner-Übung)
  for (let n = 0; n < 12 && await p.evaluate(() => !S.active.exs[0].rows.every(r => r.done)); n++) { await confirm(); await p.evaluate(() => stopRest()); }
  ok(await p.evaluate(() => S.active.exs[0].rows.every(r => r.done)), label + `: alle ${sets0} Sätze von «${ex0}» abgehakt`);
  const nxt = await p.evaluate(() => { const a = activeSet(S.active); return a ? a.i : -1; });
  ok(nxt > 0, label + ': nächste Übung ist aktiv');
  // Aufwärmsatz über das Übungsmenü (zählt nicht als Satz)
  const dc0 = await p.evaluate(() => ({ d: doneCount(S.active), v: vol(S.active) }));
  await p.locator('#wk [data-act="exmenu"]').first().click(); await p.waitForTimeout(250);
  await p.locator('#sheet [data-act="wuedit"]').click(); await p.waitForTimeout(250);
  await p.fill('#wuw', '20'); await p.fill('#wur', '10');
  await p.locator('#sheet [data-act="wuadd"]').click(); await p.waitForTimeout(250);
  await shot('5b-aufwaermen');
  await p.locator('#sheet [data-act="closesheet"]').last().click(); await p.waitForTimeout(250);
  ok(await p.evaluate(() => JSON.stringify(S.active.exs[0].wu) === '[{"w":20,"r":10}]' && !!document.querySelector('#wkbody .wuline')), label + ': Aufwärmsatz gespeichert und angezeigt');
  ok(await p.evaluate(o => doneCount(S.active) === o.d && vol(S.active) === o.v, dc0), label + ': Aufwärmsatz zählt nicht für Sätze und Volumen');
  // Aufwärm-Vorschlag abhaken → Gewicht ändern → abwählen (Haken folgt den gespeicherten Sätzen)
  ok(await p.evaluate(() => { const A = S.active, i = A.exs.findIndex(e => warmupSets(e).length); if (i < 0) return true; const ex = A.exs[i];
    const before = JSON.stringify(ex.wu || []), d0 = wuDone(ex)[0], n0 = wuList(ex).length, tap = () => ACT.wucheck({ dataset: { i: String(i), j: '0' } });
    tap(); const flip1 = wuDone(ex)[0] === !d0 && wuList(ex).length === n0 + (d0 ? -1 : 1);
    tap(); const flip2 = wuDone(ex)[0] === d0 && wuList(ex).length === n0;
    const same = JSON.stringify(wuList(ex).slice().sort((a, b) => a.w - b.w || a.r - b.r)) === JSON.stringify(JSON.parse(before).sort((a, b) => a.w - b.w || a.r - b.r));
    renderWorkout(); return flip1 && flip2 && same; }), label + ': Aufwärm-Vorschlag abhaken und abwählen');
  // Abschluss (mit einer Neuerung im Test → Daumen-Rückmeldung)
  await p.evaluate(() => BETA.push({ id: 'testfunktion', name: 'Testfunktion', desc: 'Nur für den Test', since: ymd(new Date()) }));
  await p.locator('#wk [data-act="finish"]').first().click(); await p.waitForTimeout(200);
  await p.locator('[data-act="finishok"]').first().click(); await p.waitForTimeout(600);
  await shot('6-abschluss');
  ok(await p.evaluate(() => { const h = document.querySelector('#sheet.full .fin h1'); return !!h && h.textContent === S.workouts[S.workouts.length - 1].name; }), label + ': Abschluss-Screen mit Trainingsname');
  ok(await p.evaluate(() => { const f = document.querySelector('#sheet.full .fin .fv'), w = S.workouts[S.workouts.length - 1], kg = vol(w); return kg > 0 ? !!f && /bewegt/.test(f.textContent) : !f; }), label + ': Abschluss zeigt bewegtes Gewicht');
  ok(await p.evaluate(() => { const f = document.querySelector('#sheet.full .fin .fv'), w = S.workouts[S.workouts.length - 1], b = weightCompareObj(vol(w), w.id); if (!f || !b) return !b;
    const v = f.querySelector('.fvi'), r = v && v.getBoundingClientRect(); return !!v && v.querySelectorAll('svg').length === b.n && r.right <= innerWidth && v.getAttribute('aria-label').startsWith(b.n + ' ×'); }), label + ': Abschluss zeigt Vergleich als Bild (Anzahl stimmt, passt in die Breite)');
  ok(await p.evaluate(() => WEIGHT_OBJS.every(o => WOBJ_IC[o.ico]) && [4, 300, 9000, 60000, 180000 * 12].every(k => { const h = weightCompareImg(k, 'x'), n = (h.match(/<svg/g) || []).length; return n >= 1 && n <= 12; })), label + ': jedes Vergleichsobjekt hat ein Bild, höchstens 12');
  ok(await p.evaluate(() => [4, 25, 300, 1999, 9000, 16500, 24000, 60000].every(k => { const m = /etwa ([\d']+) (.+)\.$/.exec(weightCompare(k, 'x') || ''); if (!m) return false; const n = +m[1].replace(/'/g, ''), o = WEIGHT_OBJS.find(x => x.pl === m[2] || x.sg === m[2]); return o && n >= 1 && Math.abs(n * o.kg - k) / k <= .25; }) && weightCompare(2, 'x') === null), label + ': Gewichts-Vergleich liegt höchstens 25 % daneben');
  ok(await p.isVisible('[data-act="betafb"][data-v="1"]'), label + ': Abschluss fragt nach Neu im Test');
  await p.click('[data-act="betafb"][data-v="1"]'); await p.waitForTimeout(150);
  ok(await p.evaluate(() => S.fb.length === 1 && S.fb[0].id === 'testfunktion' && S.fb[0].v === 1 && S.fb[0].w === S.workouts[S.workouts.length - 1].id && JSON.parse(localStorage.getItem('kraftwerk.v1')).fb.length === 1), label + ': Daumen hoch wird gespeichert');
  await p.evaluate(() => { BETA.length = 0; closeSheet(); }); await p.waitForTimeout(150);
  ok(await p.evaluate(() => !document.getElementById('sheet').classList.contains('full')), label + ': Abschluss schliesst sauber');
  const after = await p.evaluate(() => ({ active: S.active, n: S.workouts.length, w: JSON.parse(localStorage.getItem('kraftwerk.v1')).workouts }));
  ok(!after.active && after.n === oldWorkouts.length + 1, label + ': Training abgeschlossen und gespeichert');
  ok(JSON.stringify(after.w[after.w.length - 1].exs[0].wu) === '[{"w":20,"r":10}]', label + ': Aufwärmsatz bleibt im gespeicherten Training');
  ok(JSON.stringify(after.w.slice(0, oldWorkouts.length)) === JSON.stringify(oldWorkouts), label + ': alle bisherigen Trainings unverändert');
  // Andere Schlüssel unverändert (ausser erwarteten)
  const snap2 = await p.evaluate(snapshot);
  const changed = Object.keys(before).filter(k => k !== 'kraftwerk.v1' && k !== 'kraftwerk.ghsync' && snap2[k] !== before[k]);
  ok(changed.length === 0, label + ': übrige gespeicherte Daten unverändert' + (changed.length ? ' (' + changed.join(', ') + ')' : ''));

  // Jarvis-Sync: Upload enthält alle Trainings
  await p.waitForTimeout(1500);
  if (!puts.length) await p.evaluate(() => ghPush(false));
  await p.waitForTimeout(300);
  let synced = null; try { synced = JSON.parse(Buffer.from(puts[puts.length - 1].content, 'base64').toString('utf8')); } catch (e) {}
  ok(synced && synced.data && synced.data.workouts.length === after.n, label + ': Jarvis-Sync überträgt alle Trainings');
  // Nutzungszähler (30.11.2026): echte Tipps zählen, reisen mit dem Sync, kaputte Werte fallen weg, zwei Geräte → Maximum
  await p.click('nav [data-tab="stats"]'); await p.click('nav [data-tab="today"]'); await p.waitForTimeout(2200);
  ok(await p.evaluate(() => S.use.n['tab.stats'] >= 1 && JSON.parse(localStorage.getItem('kraftwerk.v1')).use.n['tab.stats'] === S.use.n['tab.stats']), label + ': Nutzungszähler: Tab mit Ziel, gedrosselt gespeichert');
  ok(await p.evaluate(() => S.use.n.exmenu >= 1 && /^\d{4}-\d{2}-\d{2}$/.test(S.use.since) && JSON.parse(localStorage.getItem('kraftwerk.v1')).use.n.exmenu === S.use.n.exmenu), label + ': Nutzungszähler zählt Tipps und speichert');
  ok(synced && synced.data && synced.data.use && synced.data.use.n.exmenu >= 1, label + ': Nutzungszähler reist mit dem Jarvis-Sync');
  ok(await p.evaluate(() => { const u = normUse({ since: 'x', n: { exmenu: 3, 'B@d': 2, neg: -1, nan: 'a', big: 5e9 } }), m = mergeUse({ since: '2026-12-02', n: { a: 2, b: 5 } }, { since: '2026-11-30', n: { a: 4 } });
    return u.since === '' && JSON.stringify(u.n) === '{"exmenu":3,"big":1000000}' && m.since === '2026-11-30' && m.n.a === 4 && m.n.b === 5 && !Object.prototype.hasOwnProperty.call(normUse({ n: { constructor: 3 } }).n, 'constructor') && mergeUse({ n: {} }, { n: { tostring: 2 } }).n.tostring === 2 && Object.keys(normUse({ n: Object.fromEntries(Array.from({ length: 400 }, (_, i) => ['k' + i, 1])) }).n).length === 300 && normUse(null).since === '' && normUse([]).n && !Object.keys(normUse('x').n).length; }), label + ': Nutzungszähler prüft Werte, zwei Geräte → grösserer Zähler');

  // Backup: Export = Daten, alter Backup ohne neue Felder lädt weiterhin
  const bk = await p.evaluate(() => { ACT.export(); const t = document.getElementById('bk').value; closeSheet(); return t; });
  const bko = JSON.parse(bk);
  ok(bko.app === 'kraftwerk' && bko.data.workouts.length === after.n, label + ': Backup enthält alle Trainings');
  const oldBk = JSON.stringify({ app: 'kraftwerk', v: 1, data: { routines: bko.data.routines, schedules: bko.data.schedules, goal: 3, workouts: oldWorkouts.map(w => ({ ...w, exs: w.exs.map(e => ({ ...e, rows: e.rows.map(({ rir, ...r }) => r) })) })) } });
  await p.evaluate(t => { ACT.import(); document.getElementById('bkin').value = t; ACT.doimport(); }, oldBk);
  await p.waitForTimeout(300);
  ok(await p.evaluate(n => S.workouts.length === n && Array.isArray(S.routines), oldWorkouts.length), label + ': altes Backup (ohne neue Felder) lädt');
  ok(await p.evaluate(() => S.use && S.use.n.exmenu >= 1 && normUse(undefined).since === ''), label + ': altes Backup ohne Nutzungszähler lädt, bisherige Zähler bleiben');
  await p.evaluate(() => { ACT.tab({ dataset: { tab: 'stats' } }); ACT.tab({ dataset: { tab: 'today' } }); }); await p.waitForTimeout(200);

  ok(errs.length === 0, label + ': keine Konsolenfehler' + (errs.length ? ' → ' + errs.slice(0, 5).join(' | ') : ''));
  await ctx.close(); await b.close();
}

// Vorschau (/preview/): liest echte Daten, schreibt nie in die echten Schlüssel, kein Jarvis-Sync.
async function runPreview(browserType, bname) {
  const label = bname + ' Vorschau';
  console.log(label);
  const dir = fs.mkdtempSync(path.join(require('os').tmpdir(), 'kw-'));
  fs.mkdirSync(path.join(dir, 'preview'));
  fs.copyFileSync(HTML, path.join(dir, 'index.html'));
  fs.copyFileSync(HTML, path.join(dir, 'preview', 'index.html'));
  const b = await browserType.launch();
  const ctx = await b.newContext({ ...devices['iPhone 13'] });
  const p = await ctx.newPage(); p.setDefaultTimeout(5000);
  const errs = []; let puts = 0;
  p.on('pageerror', e => errs.push('PAGEERR ' + e.message));
  await p.route(/^https?:\/\//, r => { if (r.request().method() === 'PUT') puts++; return r.fulfill({ status: 404, body: '{}' }); });
  await p.goto('file://' + path.join(dir, 'index.html')); await p.waitForTimeout(300);
  await p.evaluate(seed); await p.reload(); await p.waitForTimeout(400);
  const real = await p.evaluate(snapshot);
  await p.goto('file://' + path.join(dir, 'preview', 'index.html')); await p.waitForTimeout(500);
  ok(await p.isVisible('#pvbar'), label + ': Hinweis «Vorschau» sichtbar');
  const n = JSON.parse(real['kraftwerk.v1']).workouts.length;
  ok(await p.evaluate(n => S.workouts.length === n, n), label + ': echte Daten werden gelesen');
  await p.locator('#main [data-act="start"]').first().click(); await p.waitForTimeout(300);
  await p.locator('#wk [data-act="check"][aria-label$="bestätigen"]').first().click(); await p.waitForTimeout(200);
  await p.evaluate(() => { stopRest(); ACT.finishok(); }); await p.waitForTimeout(500);
  await p.evaluate(() => ghPush(true)); await p.waitForTimeout(300);
  ok(await p.evaluate(n => S.workouts.length === n + 1, n), label + ': Training in der Vorschau gespeichert');
  const after = await p.evaluate(snapshot);
  const touched = Object.keys(real).filter(k => after[k] !== real[k]);
  ok(touched.length === 0, label + ': echte Schlüssel unverändert' + (touched.length ? ' (' + touched.join(', ') + ')' : ''));
  ok(Object.keys(after).some(k => k.startsWith('kraftwerk.preview:')), label + ': Änderungen im eigenen Namensraum');
  const fresh = Object.keys(after).filter(k => !(k in real) && !k.startsWith('kraftwerk.preview'));
  ok(fresh.length === 0, label + ': keine neuen echten Schlüssel' + (fresh.length ? ' (' + fresh.join(', ') + ')' : ''));
  ok(puts === 0, label + ': kein Jarvis-Sync aus der Vorschau');
  await p.goto('file://' + path.join(dir, 'index.html')); await p.waitForTimeout(400);
  ok(await p.evaluate(n => S.workouts.length === n && document.getElementById('pvbar').hidden, n), label + ': echte App unverändert, ohne Hinweis');
  ok(errs.length === 0, label + ': keine Konsolenfehler' + (errs.length ? ' → ' + errs.join(' | ') : ''));
  await ctx.close(); await b.close();
}

(async () => {
  syntaxCheck();
  const types = { chromium, webkit };
  for (const bn of BROWSERS) {
    if (!types[bn]) { ok(false, 'Unbekannter Browser ' + bn); continue; }
    try { await runPreview(types[bn], bn); } catch (e) { ok(false, `${bn} Vorschau: Abbruch – ${e.message.split('\n')[0]}`); }
    for (const dev of (process.env.DEVICES || 'iPhone 13,iPhone SE').split(',')) for (const scheme of ['light', 'dark']) {
      try { await runDevice(types[bn], bn, dev, scheme); } catch (e) { ok(false, `${bn} ${dev} ${scheme}: Abbruch – ${e.message.split('\n')[0]}`); }
    }
  }
  console.log(fails.length ? `\n${fails.length} Fehler` : '\nAlle Tests grün');
  process.exit(fails.length ? 1 : 0);
})();
