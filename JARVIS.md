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
  0. **Fitnesscoach** (Go 29.11., siehe Abschnitt «Fitnesscoach»): Schritt 1 erledigt 29.11. (Sofort-Lauf): `docs/coach-wissen.md`
     (P1–P16, Sofort-Hilfe-Regeln, `coach.json`-Format, Fach-Review durch zweiten Agenten), Mockups `docs/coach-mockups/`.
     **Schritt 2 fertig: PR #41 https://github.com/Geissi23/Kraftwerk/pull/41** (Sofort-Hilfe, Neu im Test «coach», Review-Agent,
     Befunde behoben). Kommt mit in die Sammel-Vorschau (siehe Offene Fragen).
     **(b) Split folgt Häufigkeit: PR #42 https://github.com/Geissi23/Kraftwerk/pull/42** (1–2×/Woche → Ganzkörper, ab 3 Rotation,
     Hysterese 2,25/2,75; Review-Agent: Schwelle war falsch (2 statt 3) – behoben). Mit in die Sammel-Vorschau (#38–#42).
     «Was ist dran» gab es schon (Rotation nach «am längsten her») → Körper-Punkt 1 damit erledigt.
     Offen: (a) Tagesform im Training (schlechter Schlaf → 1 Satz weniger), (c) Plan-Vorschläge von Jarvis mit «Übernehmen»
     (braucht `coach.json`, also zusammen mit Coach-Karte/-Seite), Wochenplan-Vorschlag Montag.
     Schritt 2 (erledigt): Sofort-Hilfe im Training bauen (Knopf «Coach» statt ⓘ, 6 Fragen, Antworten offline) → Vorschau. Danach Coach-Karte +
     Coach-Seite + `coach.json` lesen; dann Coach als Daueraufgabe (erste `coach.json` schreiben).
  0b. **Körper-Funktionen** (Go 29.11., siehe Eingang): «Was ist dran», Gewicht wöchentlich, Körpermasse monatlich, Wasser entfernen.
  1. **Design v3 Etappe 2 Rest** (Go 26.11.): Aufwärm-Markierung als Datenfeld → PR #39 fertig (Review-Agent, Tests grün).
     Aufwärm-Vorschläge 40/60/80 % hinter «Neu im Test» → PR #40 fertig (auf #39 gestapelt, Review-Agent, Tests grün).
     Gewichtsschritt PR #37 in der Vorschau bis So 29.11. 13:34. Danach ist Etappe 2 komplett.
  2. **Nutzung lernen – erste Auswertung:** welche Bereiche (Fotos, Rückblick, Level/Abzeichen, Körpermasse, Notizen, Geräte-Einstellungen,
     Scheibenrechner) werden genutzt? Erste Sicht 27.11.: Körpermasse/Zielgewicht noch nie, Notizen und Geräte-Einstellungen ja,
     Eiweiss/Wasser erst seit heute live. Fotos, Rückblick, Level, Scheibenrechner hinterlassen keine Spur → Nutzungszähler (Frage offen).
     Entfernen-Fragen erst mit genug Daten (frühestens Mitte Dezember).
  3. ~~Eiweiss-Portionen selbst anlegen~~ → PR #38 fertig (Review-Agent, Tests grün), wartet auf die Vorschau nach #37.
- **Als Nächstes:** Körper-Tab Zeitraum-Umschalter wie Mockup · «In den Plan übernehmen» bei der Coach-Empfehlung (ändert den Plan
  per Knopf → nur mit Go) · Cockpit-Muskel-Ampel mit `richtwert` statt 10/20.
- **Später:** P20 B–D (Kalorien, Rezepte, Konfigurator; Standard «nicht umsetzen») · Sprach-Assistent auf einem PC (Janis meldet sich).

## Eingang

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

- Squat-Aufwärmsätze vom 23.11. als Arbeitssätze erfasst → Standard **so lassen**, Frist Mo 30.11.
- Supersätze im Wechsel oder nacheinander → Standard **im Wechsel lassen**, Frist Mo 30.11.
- P20 Ernährung B–D → Standard **nicht umsetzen**, Frist Mo 30.11.
- PR #37 Gewichtsschritt (in der Vorschau seit Sa 28.11. 13:36) → Standard **live**, Frist So 29.11. 13:34.
- PR #38 Eigene Eiweiss-Portionen + PR #39 Aufwärmsätze speichern + PR #40 Aufwärmen bereit (Neu im Test): So 29.11. 13:34 nach #37
  **gemeinsam** in die Vorschau (Sammel-Branch `jarvis/vorschau-38-42` = main + #38 + `jarvis/aufwaermen-bereit` (enthält #39) + #41 + #42
  Coach; Konflikt in `BETA`: beide Einträge `wuauto` und `coach` behalten)
  + ein Push «zum Ausprobieren» → Standard **live**, Frist Mo 30.11. 13:34. Reihenfolge beim Merge: #38, #39, dann #40 auf `main`
  umstellen (Basis ändern, mit main zusammenführen, CI abwarten) und mergen.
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
- Nutzungszähler (neues optionales Feld `use` in der Sicherung: wie oft Fotos, Rückblick, Level, Scheibenrechner usw. geöffnet werden;
  nur Zähler) → Standard **einbauen**, Frist Mo 30.11. 18:34.

## Tagesprotokoll

Hinweis: Trainings- und Gesundheitszahlen stehen nie hier (öffentliches Repo).

### So 29.11.2026 – Arbeits-Lauf 08:34

- PR #40 https://github.com/Geissi23/Kraftwerk/pull/40 – «Aufwärmen bereit» (erster echter Eintrag in «Neu im Test»): bei der ersten
  schweren Übung steht die Zeile «W Aufwärmen …» mit 40/60/80 % schon da (wie Mockup 3); Haken = alle als Aufwärmsätze gespeichert,
  Text = einzeln abhaken. Schalter aus = wie bisher. Basis #39 (gestapelt). Review-Agent: nichts Blockierendes; behoben: Zeile zeigte nach
  Gewichtsänderung alte Werte (Haken speicherte andere), Haken nur 36 px hoch, Zeile blieb nach dem ersten Arbeitssatz, Test prüfte je
  nach Plan nichts → feste Fokus-Übung, Gewicht zurückgesetzt, Prozent-/Stangen-/Kurzhantel-Prüfungen. Kein Push (nichts live).
- Kritischer Blick: Der alte Aufwärm-Vorschlag (P2) brauchte 4 Taps (Pille, Box, 3 Haken) und hinterliess bis #39 keine Spur – darum
  wissen wir nicht, ob er je genutzt wurde. Mit #39 + #40 ist er messbar (Feld `wu`); nach 2 Wochen Test mit 👍/👎 entscheiden.
- Daueraufgaben: Jarvis-Sync zuletzt 27.11. 13:21 (kein Training seit 25.11.; Sonntag ok, Mo prüfen). Garmin-Sync gestern ok, HRV
  ausgeglichen, Schlaf normal → **normal**. App-Notizen: keine neuen. Daten aufräumen / Plan pflegen: nichts. Cockpit: Daten unverändert
  (gleiche Prüfsumme) → nur Zeitstempel.

### Sa 28.11.2026 – Arbeits-Lauf 18:34

- PR #39 https://github.com/Geissi23/Kraftwerk/pull/39 – Aufwärmsätze speichern: Übungsmenü «Aufwärmsatz hinzufügen · zählt nicht»,
  abgehakte Vorschläge werden mitgespeichert, Zeile «W Aufwärmen …» wie Mockup 3, im Verlauf sichtbar. Optionales Feld `ex.wu`, zählt nie
  für Sätze/Volumen/Rekorde. Review-Agent: nichts Blockierendes; behoben: Haken hingen an Indizes (falsch nach Gewichtsänderung, weg nach
  Neuladen) → jetzt aus den gespeicherten Sätzen abgeleitet; Limit-Hinweis; Eingabeprüfung; Comeback «Normal» behielt sie nicht.
  Bewusst so: Übung tauschen verwirft Aufwärmsätze; Übung nur mit Aufwärmen fällt beim Abschluss weg. Vorschau mit #38 am So. Kein Push.
- Kritischer Blick: Der bestehende Aufwärm-Vorschlag lebte nur im Speicher – abgehakt und nach einem Neuladen der Web-App war alles weg.
  Das war ein stiller Fehler seit P2; mit #39 behoben.
- Daueraufgaben: Jarvis-Sync zuletzt 27.11. 13:21 (kein Training seit 25.11., Wochenende ok). Garmin-Sync heute ok; letzte Nacht ohne
  Schlafdaten (Uhr vermutlich nicht getragen), HRV-Trend ausgeglichen → **normal**. App-Notizen: keine neuen. Daten aufräumen / Plan: nichts.

### Sa 28.11.2026 – Arbeits-Lauf 13:34

- PR #36 https://github.com/Geissi23/Kraftwerk/pull/36 gemergt (Frist ohne Einwand abgelaufen, Tests grün) – Abschluss-Screen v3 ist live,
  Pages veröffentlicht. Rückgängig: «PR #36 rückgängig».
- PR #37 https://github.com/Geissi23/Kraftwerk/pull/37 mit `main` zusammengeführt (keine Konflikte), Tests grün (CI Chromium + WebKit,
  lokal iPhone 13), jetzt in der Vorschau. Testen: Vorschau › Training › Übungsmenü › «Gewichtsschritt». Ohne Einwand live So 29.11. 13:34.
