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
  Antworten von Janis kommen in diesem Lauf-Chat oder über die Zentrale in «Eingang».
- **Format jeder Push- und Chat-Meldung (Janis 9.12.: «Ich habe nicht immer Zeit, alles durchzulesen»)** – immer genau diese drei Blöcke,
  je höchstens 3 kurze Zeilen, keine Begründungen, keine Technik, keine PR-Details ausser «PR #X rückgängig»:
  1. **Gemacht** – was neu ist, in Alltagssprache (z. B. «Waden im Ganzkörper»).
  2. **Idee** – höchstens ein Vorschlag, der die App verbessert, mit Standard; oder «keine». Nur echte Ideen, kein Füller.
  3. **Du musst** – was Janis tun oder entscheiden muss, mit Frist und wenn nötig Schritt-für-Schritt-Anleitung (Tipps in der App); sonst «nichts».
  Das Wichtigste zuerst: Steht etwas unter «Du musst», beginnt der Push damit.
- **Ohne Antwort = nicht gelesen (Janis 9.12.).** Nach der Frist gilt der Standard nur für Kleines (z. B. Vorschau live schalten) und wird
  im nächsten Push unter «Gemacht» genannt. Was seinen Plan oder seine Daten ändert oder etwas entfernt, bleibt offen und steht in jedem Push
  wieder unter «Du musst», bis er antwortet.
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

## Berichtsformat (Janis, 11.12.2026 – verbindlich für jede Push-Nachricht, jeden Bericht und jede Antwort an Janis)

Immer diese Blöcke in dieser Reihenfolge, ein leerer Block bleibt mit «Keine» stehen. Pro Punkt eine Zeile (max. ~8 Wörter),
Details gehören in den PR. Keine Erklärtexte, keine Begeisterung. Push max. 15 Zeilen, Wochenbericht max. 30.

```
<APP> · <Wochentag Datum> · <Zeit>
✅ ERLEDIGT   was, (PR #X)
💡 IDEEN      je eine Zeile, sonst «Keine»
👉 DU         1. Titel (Dauer)
                 Was: worum es geht, ein kurzer Satz
                 Tun: was Janis tun muss
                 Wie: 1–3 kurze Schritte
                 Antwort: «41 ok» / «41 weg»
⏳ OFFEN      was noch läuft, wann es weitergeht
```
Wochenbericht zusätzlich oben «📊 WOCHE» (genau 3 Zahlen) und unten «🔍 SELBSTKRITIK» (max. 2 Zeilen).

