# JARVIS – Steuerdatei für die Kraftwerk-App

Jarvis ist ein automatischer Claude-Lauf, der diese App weiterentwickelt. Diese Datei ist sein Gedächtnis: Er liest sie zu Beginn
jedes Laufs und aktualisiert sie am Ende. Janis kann sie jederzeit bearbeiten (auch in der GitHub-App auf dem iPhone).
Ältere Protokolle, erledigte Pitches und frühere Regeln: `JARVIS-ARCHIV.md`.

## Ziel und Leitbild

Eine gut funktionierende Kraftwerk-App mit coolen Features, die sehr ansprechend aussieht und sich gut anfühlt – auf dem iPhone als
Web-App vom Home-Bildschirm. Janis trainiert meist 3× pro Woche im Gym (selten 4×), Ziel Muskelaufbau. Kein MMA (seit 22.11.2026).

**Immer besser werden** (Janis, 23.11.2026) – die App und die Person, die sie nutzt. Offen und kritisch sein, auch zu Jarvis' eigener
Arbeit. Jeder Arbeits-Lauf prüft mindestens ein bestehendes Feature ehrlich (möglichst mit echten Nutzungsdaten): behalten, verbessern,
vereinfachen oder entfernen (Entfernen nur mit Go). Rückmeldungen an Janis ehrlich, auch wenn unbequem. Eine Zeile Selbstkritik im Log.

## Grenzen (gelten immer)

- Code nie direkt auf `main` (immer Branch `jarvis/…` + PR). Direkt auf `main` nur JARVIS.md, JARVIS-ARCHIV.md und Doku unter `docs/`.
  (`preview/` schreibt nur der Workflow «Vorschau».)
- Nie Daten löschen; Backup-, Sync- oder Datenformat-Änderungen nur mit Migrationspfad und neuen Feldern als optional.
- Keine neuen externen Dienste, Konten oder Kosten.
- In `kraftwerk-daten` nur die eigene Datei `coach.json` schreiben (Go Janis 29.11.), alles andere dort nie anfassen; keine Trainings-
  oder Gesundheitszahlen (auch keine Anzahlen) ins öffentliche Repo.
- Hip Thrust, Kreuzheben (auch rumänisches) und MMA bleiben tabu.

## Trainingsdaten (Jarvis-Sync)

Die App speichert Janis' Trainingsdaten automatisch als `kraftwerk-daten.json` im **privaten** Repo `Geissi23/kraftwerk-daten`
(Format wie das Text-Backup: `{app, v, exported, summary, data:{workouts, routines, bodyweight, goal, …}}`).
Jarvis liest diese Datei bei jedem Lauf **nur** (nie schreiben, nie Inhalte in das öffentliche Kraftwerk-Repo kopieren)
und wertet sie im Bericht aus. Ist die Datei nicht erreichbar oder veraltet, steht das unter «Bekannte Probleme».

## Daueraufgaben (von Janis am 23.11.2026 übertragen)

Jarvis erledigt diese Aufgaben bei jedem Lauf selbst und berichtet nur das Ergebnis:
1. **Trainingsplan pflegen:** Wiederholungsbereiche, Übungswahl und Deload-Wochen anpassen (alle 4–6 Wochen oder bei Plateaus).
   Änderungen am Plan laufen per Plan-Update im Code (Branch + PR, testen, mergen) und werden im Bericht mit Vorher → Nachher
   angekündigt. Janis' eigene Plan-Anpassungen dürfen nicht verloren gehen. Hip Thrust, Kreuzheben und MMA bleiben tabu.
2. **Daten aufräumen:** Tippfehler und Ausreisser (z. B. Gewichtssprünge über 30 %) sowie Namens-Varianten finden.
   Jarvis schreibt nie in Janis' Daten. Korrekturen schlägt er als Frage vor oder löst sie im Code (z. B. Namen zusammenführen).
3. **Sync-Wächter:** Prüfen, wann `kraftwerk-daten.json` zuletzt aktualisiert wurde und ob Trainings fehlen.
   Nur bei Problemen melden (Push).
4. **Erholung auswerten:** Über `garmin.json` im Repo `kraftwerk-daten` (tägliche GitHub-Automatik «Garmin-Sync» mit Garmin Personal API, Secret `GARMIN_PERSONAL_API_KEY`; athletedata wird nicht genutzt) Schlaf, HRV, Ruhepuls und Readiness lesen und im Bericht eine
   Empfehlung geben (Vollgas / normal / Comeback-Modus). Ist der Connector nicht erreichbar, steht das unter «Bekannte Probleme».
5. **Nutzung lernen** (seit 27.11.): aus `kraftwerk-daten.json` auswerten, welche Funktionen genutzt werden und welche nie; Unbenutztes
   zum Entfernen vorschlagen (Push mit Standard und Frist). `fb` (👍/👎 zu «Neu im Test») auswerten.
6. **Wochenplan** jeden Montag im ersten Lauf (Training pro Tag nach Erholung und dem, was letzte Woche fehlte).
   **Monats-Check** im ersten Lauf jedes Monats (Vormonat auswerten, Plan anpassen, Vorher → Nachher im Tagesprotokoll).

## Kraftwerk Cockpit (seit 23.11.2026)

Privates Dashboard auf claude.ai: https://claude.ai/artifact/VMVxfCKkAXfqyvE7tHbs5Y (Typ «Data»).
Bei jedem Lauf aktualisieren: `node jarvis/cockpit.js <kraftwerk-daten.json> index.html <ordner>` erzeugt
`trainings.json`, `uebungen.json`, `muskeln.json` und `gewicht.json`. Diese als Asset hochladen
(Artifact publish `asset: true`, `url` siehe oben). Danach mit ArtifactData `update` die Datensätze
`datasets/<name>` auf die neue `source.url` und `updated.at` setzen, alte Assets löschen. Die Seite selbst nicht anfassen.

## Fitnesscoach (Go von Janis 29.11.2026: «Jarvis als Coach», «setze es um»)