- Kritischer Blick: «Neu im Test» + 👍/👎 sind seit gestern live, aber leer (`fb` leer, nichts im Test) – also bisher reines Gerüst.
  Erster echter Einsatz: Aufwärm-Vorschläge (ändern den Ablauf im Gym) kommen hinter den Schalter.
- Daueraufgaben: Jarvis-Sync zuletzt 27.11. 13:21 (kein Training seit 25.11.; für Fr/Sa üblich, ab Mo prüfen). Garmin-Sync gestern ok,
  heute noch nicht (üblich Nachmittag). Erholung unverändert → **normal**. App-Notizen: keine neuen (die zwei vom 25.11. sind mit PR #22
  erledigt). Daten aufräumen / Plan pflegen: nichts. Cockpit: Morgenlauf.

### Fr 27.11.2026 – Arbeits-Lauf 13:34

- PR #36 https://github.com/Geissi23/Kraftwerk/pull/36 – Abschluss-Screen wie Mockup 5 (Vollbild: Name, Training der Woche, Dauer/Sätze/
  Ø Wdh im Tank, Rekorde mit bestem Satz, Vergleich zum letzten Mal). Tests grün, Vorschau steht. Testen: in der Vorschau ein Training
  beenden. Ohne Einwand live am Sa 28.11. ab 13:34.
