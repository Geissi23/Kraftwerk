// Coach-Mockups: echte App mit Testdaten, Mock-Inhalte mit den App-Klassen eingespielt.
const path = require('path');
const { chromium, devices } = require('playwright');
const { seed } = require('./seed.js');
const HTML = '/home/claude/Kraftwerk/index.html';
const OUT = process.argv[2] || '/tmp/claude-0/mock/out';
require('fs').mkdirSync(OUT, { recursive: true });

const CSS = `
.cq{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}
.cq button{min-height:64px;border-radius:12px;background:var(--s2);color:var(--fg);text-align:left;padding:10px 14px;display:flex;flex-direction:column;justify-content:center;gap:2px;font:600 15px var(--body,inherit)}
.cq button span{font-weight:400;font-size:12px;color:var(--mut)}
.cans{border-radius:16px;background:var(--s2);padding:16px;margin-top:12px;display:flex;flex-direction:column;gap:8px}
.cans .big{font-family:var(--disp);font-style:italic;font-stretch:80%;font-weight:800;font-size:36px;line-height:1}
.cans p{margin:0;font-size:14px;line-height:1.45}
.csrc{font-size:12px;color:var(--mut);display:flex;gap:6px;align-items:center;flex-wrap:wrap}
.ev{font-size:12px;font-weight:600;border:1px solid var(--s3);border-radius:6px;padding:1px 6px}
.amp{display:flex;flex-direction:column;gap:8px;margin-top:12px}
.amp div{display:flex;gap:12px;align-items:flex-start;border-radius:12px;background:var(--s2);padding:12px 14px;font-size:14px;line-height:1.4}
.amp b{display:block}
.dot{width:12px;height:12px;border-radius:50%;flex:none;margin-top:4px}
.cmsg{border-top:1px solid var(--s2);padding:14px 0;display:flex;flex-direction:column;gap:4px}
.cmsg .h{display:flex;justify-content:space-between;font-size:12px;color:var(--mut)}
.cmsg p{margin:0;font-size:14px;line-height:1.45}
.cmsg b{font-size:15px}
.coachbtn{width:auto!important;padding:0 12px!important;font:600 14px inherit;display:flex;gap:6px;align-items:center}
`;
const COACH_IC = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" style="width:18px;height:18px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round"><path d="M4 5h16v10H9l-5 4z"/><path d="M8 9h8M8 12h5"/></svg>';