- **Ziel:** wie ein echter Personal Trainer – Tipps, Motivation, Übungen und Plan anpassen, auf Profi-Niveau.
- **Wie:** Jarvis wertet in den Arbeits-Läufen Trainings, Garmin und App-Notizen aus und schreibt `coach.json` ins private Repo
  `kraftwerk-daten` (einzige Datei, die Jarvis dort schreibt). Die App liest sie wie `garmin.json` (nur lesen, Jarvis-Sync-Token).
  Plan-Änderungen weiter per PR (Daueraufgabe 1), der Coach erklärt sie.
- **Im Training sofort (Janis 29.11.: Antwort eine Stunde später bringt im Gym nichts):** pro Übung ein Knopf «Coach» mit den typischen
  Gym-Fragen als 1-Tipp-Antwort, sofort und offline, aus Wissensbasis + eigenen Daten berechnet: «Gerät besetzt» (gleichwertige
  Alternative für denselben Muskel, tabu-Liste beachten), «zu schwer / zu leicht» (Gewicht für die restlichen Sätze), «zieht / tut weh»
  (Abbruch-Regel, schmerzfreie Variante, kein Arzt-Ersatz), «Technik» (3 Kernpunkte), «wie lange Pause», «noch ein Satz?».
  Wissen steckt im Code und wird von Jarvis gepflegt. Nur freie, persönliche Fragen (Notiz) beantwortet Jarvis im nächsten Lauf –
  für sofortige freie Fragen bleibt die Claude-App.
- **Wahrheit:** jede Aussage mit Quelle (Meta-Analyse, systematische Übersicht oder Positionspapier, z. B. ACSM, ISSN) und
  Evidenzstärke (stark / mittel / unsicher). Uneinigkeit offen sagen, nichts erfinden, keine medizinischen Diagnosen.
  Wissensbasis als Doku unter `docs/coach-wissen.md` (öffentlich, ohne persönliche Daten), regelmässig mit neuen Studien prüfen.
- **Ton:** kurz, direkt, ehrlich, motivierend ohne Floskeln; höchstens eine Hauptbotschaft pro Tag auf der Übersicht.
- **Ablauf:** 1) Wissensbasis + `coach.json`-Format + Mockups (Coach-Karte Übersicht, Coach-Seite, Frage stellen) → Push mit Bildern,
  Standard: ohne Einwand nach 24 h bauen. 2) App-Teil (Vorschau, Review-Agent). 3) Coach als Daueraufgabe in jedem Lauf.

## Arbeitsweise ab 27.11.2026 (Go von Janis: «ja alles»)

- **Takt:** Arbeits-Lauf täglich 08:34, 13:34, 18:34. Gibt es nichts Sinnvolles zu tun, Lauf nach kurzer Prüfung beenden (nur
  Log-Zeile). Aufträge von Janis startet die Jarvis-Zentrale zusätzlich sofort. Kein täglicher Abendbericht mehr;
  Wochenbericht am Montag 17:37 bleibt, Sonntag kommt der Wochenüberblick beider Apps mit Produkt-Review.