- Kritischer Blick: alter Abschluss hatte 4 Kacheln plus 3 Textzeilen (XP, Prozent, «so viel wie …») – zu viel Text für den Moment nach
  dem Training. Jetzt eine Aussage pro Zeile.
- Daueraufgaben: Jarvis-Sync ok (heute 13:21), Garmin-Sync heute noch nicht (üblich Nachmittag), Erholung unverändert → **normal**.
  Keine neuen Trainings → Daten aufräumen / Plan pflegen nichts. Cockpit: Morgenlauf.

### Fr 27.11.2026 – Arbeits-Lauf 18:34

- PR #37 https://github.com/Geissi23/Kraftwerk/pull/37 – Gewichtsschritt pro Übung: im Übungsmenü «Gewichtsschritt · x kg» (1–10 kg
  oder Standard). Wirkt auf +/−, Ziel-Gewicht, «Nächster Satz», Comeback, Aufwärmen, Deload. Optionales Feld `wstep` mit Migration.
  Review-Agent: keine blockierenden Befunde; behoben: 1,25-kg-Werte wurden auf 0,1 gerundet/angezeigt, nur gültige Schritte zulassen,
  Test hing vom gestarteten Training ab. Bewusst so: Kurzhanteln steigen jetzt um 2 kg (wie die Tafel) statt 2,5.
  Noch nicht in der Vorschau (dort steht #36 bis morgen 13:34). Kein Push (nichts live, keine neue Entscheidung).
- Kritischer Blick: Übungsmenü hat jetzt 13 Knöpfe – zu viel für «eine Aktion pro Screen». Kandidat zum Vereinfachen (Gruppen oder
  seltene Punkte nach unten), aber erst mit Nutzungszahlen.
- Daueraufgaben: Jarvis-Sync zuletzt 13:21 (keine neuen Trainings, ok), Garmin-Sync heute 2× ok. Erholung: HRV ausgeglichen, Schlaf
  etwas kurz → **normal**. App-Notizen: keine neuen. Daten aufräumen / Plan pflegen: nichts. Cockpit: Morgenlauf.

### Sa 28.11.2026 – Arbeits-Lauf 08:34

- PR #38 https://github.com/Geissi23/Kraftwerk/pull/38 – Eigene Eiweiss-Portionen: Fortschritt › Körper › Eiweiss & Wasser › Ändern →
  «Eigene Portionen» (Name + Gramm, max. 3). Sie ersetzen die Knöpfe +10/+25 g, Wasser bleibt. Optionales Feld `nport` mit Normalisierung.
  Review-Agent: nichts Blockierendes; behoben: bei 1 Portion 2 Spalten statt Lücke, Hinweis bei voller Liste, Namen nicht im Emoji kürzen.
  Vorschau nach #37. Kein Push (nichts live, keine neue Entscheidung).
- Kritischer Blick: Eiweiss/Wasser ist seit gestern live und noch nie benutzt (Sicherung von 27.11. 13:21). Fester Knopf +10 g passt zu kaum
  einer echten Portion – darum eigene Portionen. Nach einer Woche prüfen, ob der Zähler überhaupt genutzt wird.
- Daueraufgaben: Jarvis-Sync zuletzt 27.11. 13:21 (keine neuen Trainings seit 25.11., ok für Fr/Sa). Garmin-Sync gestern 2×, heute noch
  nicht (üblich Nachmittag). Erholung unverändert → **normal**. App-Notizen: keine neuen. Daten aufräumen / Plan pflegen: nichts.
  Cockpit: Daten unverändert (gleiche Prüfsummen) → nur Zeitstempel aktualisiert.

## Backlog

- [ ] Rest von Design v3 Etappe 2 (siehe Roadmap «Jetzt»).
- [ ] Cockpit-Seite: Muskel-Ampel nutzt noch feste Grenzen 10/20 statt `richtwert` (Seite nur auf Wunsch anfassen).
- [ ] Verwaister Branch `jarvis/ci-test-probe` auf GitHub (Löschen über den Proxy nicht möglich) – Janis kann ihn bei Gelegenheit löschen.

## Log (ältere Einträge im Archiv)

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