async function main() {
  const b = await chromium.launch();
  for (const scheme of ['dark', 'light']) {
    const ctx = await b.newContext({ ...devices['iPhone 13'], colorScheme: scheme, deviceScaleFactor: 2 });
    const p = await ctx.newPage();
    await p.route(/^https?:\/\//, r => r.request().url().includes('fonts.g') ? r.continue() : r.abort());
    await p.goto('file://' + HTML); await p.waitForTimeout(300);
    await p.evaluate(seed); await p.reload(); await p.waitForTimeout(800);
    await p.addStyleTag({ content: CSS });
    const shot = async n => { await p.waitForTimeout(400); await p.screenshot({ path: path.join(OUT, `coach-${n}-${scheme === 'dark' ? 'dunkel' : 'hell'}.png`) }); };

    // 4) Übersicht mit Coach-Karte
    await p.evaluate(() => {
      const j = document.querySelector('.jmeint');
      const html = `<section class="jmeint" data-mock><span class="jb" aria-hidden="true">C</span><div><span class="lb">Coach · heute</span><p><b>Beine sind dran.</b> Seit 6 Tagen kein Unterkörper – diese Woche fehlen den Beinen noch 8 harte Sätze bis zum Richtwert.</p><span class="csrc"><span class="ev">stark</span>10–20 Sätze pro Muskel und Woche</span><div style="display:flex;gap:8px;margin-top:8px"><button class="btn sm" style="flex:1">Unterkörper starten</button><button class="btn sm ghost">Mehr</button></div></div></section>`;
      if (j) j.outerHTML = html; else document.querySelector('.tiles4').insertAdjacentHTML('afterend', html);
      document.querySelector('[data-mock]').scrollIntoView({ block: 'center' });
    });
    await shot('4-uebersicht');

    // 5) Coach-Seite
    await p.evaluate(() => {
      openSheet(`<h2>Coach</h2><div class="muted small" style="margin-bottom:4px">Jarvis wertet deine Trainings 3× täglich aus · Stand heute 13:34</div>
      <div class="cmsg"><div class="h"><span>Plan · heute</span><span class="ev">mittel</span></div><b>Schulterdrücken: 3 Trainings ohne Fortschritt</b><p>Nächstes Mal 10–12 statt 6–8 Wdh mit ca. 10 % weniger Gewicht. Schlaf war diese Woche gut – an der Erholung liegt es nicht.</p><span class="csrc">Plateau-Regel · Praxis-Konsens</span></div>
      <div class="cmsg"><div class="h"><span>Antwort auf deine Notiz · gestern</span><span class="ev">stark</span></div><b>«Reicht 1× Beine pro Woche?»</b><p>Fürs Wachstum zählt vor allem das Wochenvolumen, nicht die Anzahl Tage. 1× geht, wenn du dort auf 10+ harte Sätze kommst – heute sind es 6.</p><span class="csrc">Pelland 2024 · Meta-Regression, 67 Studien</span></div>
      <div class="cmsg"><div class="h"><span>Lob · Mo</span></div><b>Bankdrücken +5 kg in 4 Wochen</b><p>Genau so soll Progression aussehen. Weiter mit dem gleichen Schema.</p></div>
      <div class="btnrow" style="margin-top:8px"><button class="btn">Frage an den Coach</button></div>
      <div class="muted small" style="text-align:center;margin-top:8px">Antwort im nächsten Jarvis-Lauf (spätestens ~5 h)</div>`);
      document.getElementById('sheet').classList.add('full');
    });
    await shot('5-coach-seite');
    await p.evaluate(() => closeSheet()); await p.waitForTimeout(300);

    // Training starten
    await p.click('[data-tab="today"]').catch(() => {}); await p.waitForTimeout(200);
    await p.locator('#main [data-act="start"]').first().click(); await p.waitForTimeout(600);
    await p.evaluate(ic => {
      const t = document.querySelector('#wkbody .tools');
      const info = t.querySelector('[data-act="exinfo"]');
      const btn = `<button class="icon coachbtn" aria-label="Coach">${ic}Coach</button>`;
      if (info) info.outerHTML = btn; else t.insertAdjacentHTML('afterbegin', btn);
    }, COACH_IC);
    await p.evaluate(() => window.scrollTo(0, 0));
    await shot('0-training-knopf');

    // 1) Fragen
    await p.evaluate(() => openSheet(`<h2>Coach · Bankdrücken</h2><div class="muted small">Satz 2 von 4 · 70 kg × 8</div>
      <div class="cq">
        <button>Zu schwer<span>Gewicht anpassen</span></button>
        <button>Zu leicht<span>Gewicht anpassen</span></button>
        <button>Gerät besetzt<span>Alternative</span></button>
        <button>Zieht / tut weh<span>Was jetzt?</span></button>
        <button>Technik<span>3 Punkte</span></button>
        <button>Noch ein Satz?<span>Lohnt es sich</span></button>
      </div>
      <div class="cans" style="background:transparent;border:1px solid var(--s2)"><span class="csrc">Persönlich für diese Übung</span><p>Seit 3 Trainings 70 kg × 8 · 7 · 6 – nächstes Mal 10–12 Wdh probieren.</p></div>`));
    await shot('1-fragen');

    // 2) Antwort zu schwer
    await p.evaluate(() => openSheet(`<h2>Zu schwer</h2><div class="muted small">Bankdrücken · Satz 1: 70 kg × 4 (Ziel 6–8)</div>
      <div class="cans"><span class="eyebrow">Restliche Sätze</span><span class="big">65 KG</span><p>2 Wdh unter dem Bereich → rund 6 % leichter, damit du 6–8 nahe am Limit schaffst. Das Wachstum kommt von harten Sätzen, nicht vom höchsten Gewicht.</p><span class="csrc"><span class="ev">unsicher</span>Praxisregel 2–4 % pro Wdh · Nähe zum Versagen: mittel</span></div>
      <div class="btnrow"><button class="btn">Auf 65 kg setzen</button><button class="btn ghost">Lassen</button></div>`));
    await shot('2-zu-schwer');

    // 3) Antwort Schmerz
    await p.evaluate(() => openSheet(`<h2>Zieht / tut weh</h2><div class="muted small">Was spürst du?</div>
      <div class="amp">
        <div><span class="dot" style="background:#3DBE6B"></span><span><b>Brennen im Muskel, dumpf müde</b>Normal. Weiter wie geplant.</span></div>
        <div><span class="dot" style="background:#F2C230"></span><span><b>Leichtes Ziehen im Gelenk (≤ 3 von 10)</b>Gewicht runter, langsamer, schmerzfreier Bewegungsumfang. Wird es stärker → stopp.</span></div>
        <div><span class="dot" style="background:#E5484D"></span><span><b>Stechend, plötzlich, taub, ausstrahlend</b>Sofort aufhören, Übung heute weglassen. Ärztlich abklären lassen.</span></div>
        <div><span class="dot" style="background:#E5484D;box-shadow:0 0 0 3px rgba(229,72,77,.3)"></span><span><b>Brustschmerz, Atemnot, Schwindel, Herzrasen</b>Sofort aufhören · Notruf 144.</span></div>
      </div>
      <div class="btnrow" style="margin-top:12px"><button class="btn">Schonende Alternative zeigen</button></div>
      <div class="csrc" style="margin-top:8px"><span class="ev">mittel</span>Warnzeichen nach ACSM · Schmerz-Monitoring (übertragen) · kein Arzt-Ersatz</div>`));
    await shot('3-schmerz');
    await ctx.close();
  }
  await b.close();
}
main().catch(e => { console.error(e); process.exit(1); });