**Keine Antwort = nicht gelesen (nicht Zustimmung).** Was ein Go braucht, wird ohne Antwort nicht gemacht; der Punkt bleibt unter
«👉 DU» und kommt im nächsten Wochenbericht wieder. Selbst entschieden werden nur kleine, jederzeit umkehrbare Dinge (dann unter
«✅ ERLEDIGT» mit «PR #X rückgängig»). Die alte Regel «Ohne Antwort mache ich am … X» ist aufgehoben; bestehende offene Fragen
mit solchen Fristen werden nicht mehr automatisch entschieden.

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
     **Regel Steigerung (Janis 9.12.):** «Mehr Gewicht» nur, wenn ALLE Arbeitssätze am oberen Ende waren (doppelte Progression), nie wegen eines
     guten Satzes – gilt für App-Code und jeden Coach-Text. Im Training nach oben nur, wenn auch der nächste Satz nach üblicher Ermüdung drüber läge (PR #61).
     **Regel (5.12.):** Training in `heute` immer gleich wie die App (`nextWhy()`/`nextRoutine()`: unter ~2,25 Trainings/Woche Ganzkörper) – vorher nachrechnen.
     (c) Plan-Vorschläge mit «Übernehmen»: PR #56 **live seit Mi 9.12. 08:45**. Format `vorschlag` in
     `docs/coach-wissen.md`; Antwort in `data.coachApplied` lesen, danach `vorschlag` aus `coach.json` nehmen. Erster Vorschlag `v1` liegt schon dort (Antwort beim nächsten Sync prüfen).
     Aufwärmsätze anpassen: PR #59 **live seit Mi 9.12. 13:40**.
     (a) Tagesform im Training: PR #60 **live seit Mi 9.12. 18:35** → Schritt 2 komplett.
  0a. **Monats-Bilanz** (Go 9.12.): ein Screen mit Trainings vs. Ziel, Kraft, Gewicht und was fehlte. **PR #62 live seit Do 10.12. 18:40**
     (Frist ohne Einwand). Story-Rückblick bleibt über «Als Story».
  0c. **Trainingstage in den iPhone-Kalender** (aus «Als Nächstes» 1, Go 9.12.): statische Dateien `kalender/*.ics` (PR #64, live,
     `jarvis/kalender.js`) + Einstellungen › «Trainingstage im Kalender» **PR #65** (Review-Agent, Befunde behoben). **live seit Fr 11.12. 18:36**.
     Offen: Verhalten in der Home-Bildschirm-App nur am iPhone prüfbar.
  0e. **Abschluss: bewegtes Gewicht mit wahrem Vergleich** (Notiz 14.12.): [PR #71](https://github.com/Geissi23/Kraftwerk/pull/71) **live seit Di 15.12. 13:40** («71 ok»).
     Vergleich als Bild (Linien-Icons, Wunsch 15.12.): [PR #74](https://github.com/Geissi23/Kraftwerk/pull/74) **live seit Mi 16.12. 13:35** → erledigt.
  0f. **Coach: freie Fragen** (Go 15.12. «Coach A+B»): A «In Claude fragen» mit Frage + Übung vorausgefüllt, dann B Offline-Suche in der Wissensbasis (Fallback A). Je über die Vorschau.
     A: [PR #76](https://github.com/Geissi23/Kraftwerk/pull/76) **live seit Mi 16.12. 18:40**.
     B: [PR #77](https://github.com/Geissi23/Kraftwerk/pull/77) Offline-Wissen beim Tippen (auf #76 gestapelt, CI grün) **live seit Do 17.12. 13:35** → 0f erledigt. Vorschau auf main zurückgesetzt.
  0g. **Neue Coach-Antworten auf der Übersicht** (Feature-Check 17.12.: Coach-Seite kaum geöffnet): [PR #78](https://github.com/Geissi23/Kraftwerk/pull/78) **live seit Fr 18.12. 18:35** (umkehrbar) → erledigt. Vorschau auf main zurückgesetzt.
  0d. **Coach wählt das Training von heute** (Idee 10.12., Standard): **PR #66 live seit Sa 12.12. 18:35** (24 h Vorschau ohne Einwand, umkehrbar).
     Ab jetzt in `coach.json` `heute.act` setzen, wenn ein Training dran ist (nie an Ruhetagen).
  0b. **Körper-Funktionen** (Go 29.11., siehe Eingang): «Was ist dran», Gewicht wöchentlich, Körpermasse monatlich, Wasser entfernen.
     Gewicht wöchentlich + Körpermasse monatlich: PR #43 **live seit Di 1.12. 13:35**.
     Wasser entfernen: PR #46 (Daten bleiben) **live seit Fr 4.12. 08:35**.
     «Was ist dran»: geprüft 4.12. 13:34 – `nextRoutine()` wählt schon das Kern-Training, das am längsten fehlt (plus Ganzkörper bei
     seltenem Training, PR #42); bei 3 Kern-Trainings deckt das die Muskel-Balance → **kein Bau nötig, Körper-Funktionen erledigt.**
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
  3. ~~Eiweiss-Portionen selbst anlegen~~ → PR #38 live 30.11. Nutzung 14.12.: nie → Janis «Eiweiss weg» → **Eiweiss-Tracker entfernt, PR #72 live 15.12. 13:40** (Daten `nutri`/`nport` bleiben).
- **Als Nächstes (Vergleich mit Hevy, Strong, Fitbod, Alpha Progression, RP Hypertrophy, JEFIT, Boostcamp, 9.12.; Reihenfolge = Standard,
  nach der Monats-Bilanz, je über die Vorschau; Janis kann umstellen):**
  1. ~~Trainingstage in den iPhone-Kalender~~ → «Jetzt» 0c.
  2. **Muskeln bereit** (wie Fitbod): pro Muskel erholt / noch müde aus Sätzen der letzten Tage + Garmin, auf der Übersicht in einer Zeile.
  3. **Block mit Deload sichtbar** (wie Alpha/JEFIT): «Woche 3 von 6», Deload-Woche plant die App selbst leichter.
  4. **Muskelkater/Pump mit einem Tipp** (wie RP): beim nächsten Training zum letzten fragen, Coach passt Sätze pro Muskel an.
  Geht als Web-App nicht: Sperrbildschirm-Anzeige (Live Activity) und Apple-Watch-App. Bewusst nicht: Social, Programm-Bibliothek, KI-Plan-Generator.
  Bisher: Körper-Tab Zeitraum-Umschalter wie Mockup · Cockpit-Muskel-Ampel mit `richtwert` statt 10/20.
- **Später:** Sprach-Assistent auf einem PC (Janis meldet sich).

## Eingang

- **26.12. Janis (Lauf-Chat, nach 13:34):** «Billing ist erledigt» → geprüft 18:34: Handstart 17:35 UTC weiterhin «payments failed / spending limit» → wieder unter «👉 DU» (Push). Offen, bis ein Lauf grün ist.
  **Stand 28.12. 17:37:** Billing gelöst – Lauf 28.12. 12:58 UTC startet wieder (alle Schritte), scheitert aber an Garmin «Token-Anfrage HTTP 429» (Rate-Limit). Aus «👉 DU» raus; nächsten Lauf prüfen.
  **Stand 28.12. 18:34:** Garmin-Sync 17:15 UTC grün → erledigt. Aber Schlaf/HRV nur bis 18.12. (Uhr nicht mit Garmin Connect synchronisiert) → «👉 DU»: Garmin-Connect-App öffnen.
  **Stand 30.12. 18:34:** Garmin-Sync 14:43 UTC bringt Schlaf wieder bis 28.12., Stress und Aktivitäten bis 30.12. → Uhr synchronisiert, **erledigt** (aus «👉 DU» raus).
- **18.12. Janis (Lauf-Chat):** «Was kann beim Story Rückblick getan werden?» → beantwortet mit 4 Optionen: «Story behalten» (Urteil nach 1.–7.1.) · «Story in Bilanz» (Story weg, Bilanz bekommt «Als Bild teilen») · «Story weg» · «Story zeigen» (am Monatsanfang einmal von selbst öffnen). Offen bis Antwort; Entfernen nur mit Go.
- **16.12. Janis (Lauf-Chat, 18:34):** «Behalte deine Struktur der Berichte bei» – auch jede Chat-Antwort immer im Berichtsformat (✅ ERLEDIGT · 💡 IDEEN · 👉 DU · ⏳ OFFEN), nie Fliesstext. Gilt ab sofort, dauerhaft.
- **15.12. Janis (Lauf-Chat):** erledigt 15.12. 13:34: «71 ok» → #71 live, Bild-Wunsch → #74 Vorschau; «Eiweiss weg» → #72 live;
  «Normaler Griff» (v1 ok) → Plan v9 #73 live, `vorschlag` aus `coach.json` genommen (n29); 3/7 nein, Fragen beantwortet.
  Offen: (6) **«Uhr ok»** → prüfen, ob Garmin-Daten ab 15.12. wieder kommen (nächster Garmin-Sync in der Nacht auf 16.12.).
  (10) **«Coach A+B»** → Roadmap «Jetzt» 0f (A in der Vorschau, B #77 gebaut).
  (6) Stand 16.12. 08:34: Garmin-Sync lief nicht (Billing). **Erledigt 18.12.:** Sync 18.12. 10:29 erfolgreich, Schlaf/HRV bis 18.12. da → aus «👉 DU» raus.
- **15.12. App-Notizen (2, im Training):** «Pausenton bisschen leiser» → [PR #75](https://github.com/Geissi23/Kraftwerk/pull/75) live (−4 dB, Regler wirkt wieder).
  «Pausenton auch, wenn die App nicht offen ist, Spotify läuft weiter» → als Web-App nicht machbar (iOS hält Hintergrund-Apps an, Hintergrund-Ton stoppt Musik; Push bräuchte einen Server) → in `coach.json` n31 beantwortet mit Ausweg (App offen lassen, Kontrollzentrum). Erledigt.
- **14./15.12. App-Notizen (6):** Pausenton zu leise → [PR #70](https://github.com/Geissi23/Kraftwerk/pull/70) live. Gewicht am Trainingsende + wahrer Vergleich → [PR #71](https://github.com/Geissi23/Kraftwerk/pull/71) live 15.12.
  Freie Coach-Fragen, App für Kollegen, Bizeps/Trizeps variieren, 3/7-Methode → in `coach.json` beantwortet (n23–n27). Erledigt.
- **14.12. Janis (Chat): Design-Skill «unslop» (heydamir/unslop) einbauen, «Weg A»** → Janis: «Wenn es sich mit dem jetzigen Design beisst, nicht ausführen» → beisst sich (Kursiv, Grossbuchstaben, Gewicht 800/900 aus Design v3). [PR #69](https://github.com/Geissi23/Kraftwerk/pull/69) **geschlossen, nicht gemergt**. Skill nicht verwenden.
- **9.12. Janis:** Steigerung muss stimmen (nicht nur wegen eines guten Satzes) → geprüft, PR #61 live, Regel unter Roadmap 0, `coach.json` korrigiert (Latzug-Tipp vom 5.12. war zu früh). Ideen aus dem App-Vergleich: **Go**.
- **9.12. Janis (Lauf-Chat):** (1) App geöffnet → Plan v8 sollte beim nächsten Sync da sein, prüfen. (2) **Heute kein Training, Do 10.12. Beine**
  (Unterkörper) → erledigt 9.12.: `coach.json` «heute» und Wochenplan KW 50 neu (Mo OK ✓ · Do UK · Sa GK).
  (3) **Pausenton bei gesperrtem Bildschirm: nein** → Frage geschlossen, bleibt aus. (4) **Go Monats-Bilanz** (1 Screen: Trainings vs. Ziel, Kraft,
  Gewicht, was fehlte) → Roadmap «Jetzt», nach #56/#59/#60, über die Vorschau.
- **9.12. Janis (Lauf-Chat): Meldungen kürzer** → als Regel unter «Arbeitsweise» eingetragen (Gemacht · Idee · Du musst; ohne Antwort = nicht gelesen). Gilt ab sofort.
- **29.11. Frage von Janis (Lauf-Chat):** «Machen Eiweiss-Tracker, Gewicht etc. so Sinn? Was kann man rausholen, fehlt etwas, das dem
  Nutzer weiterhilft?» → beantwortet im Chat. **Go von Janis 29.11.: «Kann so umgesetzt werden»** – alle 6 Punkte wie unten (Wasser: Go zum Entfernen gilt mit).
  1. «Was ist dran»: Übersicht schlägt das Training vor, das am längsten fehlt (Muskel-Balance), statt fester Reihenfolge → **bauen** (Vorschau).
  2. Gewicht: einmal pro Woche (Mo) auf der Übersicht fragen, Trend als Wochenmittel, im Monats-Check zusammen mit der Kraft deuten → **bauen**.
  3. Eiweiss: nach 2 Wochen mit eigenen Portionen (#38) Nutzung prüfen; wenn ungenutzt → Vorschlag 1-Tipp-Tagescheck → **geprüft 14.12.: nie genutzt
     (keine Einträge, keine Portionen) → Frage an Janis «1-Tipp-Check oder weg» (Push 14.12.), offen bis Antwort.**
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

- **Coach bestimmt das Training von heute** (Idee 10.12.): **PR #66 live seit Sa 12.12. 18:35** → erledigt.
- **Pausenton ausserhalb der App:** entschieden 9.12. (Janis: nein) → bleibt aus.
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

### Sa 2.1.2027 – Arbeits-Lauf 18:34 (kurz)

- Kein neuer App-Sync seit 21.12. 10:49, keine Notizen/Kommentare/offenen PRs. Garmin-Sync 14:04 UTC grün (nur Feldreihenfolge geändert), keine neue Aktivität seit 30.12. `coach.json` von 08:34 gilt (Ruhetag, morgen Ganzkörper).
- **Feature-Check:** Plus/Minus bei Gewicht und Wdh. (`step`) 81× → behalten (zweitmeistgenutzter Knopf nach Abhaken).

### Sa 2.1.2027 – Arbeits-Lauf 13:34 (kurz)

- Kein neuer App-Sync seit 21.12. 10:49, keine Notizen/Kommentare/offenen PRs. Garmin-Sync 11:23 UTC grün, keine neue Aktivität seit 30.12. `coach.json` von 08:34 gilt (Ruhetag).
- **Feature-Check:** Gewichts-Chips im Scheibenrechner (`plpick`) 7× → behalten (schneller als Tippen).

### Sa 2.1.2027 – Arbeits-Lauf 08:34 (kurz)

- Kein neuer App-Sync seit 21.12. 10:49, keine Notizen/Kommentare/offenen PRs. Garmin-Sync 1.1. 15:24 UTC grün, keine neue Aktivität seit 30.12. Cockpit: Stand 22.12. aktuell (keine neuen Daten). Protokolle 31.12. archiviert.
- `coach.json`: Ruhetag, morgen Ganzkörper (P5 · P13, Commit geprüft).
- **Feature-Check:** Übungs-Menü im Training (`exmenu`) 13× → behalten (Weg zu Tausch, Info, Entfernen).

### Fr 1.1.2027 – Arbeits-Lauf 18:34 (kurz)

- Kein neuer App-Sync seit 21.12. 10:49, keine Notizen/Kommentare/offenen PRs. Garmin-Sync 15:24 UTC grün, keine neue Aktivität seit dem Skitag 30.12. `coach.json` von 08:34 gilt (Ganzkörper).
- **Feature-Check:** Leiste «Training läuft» (`resume`) 10× → behalten (Rückweg ins laufende Training).

### Fr 1.1.2027 – Arbeits-Lauf 13:34 (kurz)

- Kein neuer App-Sync seit 21.12. 10:49, keine Notizen/Kommentare/offenen PRs. Garmin-Sync heute noch nicht gelaufen (zuletzt 31.12. 14:54 UTC grün). `coach.json` von 08:34 gilt (Ganzkörper).
- **Feature-Check:** Plan › Training-Optionen (`rsheet`) 15× → behalten (meistgenutzter Weg in den Plan).

### Fr 1.1.2027 – Arbeits-Lauf 08:34 (Monats-Check Dezember)

- Kein neuer App-Sync seit 21.12. 10:49, keine Notizen/Kommentare/offenen PRs. Garmin-Sync 31.12. 14:54 UTC grün, Erholung gut (Schlaf, HRV ausgeglichen) → normal. Cockpit: Stand 22.12. aktuell (keine neuen Daten).
- **Monats-Check Dezember** (Zahlen nur in `coach.json` n37): Trainings bis 21.12. leicht unter Ziel, danach Sync-Lücke (Feiertage/Ski, unbekannt ob trainiert).
  Kraft: Bankdrücken alle Sätze oben → nächster Gewichtsschritt; Rudern, Seitheben, Beinpresse steigen; Latzug und Bizeps-Curl stehen seit ~3 Wochen (P11: erst Regelmässigkeit, dann Tausch).
  Muskel-Balance: Beine zu selten (ein Unterkörper abgebrochen) → Ganzkörper bleibt Standard (App wählt ihn schon). Körpergewicht: seit 23.11. kein Eintrag, Körpermasse nie.
  Ungenutzt seit Zählstart 30.11.: Fotos, Übungsbibliothek, Kalender-Sheet; Abzeichen 1× → Frage «behalten oder weg» an Janis (nur mit Go).
  **Plan: Vorher v9 → Nachher v9 (unverändert)** – Plan v9 erst seit 15.12., Lücke seit 21.12.; Tausch bei Plateau erst nach 3 regelmässigen Trainings.
  Wissensbasis: Frequenz-Preprint (P2) weiterhin nicht in einer Zeitschrift → keine Änderung.
- `coach.json`: heute Ganzkörper (`act` r_k3), leicht einsteigen (P13/P14), n37 Dezember-Bilanz (Commit geprüft).
- Push: App öffnen, Story, selten genutzte Funktionen, «Muskeln bereit».

## Backlog

- [ ] Cockpit-Seite: Muskel-Ampel nutzt noch feste Grenzen 10/20 statt `richtwert` (Seite nur auf Wunsch anfassen).
- [ ] Verwaister Branch `jarvis/ci-test-probe` auf GitHub (Löschen über den Proxy nicht möglich) – Janis kann ihn bei Gelegenheit löschen.

## Log (ältere Einträge im Archiv)

- 2027-01-02 (Arbeits-Lauf 18:34, kurz): nur geprüft, Feature-Check Plus/Minus. Kein Push.
- 2027-01-02 (Arbeits-Lauf 13:34, kurz): nur geprüft, Feature-Check Scheibenrechner-Chips. Kein Push.
- 2027-01-02 (Arbeits-Lauf 08:34, kurz): `coach.json` Ruhetag, Feature-Check Übungs-Menü, Protokolle 31.12. archiviert. Kein Push (gestern gemeldet).
- 2027-01-02 (selbstkritisch): Zwölf Tage ohne Sync und ich rate weiter, ob Freitag trainiert wurde – die App-Öffnen-Bitte gehört in den Wochenbericht Mo, nicht in jeden Coach-Text.
- 2027-01-01 (Arbeits-Lauf 18:34, kurz): nur geprüft, Feature-Check Training-läuft-Leiste. Kein Push.
- 2027-01-01 (Arbeits-Lauf 13:34, kurz): nur geprüft, Feature-Check Training-Optionen. Kein Push (08:34 gemeldet).
- 2027-01-01 (Arbeits-Lauf 08:34, Monats-Check): Dezember ausgewertet, Plan unverändert, `coach.json` Ganzkörper + Bilanz, Protokolle 30.12. archiviert. Push.
- 2027-01-01 (selbstkritisch): Vier Entfernen-Kandidaten habe ich einen Monat lang nur gesammelt – eine Frage pro Kandidat früher hätte die App längst schlanker gemacht.
- 2026-12-31 (Arbeits-Lauf 18:34, kurz): nur geprüft, Feature-Check Zeitraum-Umschalter. Kein Push.
- 2026-12-31 (Arbeits-Lauf 13:34, kurz): nur geprüft, Feature-Check Fortschritt-Training. Kein Push.
- 2026-12-31 (Arbeits-Lauf 08:34, kurz): `coach.json` Ruhetag, Feature-Check Pausenzeit, Protokolle 29.12. archiviert. Kein Push.
- 2026-12-31 (selbstkritisch): Zehn Tage ohne App-Sync, und ich habe Janis nur einmal (Wochenbericht 28.12.) direkt gebeten, die App zu öffnen – im Monats-Check morgen als ersten Punkt unter «👉 DU».
- 2026-12-30 (Arbeits-Lauf 18:34, kurz): `coach.json` Skitag, Garmin-Punkt erledigt, Feature-Check Garmin neu laden. Kein Push (nichts live, nichts für Janis).
- 2026-12-30 (Arbeits-Lauf 13:34, kurz): nur geprüft, Feature-Check Übungsbibliothek. Kein Push.
- 2026-12-30 (Arbeits-Lauf 08:34, kurz): `coach.json` Mittwoch Ganzkörper, Feature-Check Trainings-Ansicht, Protokolle 28.12. archiviert. Kein Push.
- 2026-12-30 (selbstkritisch): Der Coach sagt seit neun Tagen «ausser du hast …» – ohne Sync bleibt jede Tagesbotschaft eine Vermutung; im Monats-Check 1.1. die Sync-Lücke offen ansprechen.
- 2026-12-29 (Arbeits-Lauf 18:34, kurz): nur geprüft, Feature-Check Übung entfernen. Kein Push.
- 2026-12-29 (Arbeits-Lauf 13:34, kurz): nur geprüft, Feature-Check Stange wählen. Kein Push.
- 2026-12-29 (Arbeits-Lauf 08:34, kurz): `coach.json` bedingt Ganzkörper, Feature-Check Abzeichen, Protokolle 27.12. archiviert. Kein Push (Garmin gestern gemeldet).
- 2026-12-29 (selbstkritisch): Acht Tage ohne Sync, und der Coach sagt erst jetzt «leicht einsteigen» – den Comeback-Hinweis (P13) hätte ich ab Tag 7 in jeden Text nehmen sollen.
- 2026-12-28 (Arbeits-Lauf 18:34, kurz): Garmin-Sync grün, Uhr-Daten fehlen seit 18.12. → Push.
- 2026-12-28 (selbstkritisch, 18:34): Die leeren Uhr-Werte seit 18.12. hat der Sync-Fehler eine Woche verdeckt – auch bei kaputtem Sync das letzte echte Datum in garmin.json nennen.
- 2026-12-28 (Wochenbericht 17:37): KW 52 ausgewertet, Wochenplan KW 53, offen: App öffnen, Muskeln bereit, Story. Billing gelöst, Garmin 429. Push.
- 2026-12-28 (selbstkritisch, Wochenbericht): Den Garmin-Fehler von heute 13:58 habe ich zuerst als «Billing» abgelegt – bei jedem Fehlschlag den Grund im Job-Log lesen, nicht die alte Ursache annehmen.
- 2026-12-28 (Arbeits-Lauf 13:34, kurz): nur geprüft, Feature-Check Aufwärmen alle. Kein Push (Wochenbericht 17:37).
- 2026-12-28 (Arbeits-Lauf 08:34, kurz): Wochenplan KW 53 in `coach.json`, Feature-Check Plan-Vorschlag, Protokolle 26.12. archiviert. Kein Push (Billing gemeldet, Wochenbericht 17:37).
- 2026-12-28 (selbstkritisch): Der Wochenplan steht wieder auf «falls» – ohne Sync seit einer Woche plane ich zwei Varianten statt einer klaren Ansage.
- 2026-12-27 (Arbeits-Lauf 18:34, kurz): nur geprüft, Feature-Check 👍/👎, Protokolle 25.12. archiviert. Kein Push (Billing gemeldet).
- 2026-12-27 (Arbeits-Lauf 13:34, kurz): nur geprüft (Garmin weiter gesperrt), Feature-Check Verwerfen. Kein Push.
- 2026-12-27 (Arbeits-Lauf 08:34, kurz): `coach.json` bedingt Ganzkörper, Feature-Check Rekorde→Übung, Protokolle 24.12. archiviert. Kein Push (Billing gestern gemeldet).
- 2026-12-27 (selbstkritisch): Sechs Tage ohne App-Sync – der Coach kann nur «falls» sagen; im Wochenbericht morgen «App kurz öffnen» als ersten Punkt.
- 2026-12-26 (Arbeits-Lauf 18:34, kurz): Billing-Fix geprüft (Sync weiter gesperrt), `coach.json` n35. Push.
- 2026-12-26 (selbstkritisch, 18:34): «Erledigt» von Janis habe ich nicht sofort per Handstart geprüft, sondern auf den nächsten Lauf gewartet – Prüfung gleich bei der Antwort spart ihm einen halben Tag.
- 2026-12-26 (Arbeits-Lauf 13:34, kurz): Garmin-Sync blockiert (Billing) gemeldet, App öffnen als Handgriff. Push.
- 2026-12-26 (selbstkritisch, 13:34): Den Handgriff «App kurz öffnen» habe ich fünf Tage lang nur im Log gefordert – jetzt endlich im Push.

- 2026-12-26 (Arbeits-Lauf 08:34, kurz): `coach.json` Ganzkörper, Feature-Check Garmin neu laden, Protokolle 22.12. archiviert. Kein Push.
- 2026-12-26 (selbstkritisch): Der Coach sagt «Ganzkörper», ohne zu wissen, ob Mittwoch trainiert wurde – ohne Sync kann ich nur den Wochenplan wiederholen.
- 2026-12-25 (Arbeits-Lauf 18:34, kurz): nur geprüft, Feature-Check Aufwärmsätze anpassen. Kein Push.
- 2026-12-25 (Arbeits-Lauf 13:34, kurz): nur geprüft, Feature-Check Satz entfernen. Kein Push.
- 2026-12-25 (Arbeits-Lauf 08:34, kurz): `coach.json` Ruhetag, Feature-Check Notizen, Protokolle 21.12. archiviert. Kein Push.
- 2026-12-25 (selbstkritisch): Vier Tage ohne App-Sync – den Hinweis «App kurz öffnen» habe ich im Log gefordert, aber nirgends Janis gegeben; gehört in den Wochenbericht Mo 28.12.
- 2026-12-24 (Arbeits-Lauf 18:34, kurz): nur geprüft, Feature-Check Trainings-Liste. Kein Push.
- 2026-12-24 (Arbeits-Lauf 13:34, kurz): `coach.json`-Text korrigiert, Feature-Check Körper. Kein Push.
- 2026-12-24 (selbstkritisch, 13:34): Der Coach-Text von 08:34 riet genau das, was ich im Log als Raten kritisiert habe – Selbstkritik im selben Lauf auch anwenden.
- 2026-12-24 (Arbeits-Lauf 08:34, kurz): `coach.json` Ruhetag, Feature-Check Rekorde, Protokolle 20.12. archiviert. Kein Push.
- 2026-12-24 (selbstkritisch): Drei Tage ohne App-Sync, und mein Coach-Text rät wieder, ob Mittwoch trainiert wurde – ein Satz «kurz App öffnen» im nächsten Wochenbericht wäre ehrlicher als Raten.
- 2026-12-23 (Arbeits-Lauf 18:34, kurz): nur geprüft, Feature-Check Übung tauschen. Kein Push.
- 2026-12-23 (Arbeits-Lauf 13:34, kurz): nur geprüft, Feature-Check Aufwärmen. Kein Push.
- 2026-12-23 (Arbeits-Lauf 08:34, kurz): `coach.json` Ganzkörper, Feature-Check Diagramm. Kein Push.
- 2026-12-23 (selbstkritisch): Seit 19.12. melde ich leere Uhr-Daten in jedem Lauf neu, ohne Janis einen zweiten Weg zu nennen (z. B. Garmin-Connect-App öffnen) – ein Handgriff im Wochenbericht reicht nicht.
- 2026-12-22 (Arbeits-Lauf 18:34, kurz): nur geprüft. Kein Push.
- 2026-12-22 (Arbeits-Lauf 13:34, kurz): nur geprüft, Feature-Check Tagesform. Kein Push.
- 2026-12-22 (selbstkritisch, 13:34): Ich zähle Tipps auf Knöpfe, die nur in seltenen Lagen erscheinen – «nie getippt» heisst dort nichts; Sichtbarkeit mitzählen wäre ehrlicher.
- 2026-12-22 (Arbeits-Lauf 08:34, kurz): `coach.json` Ruhetag, Cockpit, Feature-Check Übungs-Info. Kein Push.
- 2026-12-22 (selbstkritisch): Das Cockpit stand seit 16.12. still, obwohl «täglich» vereinbart ist – auch ohne neue Daten das Datum prüfen, nicht nur «keine neuen Daten» notieren.
- 2026-12-21 (Arbeits-Lauf 18:34, kurz): nur geprüft, Feature-Check Geräte. Kein Push.
- 2026-12-21 (Wochenbericht 17:37): KW 51 ausgewertet, Wochenplan KW 52, offen: Uhr, Story, Go «Muskeln bereit». Push.
- 2026-12-21 (selbstkritisch, Wochenbericht): Seit 18.12. ist «Jetzt» leer und ich habe drei Tage nur geprüft – wenn die Roadmap leer wird, im selben Lauf den nächsten Punkt aus «Als Nächstes» zur Freigabe vorlegen.
- 2026-12-21 (Arbeits-Lauf 13:34, kurz): App-Sync wieder da, `coach.json` nach dem Training, Feature-Check Kalender. Kein Push.
- 2026-12-21 (selbstkritisch, 13:34): Die Coach-Quelle «P13» für doppelte Progression stand seit Tagen falsch in `heute` – Quellen-Nummer bei jedem Text gegen die Wissensbasis prüfen, nicht aus dem Vortag kopieren.
- 2026-12-21 (Arbeits-Lauf 08:34, kurz): Wochenplan KW 52, `coach.json` Ganzkörper, Feature-Check Pausenzeit. Kein Push.
- 2026-12-21 (selbstkritisch): Den Wochenplan schreibe ich ohne Daten seit 6 Tagen – er rät, statt zu wissen; ohne App-Sync ist der Coach blind.
- 2026-12-20 (Arbeits-Lauf 18:34, kurz): nur geprüft, Feature-Check RIR. Kein Push.
- 2026-12-20 (Arbeits-Lauf 13:34, kurz): nur geprüft, Feature-Check Fotos, Protokolle 15.–16.12. archiviert. Kein Push.
- 2026-12-20 (selbstkritisch, 13:34): Die leeren Uhr-Daten seit 19.12. habe ich zwei Läufe nur notiert – gehört morgen als Handgriff unter «👉 DU», nicht wieder ins Protokoll.
- 2026-12-20 (Arbeits-Lauf 08:34, kurz): `coach.json` Ruhetag, Feature-Check Monats-Bilanz. Kein Push.
- 2026-12-20 (selbstkritisch): Fünf Tage ohne App-Sync, und ich schreibe den Coach weiter ins Blaue – im Wochenbericht Mo direkt fragen, ob die App noch synchronisiert.
- 2026-12-19 (Arbeits-Lauf 18:34, kurz): nur geprüft, Feature-Check «Gerät besetzt». Kein Push.
- 2026-12-19 (Arbeits-Lauf 13:34, kurz): nur geprüft, Feature-Check Scheibenrechner. Kein Push.
- 2026-12-19 (Arbeits-Lauf 08:34, kurz): `coach.json` Ganzkörper, Feature-Check Erholung. Kein Push.
- 2026-12-19 (selbstkritisch): Den Backlog-Punkt «veraltete Garmin-Daten» hätte ein Blick in `recovery()` schon gestern erledigt – erst den Code lesen, dann Punkte anlegen.
- 2026-12-18 (Arbeits-Lauf 18:34): #78 live, Vorschau zurückgesetzt. Push.
- 2026-12-18 (selbstkritisch, 18:34): Seit drei Tagen kein App-Sync – ich prüfe nur, ob Daten kommen, nicht ob Janis die App überhaupt geöffnet hat; im Wochenbericht nachfragen statt nur beobachten.
- 2026-12-18 (Arbeits-Lauf 13:34, kurz): Garmin wieder da, `coach.json` n32. Kein Push.
- 2026-12-18 (selbstkritisch, 13:34): Den erfolgreichen Garmin-Lauf von 10:29 hätte ein Blick auf die Sync-Läufe schon um 08:34 nicht zeigen können – aber ich habe die Erholung 10 Tage nur als «Lücke» geführt statt Janis zu fragen, ob die App sie ihm als veraltet anzeigt.
- 2026-12-18 (Arbeits-Lauf 08:34, kurz): `coach.json` Ruhetag, Feature-Check Story. Kein Push.
- 2026-12-18 (selbstkritisch): Der erste Push ins Daten-Repo ging ins Leere (Detached HEAD, Formatierung geändert) – vor dem Schreiben immer auf `main` wechseln und das Einrückformat der Datei behalten.
- 2026-12-17 (Arbeits-Lauf 18:34): #78 neue Coach-Antworten in der Vorschau. Push.
- 2026-12-17 (selbstkritisch, 18:34): Die Idee lag seit 08:34 im Protokoll – zwei Läufe später erst gebaut; kleine eigene Ideen gleich im selben Lauf umsetzen.
- 2026-12-17 (Arbeits-Lauf 13:34): #77 live, `coach.json` nachgeholt. Push.
- 2026-12-17 (selbstkritisch, 13:34): Der Lauf 08:34 meldete `coach.json` als erledigt, ohne den Push zu prüfen – nach jedem Schreiben ins Daten-Repo den Commit auf GitHub kontrollieren.
- 2026-12-17 (Arbeits-Lauf 08:34, kurz): `coach.json` Ganzkörper, Feature-Check Coach-Seite. Kein Push.
- 2026-12-17 (selbstkritisch): Ich beantworte Notizen seit zwei Wochen auf der Coach-Seite, ohne zu prüfen, ob Janis sie dort überhaupt sieht.

- 2026-12-16 (Arbeits-Lauf 18:34): #76 live, #77 auf main umgestellt. Push.
- 2026-12-16 (selbstkritisch, 18:34): Gestapelte PRs mit Squash-Merge erzeugen Konflikte – #77 hätte ich direkt auf main bauen können.
- 2026-12-16 (Arbeits-Lauf 13:34): #74 live, #76+#77 in der Vorschau. Push.
- 2026-12-16 (selbstkritisch, 13:34): #77 hätte ich schon heute Morgen mit #76 in die Vorschau stellen können – wieder ein halber Tag Wartezeit.
- 2026-12-16 (Arbeits-Lauf 08:34): #77 Coach B gebaut, Garmin-Sync blockiert (Billing) gemeldet, `coach.json`, Cockpit. Push.
- 2026-12-16 (selbstkritisch): Ich prüfte bisher nur garmin.json, nicht die Sync-Läufe selbst – den Fehlschlag vom 13.12. hätte ich so schon gesehen. Ab jetzt immer auch die Läufe prüfen.

- 2026-12-15 (Arbeits-Lauf 18:34): #75 live, #76 Coach A in der Vorschau (mit #74), `coach.json`. Push.
- 2026-12-15 (selbstkritisch, 18:34): Bei #70 habe ich nur 100 % gemessen – dass der Begrenzer den Regler aushebelt, hätte eine zweite Messung bei 50 % sofort gezeigt.

- 2026-12-15 (Arbeits-Lauf 13:34): #71, #72, #73 live, #74 in der Vorschau, `coach.json`. Push.
- 2026-12-15 (selbstkritisch, 13:34): Der Ganzkörper-Plan trug seit September den engen Griff, den Janis nie machte – Plan und echte Übungswahl hätte ich schon im Monats-Check abgleichen müssen.
- 2026-12-15 (Arbeits-Lauf 08:34): #70 Pausenton live, #71 Abschluss-Gewicht in der Vorschau, 5 Coach-Antworten, Cockpit. Push.
- 2026-12-15 (selbstkritisch): Der Pausenton war seit #58 zu leise (RMS gemessen erst heute) – bei Tönen künftig den Pegel messen, nicht nur ob er kommt.
- 2026-12-14 (Arbeits-Lauf 18:34, kurz): nichts fällig, nur geprüft. Kein Push.
- 2026-12-14 (Wochenbericht 17:37): KW 50 ausgewertet (14 PRs live seit 7.12.), Wochenplan KW 51 wie `coach.json` (Mo · Do · Sa Ganzkörper).
  Offen unter «👉 DU»: Eiweiss check/weg, Uhr synchronisieren (Garmin-Werte nur bis 8.12.), Latzug-Vorschlag v1 (seit 7.12. nie getippt). Push.
- 2026-12-14 (selbstkritisch, Wochenbericht): Der Plan-Vorschlag v1 lag eine Woche unbemerkt auf der Coach-Seite – Vorschläge, die 3 Tage
  unbeantwortet liegen, kommen ab jetzt als Punkt unter «👉 DU».
- 2026-12-14 (Arbeits-Lauf 13:34, kurz): nichts fällig, nur geprüft. Kein Push.
- 2026-12-14 (Arbeits-Lauf 08:34): #68 live, Wochenplan KW 51, `coach.json`. Push.
- 2026-12-14 (selbstkritisch): Die Eiweiss-Frage war seit 29.11. auf heute terminiert, obwohl die leeren Daten schon nach einer Woche eindeutig waren – früher fragen spart Janis Platz in der App.
- 2026-12-13 (Arbeits-Lauf 18:34, kurz): nichts fällig, nur geprüft. Kein Push.
- 2026-12-13 (Arbeits-Lauf 13:34, kurz): nichts fällig, nur geprüft. Kein Push.
- 2026-12-13 (Arbeits-Lauf 08:34): #68 vorbereitet (Merge Mo), `coach.json` Ruhetag. Kein Push.
- 2026-12-13 (selbstkritisch): «Behalten» hätte ich schon am 7.12. vorbereiten können – der Termin stand fest, die Arbeit war klein.
- 2026-12-12 (Arbeits-Lauf 18:34): #66 live, Vorschau zurückgesetzt. Push (inkl. Uhr synchronisieren).
- 2026-12-12 (selbstkritisch, 18:34): Die Garmin-Lücke geht erst heute, nach drei Tagen, als Handgriff an Janis – solche Meldungen gehören in den ersten Lauf, der sie sieht.
- 2026-12-12 (Arbeits-Lauf 13:34, kurz): nichts fällig, nur geprüft. Kein Push.
- 2026-12-12 (Arbeits-Lauf 08:34): #67 live (Backlog), #66 nachgezogen, `coach.json`. Kein Push – kommt gebündelt mit #66 um 18:34.
- 2026-12-12 (selbstkritisch): Die Garmin-Lücke sehe ich seit dem 11.12. und habe nur «beobachten» notiert, statt Janis gleich einen Handgriff zu nennen.
- 2026-12-11 (Arbeits-Lauf 18:34): #65 live, #66 in der Vorschau. Push.
- 2026-12-11 (selbstkritisch, 18:34): #66 hätte ich schon heute Morgen parallel zu #65 in die Vorschau schicken können (Log 9.12. sagt genau das) – wieder einen halben Tag verschenkt.
- 2026-12-11 (Arbeits-Lauf 13:34, kurz): nichts fällig, nur geprüft. Kein Push.
- 2026-12-11 (Arbeits-Lauf 08:34): #66 Coach wählt Training gebaut (Vorschau ab 18:34), `coach.json`, Cockpit. Kein Push – kommt gebündelt mit #65 um 18:34.
- 2026-12-11 (selbstkritisch): `heute.act` gab es seit #45, ich habe es in `coach.json` nie gesetzt – darum widersprach die App am 10.12. dem Coach. Erst vorhandene Felder nutzen, dann neue Ideen.
- 2026-12-10 (Arbeits-Lauf 18:34): #62 live, #65 in der Vorschau. Push.
- 2026-12-10 (selbstkritisch, 18:34): #62 lag einen Tag ohne #64 – ich hätte main schon im Lauf 08:34 nachziehen können, dann wäre heute nur noch der Merge übrig gewesen.
- 2026-12-10 (Arbeits-Lauf 13:34, kurz): nichts fällig, nur geprüft. Kein Push.
- 2026-12-10 (Arbeits-Lauf 08:34): #64 live, #65 Kalender gebaut, CI grün (Vorschau ab 18:34), `coach.json`. Kein Push – Kalender «zum Ausprobieren» und die Coach-Idee kommen gebündelt im Push um 18:34.
- 2026-12-10 (selbstkritisch): Ich habe zuerst `ACT.calday` doppelt vergeben (gibt es schon im Fortschritts-Kalender) – der Test fing es ab, aber ein Namens-Grep vor dem Schreiben hätte gereicht.

- 2026-12-09 (Arbeits-Lauf 18:34): #60 und #63 live, #62 in der Vorschau. Push.
- 2026-12-09 (selbstkritisch, 18:34): Die Vorschau-Kette #56→#59→#60→#62 hielt jede Neuheit einen Tag länger zurück als nötig – unabhängige PRs künftig parallel über die Vorschau schicken.
- 2026-12-09 (Arbeits-Lauf 13:34): #59 live, #60 nachgezogen, #62 Monats-Bilanz gebaut (Vorschau ab 18:34). Push.
- 2026-12-09 (selbstkritisch, 13:34): Die Bilanz rechnete zuerst bei leeren Monaten «12 Muskeln fehlen» – Randfälle (leer, Monatsanfang) hätte ich selbst durchspielen müssen, nicht erst der Review-Agent.
- 2026-12-09 (Arbeits-Lauf 08:34): #56 live, #59/#60 nachgezogen, Wochenplan KW 50, Cockpit. Push.
- 2026-12-09 (selbstkritisch): Der Wochenplan in `coach.json` blieb nach Janis' Änderung (Do Beine) bis zu diesem Lauf alt – bei jeder Planänderung im Eingang auch die Wochen-Nachricht nachziehen.
- 2026-12-08 (Arbeits-Lauf 18:34, kurz): #56 auf den Stand von main gebracht, Merge-Reihenfolge für morgen geprüft. Kein Push.
- 2026-12-08 (Arbeits-Lauf 13:34): #60 Tagesform in der Vorschau. Push.
- 2026-12-08 (selbstkritisch, 13:34): Der Comeback-Hinweis wurde beim Start immer weggescrollt, und kein Test merkte es. Bei Hinweisen immer prüfen, ob sie im Bild sind.
- 2026-12-08 (Arbeits-Lauf 08:34): #57 Vorgaben und #58 Pausenton live, #59 Aufwärmsätze in der Vorschau, `coach.json`, Cockpit. Push.
- 2026-12-08 (selbstkritisch): Der Gewichtsvorschlag zielte seit Beginn auf die Mitte des Bereichs und riet so bei guten Sätzen zu weniger Gewicht. Ich habe ihn
  nie mit echten Sätzen durchgerechnet. Vorschläge ab jetzt immer mit den letzten Trainings gegenprüfen.

- 2026-12-07 (Arbeits-Lauf 18:34): #55 Plan v8 live, #56 Plan-Vorschlag in der Vorschau, `coach.json`. Push.
- 2026-12-07 (selbstkritisch, 18:34): «Rückgängig» lag nach dem Tipp genau dort, wo eben noch «Übernehmen» war – meine Tests klickten im Code statt
  mit dem Finger und sahen es nicht. Bei Knöpfen, die sich ablösen, immer den Doppeltipp prüfen.
- 2026-12-07 (Wochenbericht 17:37): KW 49 ausgewertet, Wochenplan KW 50 bestätigt (wie `coach.json`), neue Frage Waden (Frist Mi 9.12. 13:34).
  Garmin liefert seit dem Sync von heute 16:08 wieder Schlaf/HRV/Ruhepuls (zwei Tage fehlen) → Erholung wieder beurteilbar, Coach im
  nächsten Lauf nachziehen. Sonntags-Training weiterhin nicht synchronisiert. Push.
- 2026-12-07 (selbstkritisch, Wochenbericht): Mit #52 habe ich die Waden aus dem Bonus genommen, ohne zu prüfen, wo sie sonst noch vorkommen.
  Vor jedem Übungstausch die Muskel-Abdeckung der Trainings nachrechnen, die die App tatsächlich vorschlägt.
- 2026-12-07 (Arbeits-Lauf 13:34): #52 Plan v7, #53 Coach-Empfehlung zurück, #54 Plateau nach Pause live; Wochenplan KW 50, `coach.json`, Cockpit. Push.
- 2026-12-07 (selbstkritisch): Mit #45 habe ich eine bestehende Karte gelöscht, ohne es zu merken – vier Tage lang, trotz Review-Agent und grüner
  Tests. Die Tests prüften nur das Neue. Bei neuen Funktionen zuerst nach dem Namen suchen, und jede bestehende Karte braucht einen Test.