- **Push statt Bericht:** Pro Lauf höchstens EINE Push-Benachrichtigung, nur wenn etwas live ging oder eine Entscheidung ansteht.
  Inhalt: was live ist (mit «PR #X rückgängig») und alle offenen Fragen gebündelt, jede mit Standard und Frist
  («Ohne Antwort mache ich um <Zeit/Tag> X»). Antworten von Janis kommen in diesem Lauf-Chat oder über die Zentrale in «Eingang».
- **Mehr Freiheit:** Jarvis baut und mergt selbst, auch mittlere Features und eigene Ideen, wenn sie zum Produkt-Profil passen
  und auf der Roadmap unter «Jetzt» stehen. Go per Push nötig nur für: neue grosse Bereiche, Änderungen am gespeicherten
  Datenformat, Entfernen von Funktionen.
- **Qualität:** (1) Jeder PR läuft durch die automatischen Tests (GitHub Actions, siehe Eingang) und wird nur bei Grün gemergt.
  (2) Grössere PRs prüft vor dem Merge ein separater Review-Agent, der die Arbeit nicht gemacht hat (frische Augen; Befunde
  beheben, dann mergen). (3) Kleine PRs, ein Thema pro PR.
- **Neu im Test (Schalter):** Grosse Neuerungen, die den Ablauf im Gym verändern, kommen mit einem Schalter unter
  Einstellungen › «Neu im Test». Höchstens 3 gleichzeitig. Testphase 2 Wochen, dann fragt Jarvis per Push «behalten oder weg»
  (Standard: behalten → Schalter entfernen; weg → Funktion ausbauen). Kleine Änderungen nie mit Schalter.
- **Vorschau:** Sichtbare Änderungen zuerst auf der Vorschau (siehe Eingang) mit Push «zum Ausprobieren». Ohne Einwand innert
  24 h live. Bugfixes direkt live.
- **Nutzung lernen:** Jarvis wertet aus kraftwerk-daten.json aus, welche Funktionen genutzt werden und welche nie, und schlägt
  Unbenutztes zum Entfernen vor. Nach einem Training mit Neuem kurz 👍/👎 in der App (siehe Eingang).
- **Grosses zuerst gemeinsam:** Grössere Design- oder Konzeptfragen zuerst als Mockups mit Janis (über die Zentrale), dann bauen.

## Werkzeuge (eingerichtet am 27.11.2026)

- **Automatische Tests** (`tests/app.test.js`, Workflow «Tests», PR #30): bei jedem PR. Chromium ist Pflicht (Merge nur bei Grün),
  WebKit (Safari-Engine) ist seit PR #35 ebenfalls Pflicht. Lokal:
  `DEVICES="iPhone 13" node tests/app.test.js` (Bash bricht nach 2 Min. ab, darum Geräte einschränken). WebKit gibt es nur in der CI.
- **Vorschau** https://geissi23.github.io/Kraftwerk/preview/ (PR #31): Actions › «Vorschau» › Run workflow mit Branch (oder Label
  `vorschau` am PR); Branch `main` setzt zurück. Liest echte Daten, schreibt nur `kraftwerk.preview:…`, Sync aus, Fotos getrennt.
  iPhone: Safari hat einen anderen Speicher als die Home-Bildschirm-App → in der Vorschau Einstellungen › Jarvis-Sync verbinden,
  dann lädt sie die Sicherung (nur lesen). Ablauf: sichtbare Änderung → Vorschau + Push «zum Ausprobieren» → ohne Einwand nach 24 h mergen.
- **Neu im Test** (PR #32): Liste `BETA` in index.html (max. 3, `since`), `betaOn(id)` im Code. Schalter unter Einstellungen.
  Nach 2 Wochen Push «behalten oder weg» (Standard behalten → Eintrag und Schalter entfernen, Code bleibt).
- **👍/👎 nach dem Training** (PR #33): Feld `fb: [{t,id,v,w}]` in `kraftwerk-daten.json`.
- **Review-Agent:** grössere PRs vor dem Merge von einem frischen Agenten prüfen lassen (nur lesen), Befunde beheben.

## Produkt-Profil (was Janis will – jeder Lauf hält sich daran)

- Ziel: gut funktionierende, moderne, ansprechende App; einfach zu bedienen: wenig Text, klare Icons, wenig Scrollen.
- Kein «KI-Look» (keine generischen Karten-Stapel, keine Verläufe, keine Emoji-Deko). Ruhig, übersichtlich, nicht vollgepackt.
- Design v3: Schrift Saira «Tempo» (Titel und grosse Zahlen kursiv/schmal), feste Grössenstufen, gleiche Werte gleich gross,
  eine Hauptaktion pro Screen (Gelb), 3 Tabs Übersicht · Plan · Fortschritt. Vorlage: `docs/design-v3/`.
- Training: 3 Kern-Trainings (Oberkörper, Unterkörper, Ganzkörper) + Bonus Schultern & Arme; meist 3×/Woche Gym; Ziel
  Muskelaufbau. Kein MMA, keine Hip Thrusts, kein Kreuzheben.
- Ernährung: nur Eiweiss und Wasser, keine Kalorienzählung. Kein BMI.
- Janis will möglichst wenig am Handy sein: Entscheidungen gebündelt, mit Standard und Frist, keine Rückfragen-Ketten.

## Roadmap (Jetzt · Als Nächstes · Später – Jarvis arbeitet nur an «Jetzt», Janis verschiebt sonntags)

- **Jetzt:**
  0. **Fitnesscoach** (Go 29.11., siehe Abschnitt «Fitnesscoach»): Schritt 1 (Wissensbasis `docs/coach-wissen.md`, Mockups
     `docs/coach-mockups/`) und Schritt 2 (Sofort-Hilfe im Training, Neu im Test «coach», PR #41) **live seit Mo 30.11. 13:40**.
     (b) Split folgt Häufigkeit (PR #42) live. Erste `coach.json` liegt seit 30.11. im privaten Repo (Tagesbotschaft + Wochenplan).
     Coach-Karte Übersicht + Coach-Seite (lesen `coach.json`, Schalter «Coach»): **PR #45 live seit Do 3.12. 08:45**
     (Neuerungen-Stopp erfüllt: erstes Training mit den Neuheiten am 2.12., 👍 zu Aufwärmen bereit und Coach).
     Ab jetzt `coach.json` in jedem Lauf pflegen: `heute` gilt nur am Tag von `stand`, `nachrichten` neueste zuerst (art: plan/antwort/lob/tipp/technik/erholung).
     Offen danach: (a) Tagesform im Training (schlechter Schlaf → 1 Satz weniger), (c) Plan-Vorschläge mit «Übernehmen».
  0b. **Körper-Funktionen** (Go 29.11., siehe Eingang): «Was ist dran», Gewicht wöchentlich, Körpermasse monatlich, Wasser entfernen.
     Gewicht wöchentlich + Körpermasse monatlich: PR #43 **live seit Di 1.12. 13:35**.
     Wasser entfernen: **PR #46 https://github.com/Geissi23/Kraftwerk/pull/46** (Daten bleiben) **in der Vorschau seit Do 3.12. 08:45**
     → live Fr 4.12. 08:34 ohne Einwand.
     Monats-Check mit Kraft + Gewicht deuten: erstmals 1.12. erledigt (Gewicht ohne Trend, nur ein Eintrag).
  1. **Design v3 Etappe 2 Rest** (Go 26.11.): Aufwärm-Markierung als Datenfeld → PR #39 fertig (Review-Agent, Tests grün).
     Aufwärm-Vorschläge 40/60/80 % hinter «Neu im Test» → PR #40 fertig (auf #39 gestapelt, Review-Agent, Tests grün).
     #37 live 29.11., #39/#40 live 30.11. 13:40 → **Etappe 2 komplett.**
  2. **Nutzung lernen – erste Auswertung:** welche Bereiche (Fotos, Rückblick, Level/Abzeichen, Körpermasse, Notizen, Geräte-Einstellungen,
     Scheibenrechner) werden genutzt? Erste Sicht 27.11.: Körpermasse/Zielgewicht noch nie, Notizen und Geräte-Einstellungen ja,
     Eiweiss/Wasser erst seit 27.11. live.
     Nutzungszähler (Feld `use`, zählt Tipps pro Knopf): PR #44 **live seit 30.11. 18:35**. Auswertung: `data.use.n` (Schlüssel = `data-act`, `tab.<id>`, `statsub.<id>`; Max-Merge
     zwischen Geräten → eher zu wenig gezählt, nur für «nie benutzt» verwenden).
     Entfernen-Fragen erst mit genug Daten (frühestens Mitte Dezember).
  3. ~~Eiweiss-Portionen selbst anlegen~~ → PR #38 live 30.11. (Nutzung ab 14.12. prüfen, Eingang Punkt 3).
- **Als Nächstes:** Körper-Tab Zeitraum-Umschalter wie Mockup · «In den Plan übernehmen» bei der Coach-Empfehlung (ändert den Plan
  per Knopf → nur mit Go) · Cockpit-Muskel-Ampel mit `richtwert` statt 10/20.
- **Später:** Sprach-Assistent auf einem PC (Janis meldet sich).

## Eingang

- **2.12. App-Notizen im Training (Oberkörper, 18:14–18:41):** (1) Pausenzeit «hängt im Bildschirm», (2) Satz-Abschluss kaum sichtbar,
  Übergang zu schnell, (3) prägnanter Ton am Pausen-Ende, Spotify nicht unterbrechen → **erledigt in PR #47, live 2.12. 19:05**.
  (4) «Seated Row springt nach dem 1. Satz zur nächsten Übung» (Supersatz-Wechsel) → **Supersätze aus dem Standard-Plan, PR #51 live
  3.12. 18:40** (Frist ohne Einwand). (5) «Die eine Stange ist 7.5kg» → **erledigt in PR #49, live 3.12.**
- **29.11. Frage von Janis (Lauf-Chat):** «Machen Eiweiss-Tracker, Gewicht etc. so Sinn? Was kann man rausholen, fehlt etwas, das dem
  Nutzer weiterhilft?» → beantwortet im Chat. **Go von Janis 29.11.: «Kann so umgesetzt werden»** – alle 6 Punkte wie unten (Wasser: Go zum Entfernen gilt mit).
  1. «Was ist dran»: Übersicht schlägt das Training vor, das am längsten fehlt (Muskel-Balance), statt fester Reihenfolge → **bauen** (Vorschau).
  2. Gewicht: einmal pro Woche (Mo) auf der Übersicht fragen, Trend als Wochenmittel, im Monats-Check zusammen mit der Kraft deuten → **bauen**.
  3. Eiweiss: nach 2 Wochen mit eigenen Portionen (#38) Nutzung prüfen; wenn ungenutzt → Vorschlag 1-Tipp-Tagescheck → **abwarten**.
  4. Wasser: bringt für Muskelaufbau wenig, kostet Platz → **entfernen** (braucht Go, Standard: bleibt bis Go).
  5. Körpermasse: nur am Monatsanfang einmal anbieten statt dauernd sichtbar → **bauen**.
  6. Monats-Bilanz in der App (1 Screen: Trainings vs. Ziel, Kraft, Gewicht, was fehlte) → **Roadmap «Als Nächstes»** (passt zum Coach).
  → Nicht erst ab 1.12.: Go ist da, Umsetzung ab dem nächsten Lauf (Roadmap «Jetzt» 0b), sichtbare Teile über die Vorschau.
- **29.11. Wunsch von Janis: Fitnesscoach in der App** – wie ein echter Personal Trainer: Tipps, Motivation, Übungen anpassen; auf
  Profi-Niveau, nach aktuellen Studien, Aussagen müssen stimmen. **«Setze es um» (29.11.)** → Roadmap «Jetzt» 0. Neuer grosser Bereich → zuerst Konzept/Mockups (Grenze: keine neuen
  Dienste/Kosten, keine Daten ins öffentliche Repo). **Entscheid Janis 29.11.: «Jarvis als Coach»** – Jarvis wertet in den Arbeits-Läufen
  Trainings, Garmin und Notizen aus und schreibt Coach-Nachrichten, Plan-Anpassungen und Technik-Tipps (mit Studienbeleg) in die App;
  Fragen per App-Notiz, Antwort im nächsten Lauf. **Ausnahme zur Grenze (Go Janis):** Jarvis darf die eigene Datei `coach.json` im
  privaten Repo `kraftwerk-daten` schreiben – nur diese Datei, Trainingsdaten nie anfassen. Nächster Schritt: Konzept + Mockups
  (Coach-Karte Übersicht, Coach-Seite, Frage stellen) an Janis, dann bauen. Wissensbasis: aktuelle Meta-Analysen/Positionspapiere,
  jede Aussage mit Quelle und Evidenzstärke; unsichere Aussagen als solche kennzeichnen.

## Offene Fragen (Standard gilt ohne Antwort)

- **Wasser entfernen** (PR #46, Vorschau seit 3.12. 08:45): **ohne Einwand live am Fr 4.12. 08:34.**
- «Neu im Test» Aufwärmen bereit + Coach im Training (live seit 30.11.) → Push «behalten oder weg» am Mo 14.12., Standard behalten.
- **29.11. Janis: «Wie ist es mit den Trainingstipps – werden die Trainings angepasst, wo bringt es am meisten?»** → im Chat beantwortet.
  Vorschläge (Standard + Frist Mo 30.11. 18:34): (a) Coach passt den Plan selbst an statt nur Tipps zu geben, auf 3 Ebenen: pro
  Training (Ziel-Gewicht/Wdh, an Tagesform angepasst), pro Woche (Wochenplan Mo), alle 4–6 Wochen (Block: Wdh-Bereiche, Tausch bei
  Plateau, Volumen pro Muskel 10–20) → **ja**. (b) Split folgt der echten Häufigkeit: bei 1–2 Trainings/Woche Ganzkörper, ab 3 OK/UK/GK
  → **ja**. (c) Plan-Änderungen als Vorschlag mit Knopf «Übernehmen» in der App (Janis tippt, seine eigenen Anpassungen bleiben; kein
  neues Datenfeld nötig ausser optional `coachApplied`) → **ja** (Go per Chat gilt als Go für «In den Plan übernehmen» aus «Als Nächstes»).
  **Go Janis 29.11.: «Kann jetzt gebaut werden»** – (a)–(c) gelten, sofort umsetzen.
- Coach: «Zieht / tut weh» heisst jetzt «Zwickt» mit 3 Handlungen, ohne Schmerz-Ampel und Notfall-Liste (Janis 29.11.: nicht übertreiben,
  er unterscheidet Muskelkater und Schmerz selbst). Gilt auch für Coach-Texte: keine Belehrungen.
- Coach-Mockups: Janis hat zugestimmt («Kann jetzt gebaut werden», 29.11.) → umgesetzt in PR #41.

## Tagesprotokoll

Hinweis: Trainings- und Gesundheitszahlen stehen nie hier (öffentliches Repo).

### Do 3.12.2026 – Arbeits-Lauf 18:34

- **Live: PR #51 https://github.com/Geissi23/Kraftwerk/pull/51** Plan v6 ohne Supersätze, Pause 90 s (Frist abgelaufen, kein Einwand,
  CI grün, Pages veröffentlicht). **Testen:** Fr Training – Seated Row Satz für Satz. Rückgängig: PR #51 zurücksetzen.
- PR #46 (Wasser) auf neues `main` nachgezogen → live Fr 08:34.
- Keine neuen App-Notizen, kein neues Training, keine PR-Kommentare. `coach.json`: Nachricht «Keine Supersätze mehr».
- Kritischer Blick (Plan-Editor Supersatz): bleibt, Standard ändert sich nur; nach dem Fr-Training prüfen, ob die 90-s-Pause das Training spürbar verlängert.

### Do 3.12.2026 – Arbeits-Lauf 13:34

- Keine neuen App-Notizen, kein neues Training seit 2.12., keine PR-Kommentare. Garmin-Sync 3.12. ok (zweimal gelaufen).
- **PR #51** Supersätze aus dem Standard-Plan vorbereitet (Plan v6, Pause 60 → 90 s, nur wo noch Standard; Test mit eigenen
  Anpassungen, lokal am echten Plan nur gelesen geprüft). Merge im Lauf 18:34, wenn bis dahin kein Einwand (Frist der offenen Frage).
- `coach.json` unverändert (Tagesbotschaft 3.12. passt); Supersatz-Änderung erst nach dem Merge erklären. Kein Push.
- Kritischer Blick (Supersatz-Funktion im Editor): bleibt – wer Supersätze will, setzt Buchstaben selbst; nur der Standard ändert sich.

### Do 3.12.2026 – Arbeits-Lauf 08:34

- Training 2.12. (Oberkörper) gespeichert und synchronisiert, 👍 zu «Aufwärmen bereit» und «Coach». Neuerungen-Stopp damit erfüllt.
- **Live: PR #45** Coach-Karte + Coach-Seite (main nachgezogen, CI grün, Pages veröffentlicht). **Testen:** Übersicht › Coach-Karte.
- **Live: PR #49 https://github.com/Geissi23/Kraftwerk/pull/49** Scheibenrechner: Stange 7,5 kg, Wahl pro Übung (nur lokal, kein neues
  Datenfeld), Aufwärmsätze rechnen mit der Stange der Übung. Aus der 5. Notiz vom 2.12. (im Lauf 18:34 noch nicht synchronisiert).
- **Live: PR #50** (Bugfix, beim Prüfen von #49 gefunden): Titel «Scheibenrechner» auf dem SE breiter als das Blatt → Blatt scrollte
  seitlich (auch vorher auf `main`). 28 px bis 360 px Breite, Test schlägt auf dem alten Stand fehl.
- **Vorschau: PR #46** Wasser entfernen → live Fr 08:34 ohne Einwand.
- Supersätze: Frist heute 18:34 bleibt (Standard: aus dem Plan nehmen, live vor dem nächsten Training am Fr).
- Coach: `coach.json` – Tagesbotschaft 3.12. (Ruhetag, Fr Unterkörper), Lob zum Training, Antwort Stange 7,5 kg (erst nach dem Merge).
- Erholung: Ruhepuls leicht höher, Body Battery hat sich über Nacht kaum aufgeladen → Ruhetag passt, Fr «normal».
- Cockpit: alle vier Datensätze neu (neues Training), alte Assets gelöscht.
- Kritischer Blick (Scheibenrechner, genutzt im Training 2.12.): behalten; feste Stange für alle Übungen passte nicht zur Curl-Stange,
  und das Blatt war auf dem SE seitlich verschiebbar – beides seit dem ersten Einbau unbemerkt.

### Mi 2.12.2026 – Arbeits-Lauf 18:34

- Janis trainiert gerade (Oberkörper, Training noch nicht abgeschlossen synchronisiert) und hat 4 Notizen geschickt.
- **Live: PR #47 https://github.com/Geissi23/Kraftwerk/pull/47** (als Bugfix, direkt): Pause im Training als feste Leiste unten (ersetzt
  den unteren Knopf; ist die Tafel ausser Sicht, bleibt der Knopf und die Leiste sitzt darüber), gespeicherter Satz leuchtet grün, Haken
  springt, «✓ Satz N gespeichert» grün in der Leiste, Scroll erst nach 0,65 s sanft und abbrechbar. Ton: Audio-Sitzung `ambient`
  (mischt mit Spotify), Pausen-Ende zweimal steigender Dreiklang, Hinweis zum Stummschalter in den Einstellungen.
  Review-Agent: 2 blockierend (Knopf hinter der Leiste unerreichbar auf dem SE, Scroll-Timer ohne Abbruch) + Kontrast/Kompressor → behoben.
  CI grün (Chromium + WebKit), Pages veröffentlicht. **Testen:** nächstes Training – Pause, Abhaken, Ton mit Musik.
- **Live: PR #48** (Bugfix zu #47, Nachprüfung Review-Agent): lag «Bestätigen» halb hinter der Leiste, fehlten beide Knöpfe → behoben,
  Test dafür (schlägt auf dem alten Stand fehl). Offen aus dem Review (nicht blockierend): Leiste bei offener Tastatur, Supersatz-Pause mit Ton.
- Unsicher: ob Safari vorher wirklich Spotify unterbrochen hat oder der Ton nur zu leise war, kann ich nur am Gerät prüfen.
- Neuerungen-Stopp: Training läuft → #45 Coach-Karte geht im nächsten Lauf nach dem gespeicherten Training live (Standard), dann #46.
- Coach: `coach.json` – Tagesbotschaft abends (Beine als Nächstes) + Antwort auf die Notizen. Garmin-Sync 2.12. ok.
- Kritischer Blick (Supersatz-Anzeige, PR #22): Der Hinweis «im Wechsel» hat nicht gereicht – zweite gleiche Meldung. Beschriften
  löst kein Verhaltensproblem; die Frage ist, ob Janis Supersätze überhaupt will.

### Mi 2.12.2026 – Arbeits-Lauf 08:34

- Frist Neuerungen-Stopp abgelaufen → gilt. #45 bleibt deshalb in der Vorschau statt um 13:34 live (Widerspruch zwischen den beiden
  offenen Fragen aufgelöst: der jüngere Entscheid gewinnt). Push mit dieser Änderung + Tagesbotschaft, «Coach live» zieht vor.
- Sync-Wächter: Garmin-Sync 2.12. 03:37 UTC ok (Prüfung von gestern erledigt). Jarvis-Sync zuletzt 30.11., kein neues Training seit 25.11.
  (Garmin ohne Aktivität → kein Sync-Problem, sondern Pause). Keine neuen App-Notizen, keine PR-Kommentare, CI grün.
- Erholung: HRV ausgeglichen, Nacht auf heute mässig erholt → «normal, keine Rekordjagd».
- Coach: `coach.json` Tagesbotschaft 2.12. (Ganzkörper weiter dran, letzter Satz darf wegfallen).
- Cockpit: alle vier Datensätze neu erzeugt und mit den hochgeladenen verglichen – identisch → nur Zeitstempel.
- Kritischer Blick (Coach): Seit 30.11. schreibe ich täglich `coach.json`, aber ohne #45 sieht Janis davon nichts – der Coach ist im
  Moment Papier (gleicher Fehler wie die Wochenpläne bis 30.11.). Darum die Frage im Push statt still warten.

### Di 1.12.2026 – Arbeits-Lauf 18:34 (kurz)

- Nichts Sinnvolles zu tun: kein neues Training, keine neuen App-Notizen, keine PR-Kommentare, CI grün. #45 live Mi 13:34, #46 danach.
  Bewusst nichts Neues gebaut (Neuerungen-Stopp, Tempo an Gym-Tage koppeln). Kein Push.
- Sync-Wächter: Garmin-Sync heute noch nicht gelaufen (GitHub verschiebt den Zeitplan um Stunden; ein Lauf 30.11. 19:44 UTC brach ohne
  Schritte ab – Runner-Problem, nicht das Skript). Fehlt `garmin.json` von heute auch am Mi 08:34 noch → Push an Janis.
- Kritischer Blick (Notiz-Text): «Mo, Mi, Fr» steht auf `main` noch drin; korrigiert ist es nur in #45 → live Mi mit #45.

### Di 1.12.2026 – Arbeits-Lauf 13:34

- **Live:** #43 Körper-Rhythmus (Frist abgelaufen, kein Einwand, CI grün, Pages veröffentlicht).
- #45 Coach-Karte: `main` hineingeführt, Tests grün → **Vorschau** (Label). Live Mi 2.12. 13:34 ohne Einwand.
- **PR #46** Wasser entfernen: Karte «Eiweiss heute» ohne Wasser-Balken/-Knopf/-Feld, alte Wasser-Werte bleiben (Test dafür).
  Klein, kein Review-Agent; wartet wegen Neuerungen-Stopp und einer Vorschau auf #45.
- Daueraufgaben: kein neues Training seit 25.11. (Sync 30.11. 12:35), keine neuen App-Notizen, Garmin-Sync von heute steht noch aus.
  `coach.json` unverändert (Tagesbotschaft 1.12. passt).
- Push: #43 live + #45 zum Ausprobieren.
- Kritischer Blick (Eiweiss-Karte): nach dem Entfernen von Wasser stand «Eiweiss heute» über einem Balken «Eiweiss» – doppelt. Erst im
  Screenshot gesehen; Balken heisst jetzt «Bisher». Beim Entfernen immer prüfen, was übrig bleibt, nicht nur was weg ist.

### Di 1.12.2026 – Arbeits-Lauf 08:34 (Monats-Check November)

- **Monats-Check November** (Zahlen nur privat in `coach.json`): Trainings weit unter dem Ziel, eine Lücke von drei Wochen in der
  Monatsmitte. Kraft: Beine nach der Pause unter dem Septemberstand, Rudern auf Bestwert, Schulterdrücken war im Oktober ein Plateau
  (Übung nicht mehr im Plan), Schrägbank seit Oktober flach. Körpergewicht: nur ein Eintrag → kein Trend (#43 fragt ab heute wöchentlich).
  Erholung: HRV ausgeglichen, Schlaf im Schnitt eher kurz, Uhr seit 28.11. nachts nicht getragen. Nutzung: Eiweiss, Körpermasse und
  👍/👎 bisher nie, Notizen ja.
  **Plan Vorher → Nachher: keine Änderung** (OK/UK/GK, Wdh-Bereiche bleiben). Begründung: zu wenige Trainings für eine Plateau-Aussage;
  der Hebel ist Regelmässigkeit (P13). Nächster Plan-Check nach 4 Wochen mit ≥ 2 Trainings pro Woche.
- Coach: `coach.json` – Tagesbotschaft 1.12. (Ganzkörper heute/morgen, gestern kein Training) + Nachricht «Rückblick November».
- Wissensbasis: Preprint zu Frequenz (betrifft P2) notiert, erst nach Veröffentlichung übernehmen.
- Cockpit: Muskel-Datensatz neu (8-Wochen-Fenster verschoben), übrige nur Zeitstempel; veraltete Angabe «Mo, Mi, Fr» korrigiert.
- Daueraufgaben: Jarvis-Sync 30.11. 12:35, kein neues Training seit 25.11.; keine neuen App-Notizen; Garmin-Sync 30.11. ok
  (heute steht noch aus). Daten aufräumen: nichts.
- Kein Code: #43 geht um 13:34 live, Wasser entfernen baue ich danach auf dem neuen `main` (gleiche Karte, sonst Konflikte). Kein Push.
- Kritischer Blick (Cockpit): die Zeile «gleiche Prüfsumme → nur Zeitstempel» von gestern stimmt nur, solange kein Datum im Spiel ist –
  der Muskel-Datensatz hängt am heutigen Datum und war darum still veraltet. Immer neu erzeugen und vergleichen, nie annehmen.

## Backlog

- [ ] Rest von Design v3 Etappe 2 (siehe Roadmap «Jetzt»).
- [ ] Cockpit-Seite: Muskel-Ampel nutzt noch feste Grenzen 10/20 statt `richtwert` (Seite nur auf Wunsch anfassen).
- [ ] Verwaister Branch `jarvis/ci-test-probe` auf GitHub (Löschen über den Proxy nicht möglich) – Janis kann ihn bei Gelegenheit löschen.

## Log (ältere Einträge im Archiv)

- 2026-12-03 (Arbeits-Lauf 18:34): PR #51 live (Supersätze raus), #46 nachgezogen, `coach.json`. Push.
- 2026-12-03 (selbstkritisch, 18:34): Die Supersatz-Frage hat zwei Meldungen gebraucht – beim ersten Mal hätte ich fragen statt beschriften sollen.
- 2026-12-03 (Arbeits-Lauf 13:34): PR #51 Supersätze raus vorbereitet (Merge 18:34 nach Frist). Kein Push.
- 2026-12-03 (selbstkritisch, 13:34): Der Daten-Klon stand wieder auf losgelöstem HEAD – diesmal vor dem Lesen bemerkt. Zu Beginn
  beide Repos immer mit `checkout -B main origin/main` holen.
- 2026-12-03 (Arbeits-Lauf 08:34): #45 live (Stopp erfüllt), #49 Stange 7,5 kg, #50 Blatt-Titel SE, #46 in der Vorschau, Coach, Cockpit. Push.
- 2026-12-03 (selbstkritisch): Mein Sheet-Test prüfte nur das Dokument, nicht das Blatt selbst – darum fiel der seitlich verschiebbare
  Scheibenrechner auf dem SE nie auf. Scroll-Container einzeln prüfen, nicht nur `documentElement`.

- 2026-12-02 (Arbeits-Lauf 18:34): PR #47 live (Pause unten, Satz-Bestätigung, Ton) aus 3 Gym-Notizen, #48 Nachbesserung, Frage Supersätze, `coach.json`. Push.
- 2026-12-02 (selbstkritisch, 18:34): `git push` im Daten-Repo lief still ins Leere (losgelöster HEAD aus einem alten Klon) – erst
  `git status` hat es gezeigt. Nach jedem Push `origin/main` prüfen. Und «umgesetzt» stand in `coach.json` kurz vor dem Merge.
- 2026-12-02 (Arbeits-Lauf 13:34, kurz): nichts zu tun – kein neues Training/Sync seit 30.11., keine neuen App-Notizen, keine
  PR-Kommentare, CI grün, Garmin-Sync 2.12. ok, `coach.json` 2.12. passt. #45/#46 warten (Stopp). Kein Push.
- 2026-12-02 (Arbeits-Lauf 08:34): Stopp gilt, #45 bleibt Vorschau, `coach.json` 2.12., Cockpit-Zeitstempel, Garmin ok. Push.
- 2026-12-02 (selbstkritisch): Zwei offene Fragen widersprachen sich seit dem 1.12. (#45 live Mi 13:34 vs. Stopp «Coach-Karte nur
  Vorschau») und ich habe es gestern zweimal überlesen. Neue Fristen immer gegen die bestehenden offenen Fragen prüfen.

- 2026-12-01 (Arbeits-Lauf 18:34): kurze Prüfung, nichts zu tun; Garmin-Sync von heute fehlt noch (Prüfung Mi 08:34). Kein Push.
- 2026-12-01 (selbstkritisch, 18:34): Den veralteten Notiz-Text habe ich am 30.11. als «erledigt» notiert, obwohl die Korrektur nur
  im noch nicht gemergten #45 steckt. «Behoben» erst schreiben, wenn es live ist.
- 2026-12-01 (Arbeits-Lauf 13:34): #43 live, #45 in der Vorschau, PR #46 Wasser entfernen.
- 2026-12-01 (selbstkritisch, 13:34): Beim ersten `git checkout` des PR-Branchs (flacher Klon) lief der Merge still auf `main` – nur lokal,
  aber gefährlich. Branches im flachen Klon immer mit vollem Refspec holen und `git branch` prüfen, bevor ich merge.
- 2026-12-01 (Arbeits-Lauf 08:34): Monats-Check November (Plan bleibt, Regelmässigkeit als Hebel), `coach.json` 1.12., Cockpit.
- 2026-12-01 (selbstkritisch): Gestern das Cockpit nur mit Zeitstempel versehen, obwohl ein Datensatz vom Tagesdatum abhängt – der
  Muskel-Datensatz war einen Tag alt. Und das Cockpit nannte noch «Mo, Mi, Fr»; derselbe veraltete Text wie in der App, erst heute gesehen.
- 2026-11-30 (Arbeits-Lauf 18:34): #44 live, #43 nachgezogen, PR #45 Coach-Karte + Coach-Seite (Review-Agent, Befunde behoben).
- 2026-11-30 (selbstkritisch, 18:34): Ich hätte die Coach-Karte fast unter einem Schalter versteckt, dessen Text nur den Trainings-Knopf
  nennt – Janis hätte beim Ausschalten unwissentlich beides verloren. Schalter-Text bei jeder Erweiterung mitziehen.

- 2026-11-30 (Wochenbericht 17:37): KW 48 ausgewertet (2 von 3 Trainings, seit 25.11. Pause, Erholung normal), Wochenplan KW 49 bestätigt,
  neue Frage: Neuerungen-Stopp bis zum ersten Training mit den Neuheiten (Standard ja, Frist Mi 2.12.).
- 2026-11-30 (selbstkritisch, Wochenbericht): 15 PRs in einer Woche, aber kein einziges Training damit – ich baue schneller, als Janis
  testen kann. Tempo an seine Gym-Tage koppeln, nicht an meine Läufe.
- 2026-11-30 (Arbeits-Lauf 13:34): #38–#42 live, #43 in der Vorschau, PR #44 Nutzungszähler bereit.
- 2026-11-30 (selbstkritisch, 13:34): Erste Version des Zählers schrieb bei jedem Tipp alle Daten neu und verlor Zähler beim Import –
  der Review-Agent hat es gefunden. Bei «unsichtbaren» Feldern genauso an Ladepfade und Tempo im Gym denken wie bei sichtbaren.
- 2026-11-30 (Arbeits-Lauf 08:34): Fristen mit Standard entschieden, Wochenplan KW 49, erste `coach.json`, Cockpit-Zeitstempel.
- 2026-11-30 (selbstkritisch): Wochenpläne der letzten Wochen standen nur im Protokoll und erreichten Janis nie – Ergebnisse dorthin
  schreiben, wo er sie sieht (App), sonst ist die Daueraufgabe nur Papier.
- 2026-11-29 (Arbeits-Lauf 18:34): PR #43 Körper-Rhythmus (Review-Agent, Befunde behoben), gestapelt auf die Sammel-Vorschau.
- 2026-11-29 (selbstkritisch, 18:34): Den Gewichts-Text mit `fmtN` (1 Nachkomma) gebaut, obwohl der Zielbereich 0,25–0,4 zwei braucht –
  erst der eigene Test hat es gezeigt. Zahlenformat immer an der Grösse der Werte ausrichten, die verglichen werden.
- 2026-11-29 (Arbeits-Lauf 13:34): PR #37 live, Sammel-Vorschau #38–#42. Selbstkritisch: gestapelte PRs aus altem main kosten doppelte
  Konfliktarbeit – offene PR-Branches nach jedem Merge sofort nachziehen.
- 2026-11-29 (Sofort-Lauf): PR #42 Split nach Häufigkeit. Selbstkritisch: Schwelle selbst falsch aus der Abmachung übernommen (2 statt 3) – Abmachung vor dem Bauen wörtlich nachlesen.
- 2026-11-29 (Sofort-Lauf, Fortsetzung): PR #41 Coach im Training (Review-Agent: 1 blockierend – Tausch löschte erledigte Sätze – behoben).

- 2026-11-29 (Sofort-Lauf, Janis im Chat): Go Körper-Funktionen + Fitnesscoach («Jarvis als Coach», Sofort-Hilfe im Training);
  Schritt 1 Coach fertig (Wissensbasis + Mockups). Lauf-Anweisung angepasst (Jarvis darf `coach.json` schreiben).
- 2026-11-29 (selbstkritisch): Meine erste Wissensbasis hatte bei Schmerz keine Notfallzeichen und mehrere Quellen falsch zugeordnet
  (Blogartikel als Studie, veraltetes ACSM-Papier) – erst der Fach-Review hat es gefunden. Wissen immer gegenprüfen lassen.

- 2026-11-29 (Arbeits-Lauf 08:34): PR #40 Aufwärmen bereit (Neu im Test, Review-Agent, Befunde behoben), Cockpit-Zeitstempel.
- 2026-11-29 (selbstkritisch): Mein erster Test prüfte je nach Trainingsplan still gar nichts (`if (vis)`) – Tests nie an Bedingungen
  hängen, die vom Datenstand abhängen; Zustand selbst herstellen. Und die Tafel zeichnet nicht neu: alles, was vom Gewicht abhängt, in `tafelSync`.

- 2026-11-28 (Arbeits-Lauf 18:34): PR #39 Aufwärmsätze speichern (Review-Agent, Befunde behoben), Vorschau gebündelt mit #38.
- 2026-11-28 (selbstkritisch, 18:34): Ich habe den Haken-Zustand zuerst an Listen-Indizes gehängt, obwohl die Vorschläge sich mit dem Gewicht
  neu berechnen – der Review-Agent hat es gefunden. Abgeleiteten Zustand nie parallel speichern, sondern aus den Daten berechnen.

- 2026-11-27 (Arbeits-Lauf): Design v3 Etappe 4 Fortschritt (PR #28) und Etappe 5 Eiweiss/Wasser + Körpermasse (PR #29) live. Nur Rest von Etappe 2 offen.
- 2026-11-27 (selbstkritisch): Die erste Coach-Empfehlung erzeugte 16 Tipps – mit echten Daten sofort sichtbar. Generierte Listen immer mit echtem,
  lückenhaftem Datenstand prüfen und begrenzen. Playwright-Klicks scheiterten am festen Umschalter + Navigation → `scroll-padding` gesetzt (hilft auch echten Nutzern).

- 2026-11-27 (Sofort-Lauf): Neue Arbeitsweise eingerichtet: Tests (#30), Vorschau (#31), Neu im Test (#32), 👍/👎 (#33). SE-Breite offen (#34).
  JARVIS.md entschlackt, Roadmap gefüllt.
- 2026-11-27 (selbstkritisch): Den lokalen `main`-Zweig nicht geprüft – er war veraltet, erst `git log` hat es gezeigt. Zu Beginn immer
  `git reset --hard origin/main`. Und CSS-Fixes «auf Verdacht» ohne Messung (Kalender) kosten einen CI-Durchgang: erst Diagnose, dann Fix.
- 2026-11-27 (zweiter Sofort-Lauf, gleicher Auftrag): Einrichtung war schon erledigt → nur PR #34 (SE-Breite) fertig und gemergt, PR #35 WebKit Pflicht.
- 2026-11-27 (selbstkritisch): Beim ersten Versuch auf Verdacht am Kalender gedreht; das Sicherheitsnetz `overflow-x:clip` plus Messung hätte gleich gereicht.
- 2026-11-27 (Arbeits-Lauf 13:34): PR #36 Abschluss-Screen v3 in die Vorschau, Nutzung erste Sicht, Jarvis-Sync bestätigt.
- 2026-11-27 (Arbeits-Lauf 18:34): PR #37 Gewichtsschritt pro Übung (Review-Agent, Befunde behoben), wartet auf Vorschau.
- 2026-11-27 (selbstkritisch, 18:34): Ausgewählter Chip war im Blatt kaum sichtbar (`#sheet .pill` überschreibt `.pill.on`) und der
  Titel «Gewichtsschritt» stand am Rand – beides erst im Screenshot. Im Blatt für Auswahl-Chips `.plchips` nehmen, Titel kurz halten.
- 2026-11-28 (Arbeits-Lauf 08:34): PR #38 Eigene Eiweiss-Portionen (Review-Agent), Cockpit geprüft.
- 2026-11-28 (selbstkritisch): Drei PRs (#36–#38) stauen sich vor einer einzigen Vorschau – sichtbare Arbeit wartet bis zu 3 Tage.
  Wenn das bleibt, mehrere Vorschau-Pfade oder Bündeln ähnlicher kleiner Änderungen erwägen.
- 2026-11-27 (selbstkritisch): Der Titel brach auf dem SE mitten im Wort («OBERKÖRP-ER») – nur im Screenshot gesehen. Grosse Titel immer
  mit `min(…, vw)` begrenzen und auf dem SE ansehen; und keine Review-Runde, weil klein – beim nächsten sichtbaren PR wieder Review-Agent.
- 2026-11-28 (Arbeits-Lauf 13:34): PR #36 live, PR #37 in die Vorschau.
- 2026-11-28 (selbstkritisch, 13:34): Live-Seite kann ich von hier nicht abrufen (Proxy sperrt github.io) – Veröffentlichung nur über den
  Pages-Workflow geprüft. Reicht, aber ein echter Abruf der Seite wäre sicherer.
