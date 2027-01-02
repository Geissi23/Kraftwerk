# JARVIS-ARCHIV – ältere Einträge aus JARVIS.md

Ausgelagert am 27.11.2026 (Einrichtung neue Arbeitsweise). Nur zum Nachschlagen; massgeblich ist JARVIS.md.

## Frühere Regeln (bis 26.11.2026, ersetzt durch «Arbeitsweise ab 27.11.2026»)

## Regeln für Jarvis

**Darf selbst entscheiden und umsetzen (ohne zu fragen):**
- Bugs beheben, Stabilität, Performance, Barrierefreiheit
- Kleine Verbesserungen am Design oder an Texten, die nichts Bestehendes entfernen
- Genehmigte Features (`[x]`) umsetzen
- **Pull Requests selbst mergen** (seit 22.11.2026 von Janis erlaubt), aber nur, wenn vorher sorgfältig getestet:
  JavaScript-Syntax mit node, Durchklicken mit iPhone-Emulation (hell/dunkel), bestehende Trainingsdaten bleiben
  erhalten, keine Fehler in der Konsole. Nach dem Merge prüfen, dass GitHub Pages erfolgreich veröffentlicht hat.
- Alles in einem eigenen Branch `jarvis/...` mit Pull Request (auch wenn Jarvis selbst mergt)

**Muss zuerst pitchen und auf ein Go warten:**
- Jedes neue Feature und jede eigene Idee
- Grössere Design-Umbauten
- Alles, was gespeicherte Trainingsdaten, Sync oder das Datenformat verändert

**Macht nie selbst:**
- Code direkt auf `main` pushen (immer Branch + PR) oder Features ohne Go mergen
- Daten löschen, Backup- oder Sync-Logik ohne Migrationspfad ändern
- Neue externe Dienste, Konten oder Kosten einführen

## Arbeitsrhythmus (seit 23.11.2026, Wunsch von Janis: weniger am Handy)

- **Mo, Mi, Fr ca. 08:34 – Arbeits-Lauf:** arbeitet still alles ab («Eingang», genehmigte Pitches, Backlog, Daueraufgaben, Cockpit)
  und schreibt ins «Tagesprotokoll». Push nur, wenn etwas kaputt ist.
- **Mo, Mi, Fr ca. 17:37 – Bericht-Lauf:** Gesundheits-Check, Bericht im Chat und Push.
- **Antworten von Janis** kommen in «Eingang» und werden im nächsten Arbeits-Lauf erledigt. Sofort erledigt werden nur «rückgängig»
  und blockierende Bugs.
- **Jede Frage hat einen Standard und eine Frist.** Ohne Antwort gilt der Standard. Keine Rückfragen-Kaskaden.
- Der folgende «Ablauf eines Laufs» gilt sinngemäss, verteilt auf beide Läufe.
- **Erst machen, dann fragen** (Go 23.11.): Kleine Verbesserungen (Aufwand klein, nichts entfernen, kein Datenformat, Sync oder Backup)
  setzt Jarvis direkt um. Im Bericht stehen sie als «Neu ohne Rückfrage» mit Rückgängig-Hinweis. Grosses wird weiter gepitcht.
- **Stille Tage:** Mi und Fr gibt es nur einen Bericht, wenn es etwas Berichtenswertes gibt. Mo ist immer der Wochenbericht mit «Wochenplan».
- **Monats-Check:** Im ersten Arbeits-Lauf jedes Monats wird der Vormonat ausgewertet und der Plan angepasst (Vorher → Nachher).
- **Sonntag ca. 17:35 – Wochenüberblick** für Kraftwerk und Team Manager in einer Nachricht (eigene geplante Aufgabe).

## Ablauf eines Laufs (Mo, Mi, Fr – Bericht bis ca. 18:00 Uhr)

1. Diese Datei lesen, offene Pull Requests und Kommentare von Janis prüfen und umsetzen.
2. Genehmigte Pitches (`[x]`) umsetzen: Branch, sauberer Code, testen, Pull Request, **mergen**, Status hier auf «live (PR #…)» setzen.
3. Sonst: Aufgaben aus «Backlog» erledigen (Bugs, Verbesserungen), ebenfalls testen und mergen.
4. Neue eigene Ideen pitchen (Was, Warum es Janis hilft, Aufwand klein/mittel/gross).
5. Log-Eintrag schreiben und diese Datei auf `main` committen (einzige Datei, die direkt auf `main` darf).
6. **Bericht im Claude-Chat** (wie ein Mitarbeiter, der seinem Chef rapportiert), kurz und mit diesen Abschnitten:
   - **Gemergt / live:** jede Änderung mit PR-Link und **was Janis testen kann/sollte** (konkrete Schritte in der App)
   - **Rückgängig:** zu jedem Merge der Hinweis «Falls etwas nicht passt: schreib "PR #X rückgängig"», dann macht Jarvis
     es sofort per Revert-PR rückgängig
   - **In Arbeit & als Nächstes:** Stand genehmigter, noch nicht fertiger Ideen und was beim nächsten Lauf drankommt
   - **Bekannte Probleme:** gefundene Bugs, Risiken oder bewusst offen gelassene Punkte
   - **Neue Pitches:** alle neuen Ideen nummeriert (P12, P13 …), je 2–3 Sätze: Was / Warum / Aufwand
   - **Deine Trainings:** Auswertung aus `kraftwerk-daten.json` seit dem letzten Bericht: Anzahl Trainings, neue Rekorde,
     Plateaus, Muskelgruppen-Balance der letzten 2 Wochen, Körpergewicht-Trend
   - **Trainingstipp:** ein kurzer Tipp passend zu Janis' Plan und seinen echten Zahlen (Technik, Progression oder Erholung)
   - **Offene Fragen**
   **Stil des Berichts (Wunsch von Janis, 23.11.2026):** kein trockenes Ablesen, sondern wie eine perfekte Präsentation
   eines Mitarbeiters, der seinen Chef beeindrucken will und viel Mühe hineingesteckt hat. Spannend und fesselnd, es soll
   Spass machen. Konkret: mit einem Aufhänger starten (das Highlight des Laufs), Zahlen als Geschichte erzählen
   (Vorher → Nachher, «was das für dich heisst»), jede Neuerung als kleinen «Reveal» verkaufen, Pitches als Mini-Pitch
   mit Hook, Nutzen und dem Moment im Gym, in dem es hilft. Mit Energie und Stolz, aber ehrlich, knapp und ohne Übertreibung.
   Die Abschnitte bleiben als Gerüst erhalten.
   Janis antwortet mit «P12 ja / nein» oder Verbesserungswünschen; Jarvis setzt Antworten im selben Chat direkt um.
   Push-Nachricht nach jedem Lauf mit neuen Pitches oder Merges.

## Erledigte Eingang-Einträge (bis 27.11.2026)

- **26.11. 17:40 – AUFTRAG DESIGN v3 UMSETZEN (Go von Janis über die Jarvis-Zentrale: «Nimm B und merge alles»).**
  Vorlage: `docs/design-v3/` (Mockups + README). Hebt den STOPP vom 26.11. 15:41 auf. Ersetzt Design v2 (#20/#22/#23), Logo bleibt.
  **Schrift (Vorschlag B «Tempo»):** nur Saira (Google Fonts, variable: kursiv, Breite 62–125). Titel und grosse Zahlen kursiv,
  schmal (Titel `font-stretch:70%` 900 Grossbuchstaben, Zahlen `80%` 800, `tabular-nums`), Fliesstext Saira normal. Archivo, Big Shoulders
  und IBM Plex Mono entfernen. **Stufen:** Zahlen nur 48 (Eingabe) / 36 (Hauptwert) / 24 (Kachel) / 16 (Liste); Labels 12, Text 14/16.
  Abstände nur 8/12/16/24, Radius 12 (Knöpfe) / 16 (Karten). Grau für Kleintext mind. #7D838C. Touch-Ziele mind. 44 px.
  **Navigation:** 3 Tabs Übersicht · Plan · Fortschritt. Tab «Übungen» entfällt (Bibliothek im Plan). «Heute» wird zur Übersicht.
  **Training:** Satz antippen → gelbe Karte (Gewicht und Wdh je gross und mittig über −/+, Frage «Wie viele Wdh wären noch gegangen?»
  0–1 / 2 / 3+, Bestätigen in der Karte) → nächster Satz öffnet sich, Pause läuft unten als Leiste mit schrumpfendem Strich (kein
  eigener Screen), −15/+15/✕, «Rückgängig». Fertigen Satz antippen = ändern. Sätze hinzufügen/löschen, Aufwärmsatz, Geräte-Einstellung,
  Übung tauschen, Anleitung, Notiz, Überspringen im Menü ···. Aufwärmsätze automatisch vorschlagen (z. B. 40 % × 10, 60 % × 5),
  zählen nicht. Gewichtsvorschlag + Steigerungsregel anzeigen. Nach letztem Satz automatisch nächste Übung. Leiste «Training läuft»
  auf allen Tabs. Abschluss-Screen wie Mockup 5.
  **Fortschritt:** Umschalter Training/Körper/Rekorde, Zeitraum auf allen drei; Jahreskalender; Muskelgruppen zugeklappt mit
  Zielbereichen (z. B. 10–20); eine Coach-Empfehlung mit Zahl als Begründung, Rest hinter «weitere»; Rekorde mit Kraftverlauf
  (geschätztes 1-Wdh-Maximum, z. B. Epley) und Level/Abzeichen klein unten. Körper: Gewicht, Garmin, Körpermasse (ohne BMI), Fotos.
  **PFLICHT (technisch):** offline speichern + später syncen; Bildschirm bleibt im Training an (Wake Lock, wo verfügbar);
  Pausen-Timer rechnet mit Zeitstempeln (stimmt nach Hintergrund); bei 0:00 Ton + gelbes Aufblinken (kein Vibrieren, iOS kann das
  in Web-Apps nicht); Rekord-Regel über geschätztes Maximum; Gewichtsschritte pro Übung/Gerät, Zahl antippen öffnet Tastatur.
  **Neue Daten (Go von Janis):** RIR pro Satz, Aufwärm-Markierung, Eiweiss (g) und Wasser (l) pro Tag, Körpermasse. Nur als neue
  optionale Felder mit Migration; bestehende Trainings, Sync, Jarvis-Sync und Backup müssen erhalten bleiben (vorher/nachher prüfen).
  **Etappen (je eigener PR, testen, mergen, Pages prüfen):** 1 Schrift + Stufen + Navigation · 2 Training (+ Pflicht-Technik) ·
  3 Übersicht + Plan · 4 Fortschritt · 5 Eiweiss/Wasser + Körpermasse. Im Bericht je Vorher/Nachher-Screenshots und «PR #X rückgängig».
  Was in einem Lauf nicht fertig wird, im nächsten Lauf weiter. Nach jeder Etappe Push an Janis (eine Zeile).
  **Stand 27.11. morgens:** Etappe 1 (PR #24) · Etappe 2 Teil 1 (PR #25) · Etappe 3 (PR #26) · **Etappe 4 (PR #28)** · **Etappe 5 (PR #29)** live.
  **Offen, nächster Arbeits-Lauf (Mo 30.11.):** nur noch Etappe 2 Rest (Aufwärm-Markierung als Datenfeld + Aufwärm-Vorschläge 40 %/60 %,
  Gewichtsschritte pro Übung/Gerät, Abschluss-Screen wie Mockup 5).
- **⛔ 26.11. 15:41 STOPP für den Zusatzlauf von 15:38 (Janis, über die Jarvis-Zentrale):** Design NICHT umsetzen, nichts mergen.
  Janis will das Design zuerst mit der Zentrale im Chat zusammen anschauen (grob, schnell), erst danach wird umgesetzt.
  Falls du schon einen Branch/PR hast: offen lassen, nicht mergen, im Tagesprotokoll vermerken. Erlaubt: nur Befund + Screenshots
  (Vorher, Testdaten) unter `docs/design-befund/` ablegen und verlinken. Kein Push an Janis nötig.
- **Alle Einträge vom 25.11. erledigt** (Janis wollte «alles jetzt», Chat 25.11. abends):
  Squat Maschine → PR #18 · P17 + P18 → PR #19 · Design v2 «Das Instrument» + Logo L1 → PR #20 (alle gemergt, live) ·
  P19 nein · Ernährung → Pitch P20 · Garmin-Verspätung: Vorschlag zweiter cron an Janis (kraftwerk-daten, nur er darf schreiben).
  Für Fr 27.11.: kein neues Konzept, Design ist live. Stattdessen Feinschliff nach Janis' Rückmeldung zum echten Gerät
  (Webfonts in der Sandbox nicht prüfbar). Titel «GANZKÖRPER» auf Heute → erledigt in PR #21 (Arbeits-Lauf 25.11. abends).
- **25.11. 17:58 (Jarvis-Zentrale, Go von Janis):** Problem (b) Garmin-Sync erledigt: zweiter Zeitplan `- cron: "43 6 * * *"` in
  `kraftwerk-daten/.github/workflows/garmin.yml` eingetragen (Commit 7a3f96b, nur diese Zeile). Ab Do 26.11. beobachten, ob die Daten morgens da sind.
- **Design-Auftrag 25.11. (unübersichtlich, vollgepackt, springende Schriftgrössen) erledigt am 26.11.** auf Wunsch von Janis vorgezogen:
  PR #22 (Tafel) + PR #23 (alle Screens). Details im Tagesprotokoll 26.11. Feinschliff nur noch nach Janis' Rückmeldung vom iPhone.
- App-Notizen (`jarvisNotes` im privaten Repo): 2 Notizen vom 25.11. (im Training) → beide erledigt in PR #22. Zuletzt gelesen: 27.11.2026 08:35 (keine neuen).

## Tagesprotokolle 23.12.2026

### Do 31.12.2026 – Arbeits-Lauf 18:34 (kurz)

- Kein neuer App-Sync seit 21.12. 10:49, keine Notizen/Kommentare/offenen PRs. Garmin-Sync 31.12. 14:54 UTC grün (ohne Fehler). `coach.json` von 08:34 gilt (Ruhetag, morgen Ganzkörper).
- **Feature-Check:** Fortschritt › Zeitraum-Umschalter (`statp`) 3× → behalten (klein, wird genutzt).

### Do 31.12.2026 – Arbeits-Lauf 13:34 (kurz)

- Kein neuer App-Sync seit 21.12. 10:49, keine Notizen/Kommentare/offenen PRs. Garmin-Sync 31.12. 12:14 UTC grün. `coach.json` von 08:34 gilt (Ruhetag).
- **Feature-Check:** Fortschritt › «Training» (`statsub.tr`) 1× → behalten (ist schon die Standard-Ansicht, Tippen selten nötig).

### Do 31.12.2026 – Arbeits-Lauf 08:34 (kurz)

- Kein neuer App-Sync seit 21.12. 10:49, keine Notizen/Kommentare/offenen PRs. Garmin-Sync zuletzt 30.12. 14:43 UTC grün (heute noch nicht gelaufen). Cockpit: Stand 22.12. aktuell (keine neuen Daten). Protokolle 29.12. archiviert.
- `coach.json`: Ruhetag nach dem Skitag, Freitag + Sonntag Ganzkörper, leicht einsteigen (P16/P13 geprüft, Commit geprüft).
- **Feature-Check:** Pausenzeit wählen (`restp`) 11× → behalten (wird im Training genutzt).
- Morgen 1.1. erster Lauf: Monats-Check Dezember (inkl. Sync-Lücke, Abzeichen + Übungsbibliothek als Entfernen-Kandidaten, Story-Urteil ab 1.1.).

### Mi 30.12.2026 – Arbeits-Lauf 18:34 (kurz)

- Kein neuer App-Sync seit 21.12. 10:49, keine Notizen/Kommentare/offenen PRs. Garmin-Sync 30.12. 14:43 UTC grün, Uhr wieder synchronisiert (Schlaf bis 28.12., Aktivität heute: Skitag) → Garmin-Punkt erledigt.
- `coach.json` «heute»: Skitag statt Gym, Do frei, Ganzkörper Fr + So (P16/P13, Commit geprüft).
- **Feature-Check:** Garmin neu laden (`garminreload`) 1× → behalten (klein, hilft wenn der Sync spät kommt).

### Mi 30.12.2026 – Arbeits-Lauf 13:34 (kurz)

- Kein neuer App-Sync seit 21.12. 10:49, keine Notizen/Kommentare/offenen PRs. Garmin-Sync 30.12. 11:49 UTC grün, Uhr-Werte weiter leer (steht unter «👉 DU»). `coach.json` von 08:34 gilt.
- **Feature-Check:** Übungsbibliothek (`exlib`, Plan › Links) seit Zählstart 30.11. nie geöffnet → im Monats-Check 1.1. mit Abzeichen als Entfernen-Kandidat prüfen (nur mit Go).

### Mi 30.12.2026 – Arbeits-Lauf 08:34 (kurz)

- Kein neuer App-Sync seit 21.12. 10:49, keine Notizen/Kommentare/offenen PRs. Garmin-Sync 29.12. 15:27 UTC grün, Schlaf weiter nur bis 18.12., Stress bis 21.12. (steht unter «👉 DU»). Cockpit: Stand 22.12. aktuell (keine neuen Daten). Protokolle 28.12. archiviert.
- `coach.json`: «Mittwoch Ganzkörper laut Wochenplan, ausser gestern trainiert; leicht einsteigen» (kein `act`, Mo/Di unbekannt; Quelle P13 geprüft, Commit geprüft).
- **Feature-Check:** Zurück aus der Trainings-Ansicht (`wkclose`) 4× → behalten (Navigation, nötig).

### Di 29.12.2026 – Arbeits-Lauf 18:34 (kurz)

- Kein neuer App-Sync seit 21.12. 10:49, keine Notizen/Kommentare/offenen PRs. Garmin-Sync 29.12. 15:27 UTC grün, Schlaf/HRV weiter leer (steht unter «👉 DU»). `coach.json` von 08:34 gilt.
- **Feature-Check:** Übung entfernen im Training (`exrm`) 2× → behalten (selten, aber nötig bei vollem Gym).

### Di 29.12.2026 – Arbeits-Lauf 13:34 (kurz)

- Kein neuer App-Sync seit 21.12. 10:49, keine Notizen/Kommentare/offenen PRs. Garmin-Sync 29.12. 12:25 UTC grün, Schlaf/HRV aber weiter nur bis 18.–20.12. (steht unter «👉 DU»). `coach.json` von 08:34 gilt.
- **Feature-Check:** Stange wählen im Scheibenrechner (`plbar`) 2× vs. Scheibe wählen 7× → behalten (klein, gehört zum Rechner).

### Di 29.12.2026 – Arbeits-Lauf 08:34 (kurz)

- Kein neuer App-Sync seit 21.12. 10:49, keine Notizen/Kommentare/offenen PRs. Garmin-Sync zuletzt 28.12. 17:15 grün, Schlaf/HRV weiter veraltet, Tageswerte bis 21.12. (gestern gemeldet, steht unter «👉 DU»). Cockpit: Stand 22.12. aktuell (keine neuen Daten). Protokolle 27.12. archiviert.
- `coach.json`: «Gestern trainiert? Dann Ruhetag, sonst heute Ganzkörper, leicht einsteigen» (kein `act`, Mo unbekannt; Quelle P13 geprüft, Commit geprüft).
- **Feature-Check:** Abzeichen/Level (`badges`) nur 1× → im Monats-Check 1.1. mit Rekorde→Übung als Entfernen-Kandidat prüfen.

### Mo 28.12.2026 – Arbeits-Lauf 18:34 (kurz)

- Garmin-Sync 28.12. 17:15 UTC wieder grün (Billing + 429 vorbei). Uhr-Werte (Schlaf/HRV) aber nur bis 18.12. → Push «Garmin Connect öffnen». Kein App-Sync seit 21.12., keine Notizen/Kommentare/offenen PRs. `coach.json` KW 53 gilt.
- **Feature-Check:** Zeitraum-Umschalter Fortschritt (`statp`) 3× → behalten (klein, Woche als Standard reicht meist).

### Mo 28.12.2026 – Wochenbericht 17:37

- KW 52 ausgewertet (kein PR gemergt seit 18.12., kein App-Sync seit 21.12.). Wochenplan KW 53 wie `coach.json` (Mo · Mi · Sa Ganzkörper, Do frei).
- Garmin-Sync: Billing gelöst, jetzt Garmin-Rate-Limit (HTTP 429) beim Token. Neu unter «👉 DU»: App kurz öffnen; weiter offen: Muskeln bereit (seit 21.12.), Story (seit 18.12.).

### Mo 28.12.2026 – Arbeits-Lauf 13:34 (kurz)

- Kein neuer App-Sync seit 21.12. 10:49, keine Notizen/Kommentare/offenen PRs. Garmin-Sync seit 27.12. 13:59 ohne neuen Lauf (Billing, steht unter «👉 DU», Wochenbericht 17:37). `coach.json` KW 53 gilt.
- **Feature-Check:** «Alle Aufwärmsätze abhaken» (`wuall`) 1× vs. einzeln 12× → behalten (kleine Abkürzung, kein Platz).

### Mo 28.12.2026 – Arbeits-Lauf 08:34 (kurz)

- Kein neuer App-Sync seit 21.12. 10:49, keine Notizen/Kommentare/offenen PRs. Garmin-Sync: letzter Lauf 27.12. 13:59 Fehler (Billing, steht unter «👉 DU»). Cockpit: Stand 22.12. aktuell (keine neuen Daten). Protokolle 26.12. archiviert.
- **Wochenplan KW 53** in `coach.json` (n36): Mo · Mi · Sa Ganzkörper, Do Neujahr frei, Alternative Di · Fr · So falls Sonntag trainiert; `heute` bedingt Ganzkörper (kein `act`, Wochenende unbekannt; Quelle P13 geprüft, Commit geprüft).
- **Feature-Check:** Plan-Vorschlag «Übernehmen» (`applysuggest`) 2× genutzt → behalten.

### So 27.12.2026 – Arbeits-Lauf 18:34 (kurz)

- Kein neuer App-Sync seit 21.12. 10:49, keine Notizen/Kommentare/offenen PRs. Garmin-Sync 27.12. 13:59 wieder fehlgeschlagen (Billing, steht unter «👉 DU»). `coach.json` (bedingt Ganzkörper) gilt; Wochenplan KW 53 morgen 08:34. Protokolle 25.12. archiviert.
- **Feature-Check:** 👍/👎 nach dem Training (`betafb`) erscheint nur bei aktiven Tests (zurzeit keine) → behalten, stört nicht.

### So 27.12.2026 – Arbeits-Lauf 13:34 (kurz)

- Kein neuer App-Sync seit 21.12. 10:49, keine Notizen/Kommentare/offenen PRs. Garmin-Sync 27.12. 11:07 wieder nicht gestartet (Job ohne Schritte, Billing; gestern gemeldet, steht unter «👉 DU»). `coach.json` (bedingt Ganzkörper) gilt.
- **Feature-Check:** Training verwerfen (`discard`) selten getippt → behalten (Schutzfunktion, klein).

### So 27.12.2026 – Arbeits-Lauf 08:34 (kurz)

- Kein neuer App-Sync seit 21.12. 10:49, keine Notizen/Kommentare/offenen PRs. Garmin-Sync weiter gesperrt (letzte 3 Läufe 26.12. Fehler, Billing; steht unter «👉 DU», gestern gemeldet). Cockpit: Stand 22.12. aktuell (keine neuen Daten). Protokolle 24.12. archiviert.
- `coach.json`: «Gestern nicht trainiert? Dann Ganzkörper, sonst Ruhetag» (kein `act`, Sa unbekannt; Quelle P13 geprüft, Commit geprüft).
- **Feature-Check:** Rekord → Übung öffnen (`gorec`/`recex`) nur 1× → im Monats-Check 1.1. mit Abzeichen prüfen.

### Sa 26.12.2026 – Arbeits-Lauf 18:34 (kurz)

- **Eingang:** «21.12 stimmt» → `coach.json` n35 «Mittwoch fiel aus» (heute Ganzkörper, sonst Sonntag; Commit geprüft), Eintrag erledigt.
- **Sync-Wächter:** «Billing erledigt» geprüft – Garmin-Sync per Hand gestartet, startet weiter nicht (Billing-Sperre) → Push. Keine offenen PRs/Kommentare, kein neuer App-Sync.
- **Feature-Check:** Aufwärmen «alle abhaken» (`wuall`) nur 1× → im Monats-Check 1.1. mit `wuedit` prüfen. Protokolle 23.12. archiviert.

### Sa 26.12.2026 – Arbeits-Lauf 13:34 (kurz)

- **Sync-Wächter:** Garmin-Sync 26.12. 11:55 nicht gestartet (Billing: Zahlung fehlgeschlagen oder Ausgabenlimit, wie 16.12.) → Push an Janis. Kein neuer App-Sync seit 21.12. 10:49 (in den Push als Handgriff), keine Notizen/Kommentare/offenen PRs. `coach.json` (Ganzkörper) gilt.

### Sa 26.12.2026 – Arbeits-Lauf 08:34 (kurz)

- Kein neuer App-Sync seit 21.12. 10:49, keine Notizen/Kommentare/offenen PRs. Garmin-Sync heute noch nicht gelaufen (gestern 14:19 ok), Schlaf/HRV weiter leer (steht unter «👉 DU»). Cockpit: Stand 22.12. aktuell (keine neuen Daten). Protokolle 22.12. archiviert.
- `coach.json`: heute Ganzkörper (`act` `start:r_k3`, wie Wochenplan; Quelle P5 geprüft), Commit geprüft.
- **Feature-Check:** Garmin neu laden (`garminreload`) nur 1× getippt – Daten kommen per Automatik → behalten (klein, hilft bei Lücken), im Monats-Check 1.1. mitprüfen.

### Fr 25.12.2026 – Arbeits-Lauf 18:34 (kurz)

- Kein neuer App-Sync seit 21.12. 10:49, keine Notizen/Kommentare/offenen PRs. Garmin-Sync 25.12. 14:19 ok, Schlaf weiter leer (steht unter «👉 DU»). `coach.json` (Ruhetag) gilt; `heute` für Sa setzt der Lauf 08:34.
- **Feature-Check:** Aufwärmsätze anpassen (`wuedit`, PR #59) nur 1× getippt → im Monats-Check 1.1. mit Abzeichen und Trainings-Liste prüfen.

### Fr 25.12.2026 – Arbeits-Lauf 13:34 (kurz)

- Kein neuer App-Sync seit 21.12. 10:49, keine Notizen/Kommentare/offenen PRs. Garmin-Sync 25.12. 12:28 ok, Schlaf weiter leer (steht unter «👉 DU»). `coach.json` (Ruhetag) gilt.
- **Feature-Check:** Satz/Übung entfernen im Training (`exrmset`/`exrm`) wird genutzt → behalten.

### Fr 25.12.2026 – Arbeits-Lauf 08:34 (kurz)

- Kein neuer App-Sync seit 21.12. 10:49, keine Notizen/Kommentare/offenen PRs. Garmin-Sync heute noch nicht gelaufen (gestern 14:24 ok), Schlaf/Body Battery weiter leer (steht unter «👉 DU»). Cockpit: Stand 22.12. aktuell (keine neuen Daten). Protokolle 21.12. archiviert.
- `coach.json`: Ruhetag, Sa Ganzkörper, kein Raten zum Mi (kein `act`, Commit geprüft).
- **Feature-Check:** Notizen an Jarvis (`jnote`/`jnsave`) werden genutzt → behalten.

### Do 24.12.2026 – Arbeits-Lauf 18:34 (kurz)

- Kein neuer App-Sync seit 21.12. 10:49, keine Notizen/Kommentare/offenen PRs. Garmin-Sync 24.12. 14:24 ok, Schlaf/Body Battery weiter leer (steht unter «👉 DU»). `coach.json` (Ruhetag) gilt; `heute` für Fr setzt der Lauf 08:34.
- **Feature-Check:** Trainings-Liste im Fortschritt (`statsub.tr`) nur 1× getippt → im Monats-Check 1.1. mit Kalender/Abzeichen prüfen.

### Do 24.12.2026 – Arbeits-Lauf 13:34 (kurz)

- Kein neuer App-Sync seit 21.12. 10:49, keine Notizen/Kommentare/offenen PRs. Garmin-Sync 24.12. 11:25 ok, Schlaf/Body Battery weiter leer (steht unter «👉 DU»).
- `coach.json`: `heute` widersprach sich (Ruhetag + «heute nachholen») und behauptete den Ausfall vom Mi → «Falls gestern ausgefallen: morgen nachholen» (Commit geprüft).
- **Feature-Check:** Körper-Ansicht (`statsub.body`) wird genutzt → behalten.

### Do 24.12.2026 – Arbeits-Lauf 08:34 (kurz)

- Kein neuer App-Sync seit 21.12. 10:49 (Mi-Training unbekannt), keine Notizen/Kommentare/offenen PRs. Garmin-Sync 23.12. 14:22 ok, Schlaf weiter leer (steht unter «👉 DU»). Cockpit: Stand 22.12. aktuell (keine neuen Daten).
- `coach.json`: Ruhetag, Sa Ganzkörper, Mi ggf. nachholen (kein `act`, Commit geprüft).
- **Feature-Check:** Rekorde (`statsub.rec`) werden genutzt → behalten.

### Mi 23.12.2026 – Arbeits-Lauf 18:34 (kurz)

- Kein neuer App-Sync seit 21.12. 10:49, keine Notizen/Kommentare/offenen PRs. Garmin-Sync 23.12. 14:22 ok, Schlaf/Body Battery weiter leer (steht unter «👉 DU»). `coach.json` (heute Ganzkörper) gilt; `heute` für Do setzt der Lauf 08:34.
- **Feature-Check:** Übung tauschen im Training (`cswap`) wird genutzt → behalten.

### Mi 23.12.2026 – Arbeits-Lauf 13:34 (kurz)

- Kein neuer App-Sync seit 21.12. 10:49, keine Notizen/Kommentare/offenen PRs. Garmin-Sync 23.12. 11:25 ok, Schlaf/Body Battery weiter leer (steht unter «👉 DU»). `coach.json` (heute Ganzkörper) gilt.
- **Feature-Check:** Aufwärmsätze abhaken (`wucheck`) wird genutzt → behalten.

### Mi 23.12.2026 – Arbeits-Lauf 08:34 (kurz)

- Kein neuer App-Sync seit 21.12. 10:49, keine Notizen/Kommentare/offenen PRs. Garmin-Sync heute noch nicht gelaufen (gestern 14:38 ok), Uhr-Daten weiter leer (steht unter «👉 DU»).
- `coach.json`: heute Ganzkörper (`act` `start:r_k3`, App rechnet gleich: Schnitt 2/Woche), Commit geprüft. Cockpit: Stand 22.12. ist aktuell (keine neuen Daten).
- **Feature-Check:** Fortschritts-Diagramm (`chart`) wird genutzt → behalten.

## Tagesprotokolle 22.12.2026

### Di 22.12.2026 – Arbeits-Lauf 18:34 (kurz)

- Kein neuer App-Sync seit 21.12. 10:49, keine Notizen/Kommentare/offenen PRs. Garmin-Sync 22.12. 14:38 ok, Uhr-Daten weiter leer (steht unter «👉 DU»). `coach.json` (Ruhetag, morgen Ganzkörper) gilt; `heute` für Mi setzt der Lauf 08:34.

### Di 22.12.2026 – Arbeits-Lauf 13:34 (kurz)

- Kein neuer App-Sync seit 21.12. 10:49, keine Notizen/Kommentare/offenen PRs. Garmin-Sync 22.12. 11:28 ok, Uhr-Daten weiter leer (steht unter «👉 DU»). `coach.json` (Ruhetag, morgen Ganzkörper) gilt.
- **Feature-Check:** Tagesform im Training (`tfon`/`tfoff`) seit 9.12. nie getippt – erscheint nur bei schwacher Erholung, ohne Uhr-Daten kein Urteil → im Monats-Check 1.1. erneut prüfen.

### Di 22.12.2026 – Arbeits-Lauf 08:34 (kurz)

- Kein neuer App-Sync seit 21.12. 10:49, keine Notizen/Kommentare/offenen PRs. Garmin-Sync heute noch nicht gelaufen (gestern 16:15 ok). Story und «Muskeln bereit» warten auf Antwort.
- `coach.json`: `heute` Ruhetag, morgen Ganzkörper (Rudern 3 Sätze, Startgewicht neue Übungen aus Satz 2 – gegen Daten geprüft, Commit geprüft). Cockpit mit dem Training vom 21.12. aktualisiert, alte Assets gelöscht.
- **Feature-Check:** Übungs-Info (`exinfo`) wird genutzt → behalten.

## Tagesprotokolle 21.12.2026

### Mo 21.12.2026 – Arbeits-Lauf 18:34 (kurz)

- Kein neuer App-Sync seit 10:49, keine Notizen/Kommentare/offenen PRs. Garmin-Sync 16:15 erfolgreich, Uhr-Daten weiter leer (steht unter «👉 DU»). `coach.json` (morgen Pause, Mi Ganzkörper) gilt. Story und «Muskeln bereit» warten auf Antwort.
- **Feature-Check:** Geräte-Einstellungen (`gearedit`/`gearadd`) werden genutzt → behalten. Abzeichen jetzt 1× getippt (war nie) → im Monats-Check 1.1. mitzählen.

### Mo 21.12.2026 – Wochenbericht 17:37

- KW 51 ausgewertet (9 PRs live: #70–#78), Wochenplan KW 52 wie `coach.json` (Mo ✓ · Mi · Sa Ganzkörper). Alle drei Dateien von heute.
- Roadmap «Jetzt» leer, «Neu im Test» leer. Unter «👉 DU»: Uhr synchronisieren (Daten seit 19.12. leer), Story-Rückblick, Go «Muskeln bereit». Push.

### Mo 21.12.2026 – Arbeits-Lauf 13:34 (kurz)

- **App-Sync wieder da** (heute 10:10–11:49): Ganzkörper heute Vormittag synchronisiert → Punkt «App-Sync» für den Wochenbericht erledigt. Uhr-Daten (Schlaf, Body Battery) seit 19.12. weiter leer → bleibt für 17:37.
- `coach.json`: `heute` «Ganzkörper erledigt, Mi weiter» (ohne `act`), n34 Startgewicht neue Übungen; alte Quelle «P13 · doppelte Progression» war falsch zugeordnet → jetzt P2/P5 (Commits geprüft). Keine Notizen, keine offenen PRs. Cockpit morgen 08:34.
- **Feature-Check:** «Trainingstage im Kalender» (`iksheet`) seit 11.12. nie geöffnet → Kandidat, im Monats-Check 1.1. mit Fotos/Abzeichen/Story fragen.

### Mo 21.12.2026 – Arbeits-Lauf 08:34 (kurz)

- Kein neuer App-Sync seit 15.12. abends (6 Tage), keine Notizen/Kommentare/offenen PRs. Uhr-Daten seit 19.12. leer, Garmin-Sync heute noch nicht gelaufen. Cockpit: keine neuen Daten.
- **Wochenplan KW 52** in `coach.json` (n33): Mo · Mi · Sa Ganzkörper (Feiertage, zwei reichen). `heute` Ganzkörper (`act` `start:r_k3`, App rechnet gleich: Schnitt 2/Woche), Commit geprüft. App-Sync + Uhr kommen heute 17:37 im Wochenbericht unter «👉 DU». Story-Frage offen.
- **Feature-Check:** Pausenzeit anpassen (`restp`) wird im Training genutzt → behalten.

## Tagesprotokolle 20.12.2026

### So 20.12.2026 – Arbeits-Lauf 18:34 (kurz)

- Kein neuer App-Sync seit 15.12. abends, keine Notizen/Kommentare/offenen PRs. Garmin-Sync 20.12. 12:52 erfolgreich, Uhr-Daten weiter leer. `coach.json` (Ruhetag) gilt. Story-Frage offen. Uhr + App-Sync kommen Mo im Wochenbericht unter «👉 DU».
- **Feature-Check:** RIR-Eingabe (`rir`) wird im Training genutzt → behalten.

### So 20.12.2026 – Arbeits-Lauf 13:34 (kurz)

- Kein neuer App-Sync seit 15.12. abends, keine Notizen/Kommentare/offenen PRs. Garmin-Sync 20.12. 10:04 erfolgreich, aber Uhr-Daten (Schlaf, Body Battery) seit 19.12. leer – Uhr synchronisiert nicht. Beides im Wochenbericht Mo fragen. `coach.json` gilt. Story-Frage offen.
- **Feature-Check:** Fortschritts-Fotos (`phadd`/`phguide`) seit Zählstart 30.11. nie getippt → Kandidat, im Monats-Check 1.1. mit Abzeichen und Story fragen.

### So 20.12.2026 – Arbeits-Lauf 08:34 (kurz)

- Kein neuer App-Sync seit 15.12. abends (Sa-Training unbekannt), keine Notizen/Kommentare/offenen PRs. Garmin: Sync heute noch nicht gelaufen, Uhr-Daten für 19.12. leer. Cockpit: keine neuen Daten.
- `coach.json`: Sonntag Ruhetag, Ganzkörper nachholen falls Sa ausgefallen (kein `act`, Commit geprüft). Story-Frage offen.
- **Feature-Check:** Monats-Bilanz seit 10.12. nie geöffnet (Knopf ganz unten in Fortschritt) → im Monats-Check 1.1. mit der Story-Frage zusammen prüfen.

## Tagesprotokolle 18.–19.12.2026

### Sa 19.12.2026 – Arbeits-Lauf 18:34 (kurz)

- Kein neuer App-Sync seit 15.12. abends, keine Notizen/Kommentare/offenen PRs. Garmin-Sync 19.12. 13:47 erfolgreich (Schlaf letzte Nacht weiter leer, keine Aktivität heute). `coach.json` gilt. Story-Frage offen.
- **Feature-Check:** Coach «Gerät besetzt» – 4× getippt, 2× Alternative übernommen → behalten.

### Sa 19.12.2026 – Arbeits-Lauf 13:34 (kurz)

- Garmin-Sync 19.12. 09:59 erfolgreich (Schlaf der letzten Nacht noch leer – Uhr noch nicht synchronisiert). Kein neuer App-Sync seit 15.12. abends, keine Notizen/Kommentare/offenen PRs. `coach.json` (Ganzkörper) gilt. Story-Frage offen.
- **Feature-Check:** Scheibenrechner – wird im Training genutzt → behalten.

### Sa 19.12.2026 – Arbeits-Lauf 08:34 (kurz)

- Kein neuer App-Sync seit 15.12. abends, keine Notizen/Kommentare/offenen PRs. Story-Frage offen.
- `coach.json`: heute Ganzkörper (`act` `start:r_k3`, Commit geprüft). Garmin-Sync von heute noch nicht gelaufen (GitHub startet die Zeitpläne verspätet, gestern erst 10:29) → 13:34 prüfen. Cockpit: keine neuen Daten.
- **Feature-Check:** Erholung bei veralteten Garmin-Daten – App nutzt nur Werte von letzter Nacht, sonst «Keine Daten von letzter Nacht» + Hinweis → klar genug, Backlog-Punkt erledigt.

### Fr 18.12.2026 – Arbeits-Lauf 18:34

- **Live:** [PR #78](https://github.com/Geissi23/Kraftwerk/pull/78) neue Coach-Antworten auf der Übersicht (CI grün, Pages veröffentlicht). Vorschau auf main zurückgesetzt.
- Kein neuer App-Sync seit 15.12. abends, keine Notizen/Kommentare. `coach.json` (Ruhetag, Sa Ganzkörper) gilt. Story-Frage offen.
- **Feature-Check:** Abzeichen (`badges`) seit Zählstart 30.11. nie getippt → Kandidat zum Entfernen, im Monats-Check 1.1. mit mehr Daten fragen.

### Fr 18.12.2026 – Arbeits-Lauf 13:34 (kurz)

- **Garmin-Sync läuft wieder** (18.12. 10:29 erfolgreich, Daten bis heute) → Punkt unter «👉 DU» erledigt. Erholung: gut → `coach.json` n32 «Uhr-Daten wieder da», Sa Ganzkörper normal (Commit geprüft).
- Kein neuer App-Sync seit 15.12. abends, keine Notizen/Kommentare. #78 CI grün, live 18:34. Story-Frage offen.
- **Feature-Check:** Erholungs-Anzeige aus Garmin – war 10 Tage ohne frische Daten, die App zeigte das nicht deutlich → Backlog: Hinweis «Uhr-Daten veraltet» prüfen.

### Fr 18.12.2026 – Arbeits-Lauf 08:34 (kurz)

- Kein neuer App-Sync seit 15.12. abends (Do-Training unbekannt), keine Notizen/Kommentare. #78 CI grün, live wie geplant 18:34.
- Garmin-Sync 17.12. 13:47 wieder fehlgeschlagen (Billing, steht unter «👉 DU»). `coach.json`: Ruhetag, Sa Ganzkörper (Commit geprüft). Cockpit: keine neuen Daten.
- **Feature-Check:** Story-Rückblick seit Zählstart 30.11. nie getippt – aber nur 1.–7.12. auf der Übersicht sichtbar (sonst nur über Monats-Bilanz › «Als Story», Bilanz auch nie geöffnet) → zu früh fürs Urteil; Optionen an Janis (Chat 18.12.).

## Tagesprotokolle 17.12.2026

### Do 17.12.2026 – Arbeits-Lauf 18:34

- **Vorschau:** [PR #78](https://github.com/Geissi23/Kraftwerk/pull/78) Coach-Karte zeigt ungelesene Antworten auf Notizen («Neue Antwort: …»), weg nach Öffnen der Coach-Seite; Merkliste nur lokal. Tests lokal grün. Live Fr 18:34.
- Kein neuer App-Sync seit 15.12. abends, keine Notizen/Kommentare. Garmin-Sync 17.12. 14:47 wieder fehlgeschlagen (Billing, steht unter «👉 DU»). `coach.json` (Ganzkörper) gilt.
- **Feature-Check:** Coach-Antworten (n23–n31) – bisher praktisch unsichtbar → mit #78 verbessert.

### Do 17.12.2026 – Arbeits-Lauf 13:34

- **Live:** [PR #77](https://github.com/Geissi23/Kraftwerk/pull/77) Coach B Offline-Wissen (CI grün, Pages veröffentlicht). Vorschau auf main zurückgesetzt.
- `coach.json` Ganzkörper (`act` `start:r_k3`) jetzt wirklich geschrieben – der Lauf 08:34 hatte es nur protokolliert, nicht gepusht.
- Garmin-Sync 17.12. 10:55 wieder nicht gestartet (Billing) → weiter unter «👉 DU». Kein neuer App-Sync seit 15.12. abends, keine Notizen/Kommentare.
- **Feature-Check:** Coach «In Claude fragen» (#76) – erst seit gestern live, noch kein Sync danach → im Wochenbericht prüfen.

### Do 17.12.2026 – Arbeits-Lauf 08:34 (kurz)

- Kein neuer App-Sync seit 15.12. abends, keine Notizen/Kommentare. #77 CI grün, Merge wie geplant 13:34.
- Garmin-Sync 16.12. 17:36 wieder nicht gestartet (Billing), seither kein Lauf – steht unter «👉 DU».
- `coach.json`: heute Ganzkörper (`act` `start:r_k3`, gleich wie App: Schnitt 2/Woche). Cockpit: keine neuen Trainings → nichts hochgeladen.
- **Feature-Check:** Coach-Seite seit 2.12. nur 1× geöffnet (`coachpage`) – Antworten auf Notizen (n23–n31) dort wohl ungelesen. Idee für nächsten Push: neue Antwort als Hinweis auf der Coach-Karte der Übersicht.

## Tagesprotokolle 15.–16.12.2026

### Mi 16.12.2026 – Arbeits-Lauf 18:34

- **Live:** [PR #76](https://github.com/Geissi23/Kraftwerk/pull/76) Coach «In Claude fragen» (Branch auf main nachgezogen, CI grün, Pages veröffentlicht).
- #77 auf main umgestellt (Rebase, Inhalt = Vorschau), Merge Do 13:34.
- Kein neuer App-Sync, keine Notizen/Kommentare. Garmin-Sync 16.12. 15:20 wieder nicht gestartet (Billing). `coach.json` (Ruhetag) gilt.
- **Feature-Check:** Notizen an Jarvis – rege genutzt (Haupt-Kanal für Wünsche) → behalten.

### Mi 16.12.2026 – Arbeits-Lauf 13:34

- **Live:** [PR #74](https://github.com/Geissi23/Kraftwerk/pull/74) Vergleich als Bild. CI grün, Pages veröffentlicht.
- **Vorschau:** #76 + #77 zusammen (`jarvis/vorschau-76-77`, Tests lokal grün). Merge #76 heute 18:34, #77 Do 13:34.
- Kein neuer App-Sync, keine Notizen/Kommentare. Garmin-Sync weiter blockiert (Billing, steht unter «👉 DU»). `coach.json` (Ruhetag) gilt.
- **Feature-Check:** Kalender-Abo (#65) – kein Zähler-Eintrag für die Einstellung; ob eingerichtet, im Wochenbericht fragen.

### Mi 16.12.2026 – Arbeits-Lauf 08:34

- **Gebaut:** [PR #77](https://github.com/Geissi23/Kraftwerk/pull/77) Coach B: beim Tippen der eigenen Frage bis zu 2 Kurzantworten aus P1–P16 (offline, Evidenz). CI grün. Vorschau nach Merge #76.
- **Sync-Wächter:** Garmin-Sync 16.12. 00:18 und 02:39 nicht gestartet – GitHub meldet fehlgeschlagene Zahlung oder Ausgabenlimit (Actions im privaten Repo). Push an Janis.
- Kein neuer App-Sync seit 15.12. abends, keine neuen Notizen. `coach.json`: Ruhetag, Do · Sa Ganzkörper. Cockpit aktualisiert (Di-Training).
- **Feature-Check:** Coach «Eigene Frage» – bisher 2 freie Fragen per Notiz, beide Wissensfragen (3/7, Pausenton) → Offline-Wissen (#77) deckt solche ab, Persönliches bleibt bei Claude/Jarvis.

### Di 15.12.2026 – Arbeits-Lauf 18:34

- **Live:** [PR #75](https://github.com/Geissi23/Kraftwerk/pull/75) Pausenton −4 dB, Lautstärke-Regler sitzt nach dem Begrenzer (vorher 50 % ≈ 100 %). CI grün, Pages veröffentlicht.
- **Vorschau:** [PR #76](https://github.com/Geissi23/Kraftwerk/pull/76) Coach «Eigene Frage» → «In Claude fragen» (vorausgefüllt + Zwischenablage). Zusammen mit #74 in der Sammel-Vorschau `jarvis/vorschau-74-76`. Merge #74 Mi 13:34, #76 Mi 18:34.
- App-Sync: Training Di 15.12. (Unterkörper) und 2 Notizen. `coach.json`: Lob Beine (n30), Pausenton-Antwort (n31), heute erledigt, Do · Sa Ganzkörper.
- **Feature-Check:** Lautstärke-Regler – gemessen fast wirkungslos (Begrenzer davor) → behoben in #75.

### Di 15.12.2026 – Arbeits-Lauf 13:34

- **Live:** [PR #71](https://github.com/Geissi23/Kraftwerk/pull/71) bewegtes Gewicht + wahrer Vergleich («71 ok»). [PR #72](https://github.com/Geissi23/Kraftwerk/pull/72) Eiweiss-Tracker entfernt
  (Übersicht 3 Kacheln, «Diese Woche» breit; Daten bleiben). [PR #73](https://github.com/Geissi23/Kraftwerk/pull/73) Plan v9: Ganzkörper Lat Pulldown (enger Griff) → Lat Pulldown (Kabel), 3 × 10–12 bleibt.
  CI grün, Pages veröffentlicht, Tests auf main lokal grün.
- **Vorschau:** [PR #74](https://github.com/Geissi23/Kraftwerk/pull/74) Vergleich als Bild (15 Linien-Icons, so viele wie Stück). Merge Mi 16.12. 13:34.
- `coach.json`: `vorschlag` v1 entfernt, Nachricht n29 (Latzug normaler Griff). Kein neuer App-Sync, keine neuen Notizen. Garmin: noch nichts nach 8.12. (Antwort «Uhr ok» kam nach dem Sync).
- **Feature-Check:** Eiweiss-Tracker (seit 27.11. nie genutzt) → entfernt mit Go.

### Di 15.12.2026 – Arbeits-Lauf 08:34

- **Live:** [PR #70](https://github.com/Geissi23/Kraftwerk/pull/70) Pausenton deutlich lauter (Begrenzer statt Kompressor, Ton hält den Pegel; ~+14 dB gemessen). CI grün, Pages veröffentlicht.
- **Vorschau:** [PR #71](https://github.com/Geissi23/Kraftwerk/pull/71) Abschluss zeigt immer die bewegten Tonnen + Vergleich, der höchstens 10 % danebenliegt (neu T-Rex). Merge Mi 16.12. 08:34.
- App-Sync: Training Mo 14.12. (Oberkörper statt geplantem Ganzkörper) und 6 Notizen angekommen. `coach.json`: Ruhetag, Do · Sa Ganzkörper, 5 Antworten.
- Garmin: Schlaf/HRV/Stress weiter nur bis 8.12. (steht unter «👉 DU»). Cockpit aktualisiert (Trainings, Übungen, Muskeln).
- **Feature-Check:** Coach wählt das Training (#66, `act` Ganzkörper) – Janis machte trotzdem Oberkörper. Beobachten, ob «Heute dran» übersehen wird oder bewusst anders gewählt.

## Tagesprotokolle 13.–14.12.2026

### Mo 14.12.2026 – Arbeits-Lauf 18:34 (kurz)

- Nichts fällig: kein neuer App-Sync seit 13.12. abends (heutiges Training noch nicht da), keine neuen Notizen, keine offenen PRs, Pages grün. Garmin unverändert (Lücke seit 9.12., steht im Wochenbericht unter «👉 DU»). `coach.json` gilt.
- **Feature-Check:** Coach «Gerät besetzt» mit Übungstausch wird im Training genutzt → behalten.

### Mo 14.12.2026 – Arbeits-Lauf 13:34 (kurz)

- Nichts fällig: kein neuer App-Sync seit 13.12. abends, keine neuen Notizen, keine offenen PRs/Kommentare, CI und Pages grün. Garmin-Sync 13.12. ohne Fehler. `coach.json` (heute Ganzkörper) gilt.
- **Feature-Check:** Monats-Bilanz (live seit 10.12.) laut `use` noch nie geöffnet – zu früh fürs Urteil, im Monats-Check 1.1. erneut prüfen (dann ist die Karte für Dezember am natürlichsten Zeitpunkt).

### Mo 14.12.2026 – Arbeits-Lauf 08:34

- **Live:** [PR #68](https://github.com/Geissi23/Kraftwerk/pull/68) «Coach» und «Aufwärmen bereit» fest drin (Schalter weg). CI grün, Pages veröffentlicht. «Neu im Test» ist jetzt leer.
- App-Sync 13.12. abends angekommen: kein Training am Samstag. Woche 50 = 2 Trainings, Beine fast ganz ausgefallen.
- **Wochenplan KW 51** (`coach.json`): Mo · Do · Sa Ganzkörper (App schlägt bei unter ~2,25/Woche ohnehin Ganzkörper vor), heute `act` `start:r_k3`.
- Garmin: Schlaf/HRV/Ruhepuls weiter nur bis 8.12., Body Battery leer → im Push erneut unter «👉 DU». Cockpit: keine neuen Trainings → nichts hochgeladen.
- **Feature-Check:** Eiweiss-Tracker seit 27.11. nie benutzt (keine Einträge, keine eigenen Portionen) → Frage «1-Tipp-Check oder weg» im Push.

### So 13.12.2026 – Arbeits-Lauf 18:34 (kurz)

- Nichts fällig (Merge #68 Mo 08:34, CI grün, mergebar). Kein neuer App-Sync seit 10.12. abends, keine Notizen/Kommentare, kein neuer Garmin-Sync seit 12.12. abends. `coach.json` gilt (Ruhetag); Montag-Wochenplan im Lauf 08:34.
- **Feature-Check:** Rekorde-Ansicht (Fortschritt › Rekorde, Übung öffnen) wird genutzt → behalten.

### So 13.12.2026 – Arbeits-Lauf 13:34 (kurz)

- Nichts fällig (Merge #68 Mo 08:34, CI grün inkl. WebKit). Kein neuer App-Sync seit 10.12. abends, keine Notizen, keine Kommentare, kein neuer Garmin-Sync. `coach.json` gilt (Ruhetag).
- **Feature-Check:** Scheibenrechner wird im Training genutzt (Rechner, Scheiben- und Stangenwahl) → behalten.

### So 13.12.2026 – Arbeits-Lauf 08:34

- **Neu:** [PR #68](https://github.com/Geissi23/Kraftwerk/pull/68) «Coach» und «Aufwärmen bereit» behalten (Termin Mo 14.12.): Schalter weg, Code bleibt, Tests lokal grün. Merge Mo 14.12. 08:34.
- Kein neuer App-Sync seit 10.12. abends (Samstag-Training fehlt), keine Notizen/Kommentare. Garmin-Lücke unverändert (Push gestern). `coach.json`: Ruhetag. Cockpit: keine neuen Daten.
- **Feature-Check:** Daumen-Rückmeldung nach dem Training: nur einmal genutzt (2.12.) – nach #68 ist nichts mehr im Test, also erscheint sie nicht mehr → behalten für künftige Tests.

## Tagesprotokolle 12.12.2026

### Sa 12.12.2026 – Arbeits-Lauf 18:34

- **Live:** [PR #66](https://github.com/Geissi23/Kraftwerk/pull/66) Coach wählt das Training von heute (24 h Vorschau ohne Einwand). CI grün (Chromium + WebKit), Pages veröffentlicht, Vorschau auf main zurückgesetzt.
  Testen: Übersicht zeigt heute «Ganzkörper» als «Heute dran» (aus `coach.json`).
- Kein neuer App-Sync seit 10.12. abends, keine neuen Notizen/Kommentare. Garmin: Tagesdaten nur bis 8.12., Schlaf-Abruf HTTP 504 → Push «Uhr synchronisieren».
- **Feature-Check:** Jarvis-Notizen werden genutzt (fast jede geöffnete Notiz wird gespeichert) → behalten.

### Sa 12.12.2026 – Arbeits-Lauf 13:34 (kurz)

- Nichts fällig (Merge #66 um 18:34, CI grün inkl. WebKit). Kein neuer App-Sync seit 10.12. abends, keine Notizen, keine Kommentare. Garmin-Lücke unverändert → Push 18:34.
- **Feature-Check:** Pausen-Anpassung (`restp`) wird im Training genutzt → behalten.

### Sa 12.12.2026 – Arbeits-Lauf 08:34

- **Live:** [PR #67](https://github.com/Geissi23/Kraftwerk/pull/67) Story-Rückblick zählt Zielwochen wie die Monats-Bilanz (nur volle Wochen), toter Code `reviewCard()` entfernt (Backlog). CI grün, Pages veröffentlicht.
- [PR #66](https://github.com/Geissi23/Kraftwerk/pull/66): main (#67) nachgezogen, Tests lokal grün, Vorschau aktualisiert → Merge heute 18:34.
- `coach.json`: heute Ganzkörper mit `heute.act` `start:r_k3` (stimmt mit `nextWhy()` überein), Nachricht «Uhr synchronisieren». Cockpit: keine neuen Daten seit 10.12. → nichts hochgeladen.
- Kein neuer App-Sync seit 10.12. abends, keine Notizen/Kommentare. Garmin: Schlaf/HRV/Body Battery fehlen seit 9.12. (Uhr nicht synchronisiert, Schlaf-Abruf HTTP 504) → im Push 18:34 unter «👉 DU».
- **Feature-Check:** Plan-Vorschlag «Übernehmen» (v1 seit 7.12.) noch nie getippt (`use`: kein `coachapply`) – wird wohl übersehen, weil die Coach-Seite selten offen ist. Beobachten bis Wochenbericht.

## Tagesprotokolle 11.12.2026

### Fr 11.12.2026 – Arbeits-Lauf 18:34

- **Live:** [PR #65](https://github.com/Geissi23/Kraftwerk/pull/65) Trainingstage im Kalender (24 h Vorschau ohne Einwand). CI grün, Pages veröffentlicht.
  Testen: Einstellungen › «Trainingstage im Kalender» in der Home-Bildschirm-App.
- **Vorschau:** [PR #66](https://github.com/Geissi23/Kraftwerk/pull/66) Coach wählt das Training von heute, main nachgezogen, Tests lokal grün. Live Sa 12.12. 18:34.
- Kein neuer App-Sync seit 10.12. abends, keine neuen Notizen/Kommentare. `coach.json` gilt (heute Pause, Sa Ganzkörper).
- **Feature-Check:** Fortschritt-Tab wird kaum geöffnet (Nutzungszähler) → Monats-Bilanz dort wird leicht übersehen. Idee: am Monatsanfang auf der Übersicht anbieten.

### Fr 11.12.2026 – Arbeits-Lauf 13:34 (kurz)

- Nichts fällig (Merge #65 und Vorschau #66 um 18:34). Kein neuer App-Sync seit gestern Abend, keine neuen Notizen oder Kommentare, CI von #65/#66 grün.
- Eingang «Vorschau auto» (Janis 11.12.) erledigt: gilt bereits unter «Arbeitsweise › Vorschau» (24 h, dann live) → aus «Eingang» entfernt.
- **Feature-Check:** Coach «Gerät besetzt» mit Tausch wird im Training genutzt → behalten.

### Fr 11.12.2026 – Arbeits-Lauf 08:34

- **Neu:** [PR #66](https://github.com/Geissi23/Kraftwerk/pull/66) Coach wählt das Training von heute (Offene Frage 10.12., Standard bauen): `heute.act`
  `start:<id>` macht das Training zu «Heute dran» und «Als Nächstes», nur am selben Tag und vor dem Training. Tests lokal grün. Vorschau ab 18:34 (nach Merge #65).
- `coach.json`: heute Pause, Samstag Ganzkörper mit Zielen. Cockpit aktualisiert (neues Training vom 10.12.).
- **Feature-Check:** Abschluss-Dialog «Training beenden?» – Do-Beintraining nach 10 Min. mit 1 Satz bewusst beendet (zwei Tipps nötig) → kein Datenverlust, Dialog bleibt.
- App-Sync 10.12. abends angekommen: Plan v8 ist da ✓, `coachApplied` leer (Vorschlag v1 weiter offen). Garmin: Schlaf/HRV für 9./10.12. fehlen (Uhr vermutlich nicht synchronisiert), beobachten.

## Tagesprotokolle 9.12.2026

### Mi 9.12.2026 – Arbeits-Lauf 18:34

- **Live:** [PR #60](https://github.com/Geissi23/Kraftwerk/pull/60) Tagesform (Frist ohne Einwand abgelaufen, CI grün, Pages veröffentlicht).
- **Live:** [PR #63](https://github.com/Geissi23/Kraftwerk/pull/63) Text beim Trainingsvorschlag rundet die Häufigkeit statt abzurunden (Backlog).
- **Vorschau:** [PR #62](https://github.com/Geissi23/Kraftwerk/pull/62) Monats-Bilanz, main nachgezogen, CI grün. Testen: Vorschau › Fortschritt › Training › unten.
- **Feature-Check:** Sofort-Hilfe «Coach» im Training wird genutzt (auch «Gerät besetzt» und Tausch) → behalten wie entschieden.
- Kein neuer App-Sync seit dem 7.12. abends, keine neuen Notizen, Garmin-Sync von heute steht noch aus. `coach.json` für Do (Beine) folgt im Lauf 08:34.

### Mi 9.12.2026 – Arbeits-Lauf 13:34

- **Live:** [PR #59](https://github.com/Geissi23/Kraftwerk/pull/59) Aufwärmsätze im Training anpassen (Frist ohne Einwand abgelaufen, CI grün, Pages veröffentlicht).
  Testen: im Training den Aufwärm-Kasten antippen, Gewicht/Wdh ändern – gilt auch nächstes Mal.
- [PR #60](https://github.com/Geissi23/Kraftwerk/pull/60) auf main nachgezogen (Tests grün), Merge um 18:34.
- **Neu:** [PR #62](https://github.com/Geissi23/Kraftwerk/pull/62) Monats-Bilanz (Fortschritt › Training › unten). Review-Agent: nichts Blockierendes, 6 Befunde behoben
  (leerer Monat, Monatsanfang, Monat vor dem ersten Training, Zeitumstellung, Scroll, Gewicht als Zahl). Vorschau ab 18:34.
- **Feature-Check:** Story-Rückblick seit Beginn des Nutzungszählers (2.12.) nie geöffnet → bleibt hinter «Als Story» in der Bilanz; Mitte Januar erneut prüfen.
- Kein neuer App-Sync seit dem 7.12. abends, keine neuen Notizen. `coach.json` gilt für heute.

### Mi 9.12.2026 – Arbeits-Lauf 08:34

- **Live:** [PR #56](https://github.com/Geissi23/Kraftwerk/pull/56) Coach-Plan-Vorschlag mit «Übernehmen» (Frist ohne Einwand abgelaufen). Vorher main (#61) eingearbeitet,
  CI grün (Chromium und WebKit), Pages hat veröffentlicht. Testen: Übersicht, unter der Coach-Karte steht der Latzug-Vorschlag.
- #59 und #60 auf den neuen Stand von main gebracht (nur noch ihr eigener Code im Diff), Vorschau zeigt #60. Merge #59 um 13:34, #60 um 18:34.
- `coach.json`: Wochenplan KW 50 neu (Do Beine). Cockpit aktualisiert. Kein neuer App-Sync seit dem 7.12. abends → Plan v8 und `coachApplied` noch offen.

## Tagesprotokolle 7.–8.12.2026

### Di 8.12.2026 – Arbeits-Lauf 18:34 (kurz)

- **#56 bereit für morgen:** main (#57/#58) eingearbeitet, CI grün (Chromium und WebKit). Reihenfolge #56 → #59 → #60 lokal als Squash durchgespielt:
  keine Konflikte, das Ergebnis ist derselbe Code wie in der Vorschau.
- **Geprüft:** Trainingsvorschlag der App für Mittwoch stimmt mit dem Coach überein (Ganzkörper), der Plan-Vorschlag `v1` wird in #56 und #60 richtig gelesen.
  Kein App-Sync seit dem 7.12. abends, keine neuen Notizen oder Kommentare, Garmin-Sync von heute ok. `coach.json` gilt bis heute Abend.
- Nichts live, keine neue Frage, kein Push.

### Di 8.12.2026 – Arbeits-Lauf 13:34

- **Vorschau:** [PR #60](https://github.com/Geissi23/Kraftwerk/pull/60) Tagesform: Ist die Erholung laut Garmin tief, bietet die App vor dem ersten Satz «1 Satz weniger» an,
  mit «Normal» zurück. Nie unter 2 Sätze, Gewichte bleiben. Bisher stand auf der Übersicht «lockerer», im Training passierte aber nichts.
  Behoben dabei: Der Hinweis oben (auch beim Comeback) wurde beim Öffnen weggescrollt.
- **Review-Agent:** nichts Blockierendes. Behoben: Satzzahl im Kopf, Doppeltipp auf «Normal», geändertes Gewicht, gleiche Übung zweimal im Training, Meldung nach «Normal».
  Bewusst offen: Nach einem Tag mit weniger Sätzen steigt das Gewicht nicht automatisch (wie beim Comeback). CI grün (Chromium und WebKit).
- Testen: erscheint nur an Tagen mit tiefer Erholung, sonst sieht man nichts davon.
- **Geprüft:** kein neuer App-Sync seit dem 7.12. abends, keine neuen Notizen oder Kommentare. #56 und #59 grün und mergebar, Fristen laufen. `coach.json` gilt.

### Di 8.12.2026 – Arbeits-Lauf 08:34

- **Live:** [PR #57](https://github.com/Geissi23/Kraftwerk/pull/57) Bugfix Vorgaben: Wdh nie unter dem letzten Mal; kein Vorschlag für anderes Gewicht, solange
  der Satz im Bereich liegt (± 1 Wdh); Vorschläge nehmen schon benutzte Gewichte; ohne Gewicht 1 Wdh mehr statt 1 kg.
- **Live:** [PR #58](https://github.com/Geissi23/Kraftwerk/pull/58) Bugfix Pausenton: Tonausgabe wird nach einem App-Wechsel erneuert. Ursache wahrscheinlich, aber auf
  dem iPhone nicht nachgestellt → beim nächsten Training prüfen, ob die Notiz wiederkommt.
- **Vorschau:** [PR #59](https://github.com/Geissi23/Kraftwerk/pull/59) Aufwärmsätze: Gewicht und Wdh im Kasten ändern, gilt auch nächstes Mal. Enthält auch #56.
- **Review-Agent** zu allen drei PRs: mehrere blockierende Befunde. #57/#58: alle behoben vor dem Merge. #59: alle behoben, CI siehe PR.
- **App-Notizen:** 4 neue vom Training am 7.12. (Aufwärmen, Pausenton im Hintergrund, Pausenton fehlt, Gewichtsvorschläge) → alle oben oder unter «Offene Fragen».
- **Sync-Wächter:** App und Garmin ok. Plan v8 war beim letzten Sync noch nicht auf dem Gerät (kommt beim nächsten Öffnen). Aktivitäten in `garmin.json` sind leer.
- `coach.json` (Antworten, Training vom 7.12., Wochenplan angepasst) und Cockpit aktualisiert.
- Testen: nächstes Training, Vorgaben und Pausenton nach einem Wechsel zu Spotify.

### Mo 7.12.2026 – Arbeits-Lauf 18:34

- **Live:** [PR #55](https://github.com/Geissi23/Kraftwerk/pull/55) Plan v8 (Go vom 7.12.). Vorher → Nachher im Ganzkörper: Sit-up 3 → 2 Sätze, neu am
  Schluss Wadenheben sitzend 2×10–15. Eigene Anpassungen und Verlauf bleiben (mit dem echten Datenstand lokal geprüft).
- **Vorschau:** [PR #56](https://github.com/Geissi23/Kraftwerk/pull/56) Der Coach schlägt eine Plan-Änderung vor, Janis tippt «Übernehmen» oder «Nein»
  (mit Rückgängig). Review-Agent: nichts Blockierendes, alle 7 Befunde behoben (wichtigster: Doppeltipp machte die Änderung sofort rückgängig). CI grün.
  Testen: Vorschau › Übersicht, unter der Coach-Karte (dort muss der Jarvis-Sync verbunden sein).
- **Sync-Wächter:** App-Sync von heute 18:33 ok. Das für Sonntag angekündigte Schultern-&-Arme-Training ist nicht gespeichert → in `coach.json`
  erwähnt, sonst erledigt. Garmin liefert wieder, Erholung «normal». Keine neuen App-Notizen, 👍/👎 oder Kommentare.
- `coach.json`: Tagesbotschaft abends, Nachricht zu den Waden, erster Plan-Vorschlag (die Live-App ignoriert das Feld bis zum Merge).

## Eingang 6.12.2026 (erledigt)

- **6.12. Janis (Lauf-Chat):** Diese Woche Oberkörper + Ganzkörper, Beine mit Muskelkater – «was heute trainieren?» → beantwortet:
  Bonus Schultern & Arme ohne Wadenheben/Schrägbank (4 Übungen), Ganzkörper Di/Mi wenn die Beine frei sind. `coach.json` 6.12. angepasst.
  Nächster Lauf: Training auswerten, Wochenplan Mo danach ausrichten (nicht stur «Mo Ganzkörper»).
  Rückfrage «warum nicht Oberkörper?» beantwortet (Brust/Rücken gestern hart) → **Janis: «Dann mache ich Schultern und Arme»**.
- **6.12. Frage von Janis (Lauf-Chat):** «Das Schulter & Arm Programm ist mehr ein Ganzkörperprogramm oder nicht?» → beantwortet: kein
  Ganzkörper (keine Oberschenkel, kein Latzug/Rudern, kein Rumpf), aber zwei Fremdkörper: Schrägbankdrücken (v. a. Brust) und Wadenheben.
  Vorschlag (Standard, Frist Mo 7.12. 08:34): Bonus zu echtem Schultern & Arme machen – Schrägbankdrücken → Schulterdrücken (Kurzhantel),
  Wadenheben → Hammer Curl (Kurzhantel); Rest bleibt. Per Plan-Update-PR, Janis' eigene Anpassungen bleiben. Bonus bisher nie gemacht.
  → **PR #52 (Plan v7) bereit, Tests lokal grün; Merge Mo 7.12. 08:34 ohne Einwand.**

## Tagesprotokolle 5.12.2026 (Abend)

### Sa 5.12.2026 – Arbeits-Lauf 18:34

- Neues Training heute 13:32 (Ganzkörper, synchronisiert 14:26). Plan v6 im Gym bestätigt: Seated Row Satz für Satz, 90 s Pause, kein Sprung.
  2 von 7 Übungen ausgelassen (Reverse Fly, Beinbeuger) – einmalig, beobachten. Keine neuen Notizen/👍👎, keine PRs/Kommentare, Pages grün.
- **Fehler gefunden:** `coach.json` empfahl seit 4.12. Unterkörper, die App («Was ist dran», Split nach Häufigkeit #42) aber Ganzkörper –
  Janis folgte der App. `coach.json` korrigiert (heute erledigt, Mo wieder Ganzkörper), Nachricht mit Erklärung + Lob. Regel unter Roadmap 0 ergänzt.
- Erholung: HRV ausgeglichen, Schlaf der letzten Nacht noch nicht synchronisiert → «normal». Cockpit: morgen im ersten Lauf (neues Training).
- Kritischer Blick (Plan v6 ohne Supersätze): Ziel erfüllt; Dauer mit 5 Übungen knapp unter 1 h – falls Ganzkörper wiederholt gekürzt wird,
  im Wochenplan Mo 7 → 6 Übungen erwägen. Kein Push.

## Tagesprotokolle 5.12.2026 (Vormittag)

### Sa 5.12.2026 – Arbeits-Lauf 13:34 (kurz)

- Sync-Wächter: Jarvis-Sync heute 13:24 ok – App geöffnet, Plan v6 auf dem Gerät sauber migriert (keine Supersätze, Pause 90 s,
  eigene Abweichungen erhalten). Noch kein neues Training, keine neuen Notizen, keine PRs/Kommentare, Pages grün.
- `coach.json` 5.12. («heute oder morgen») passt weiter, Garmin-Sync von heute folgt am Nachmittag. Kein Push.

### Sa 5.12.2026 – Arbeits-Lauf 08:34 (kurz)

- Kein Training seit 2.12. (Unterkörper vom Fr ausgefallen), keine neuen App-Notizen, keine offenen PRs/Kommentare, CI und Pages grün.
- Garmin-Sync 4.12. ok (Nacht auf heute noch nicht da). Erholung: Schlaf ok, Stress tief → «normal».
- Coach: `coach.json` Tagesbotschaft 5.12. (Unterkörper weiter dran, heute oder morgen). Cockpit: Datensätze neu erzeugt – identisch → nur Zeitstempel.
- Kritischer Blick (Coach im Training, Nutzung 2.12.): «Gerät besetzt» zweimal getippt, einmal getauscht, Coach-Knopf mehrfach → wird im Gym
  wirklich genutzt, behalten. Bewusst nichts Neues gebaut (Plan v6 noch ungetestet). Kein Push.

## Tagesprotokolle 4.12.2026

### Fr 4.12.2026 – Arbeits-Lauf 13:34

- Keine neuen App-Notizen, kein neues Training seit 2.12. (Unterkörper heute noch offen), keine offenen PRs/Kommentare, CI und Pages grün.
- Roadmap 0b «Was ist dran» geprüft: steckt schon in `nextRoutine()` (längste Lücke zuerst) → als erledigt markiert, kein PR.
- `coach.json` 4.12. passt, Cockpit heute schon aktualisiert. Bewusst nichts Neues gebaut: Janis trainiert heute zum ersten Mal mit
  Plan v6 und Pause unten – erst seine Rückmeldung abwarten. Kein Push.

### Fr 4.12.2026 – Arbeits-Lauf 08:34

- **Live: PR #46 https://github.com/Geissi23/Kraftwerk/pull/46** Wasser aus der Eiweiss-Karte (Frist abgelaufen, kein Einwand, CI grün,
  Pages veröffentlicht; alte Wasser-Werte bleiben gespeichert). Vorschau auf `main` zurückgesetzt. Rückgängig: PR #46 zurücksetzen.
- Keine neuen App-Notizen, kein neues Training seit 2.12., keine PR-Kommentare. Garmin-Sync 4.12. ok.
- Erholung: HRV ausgeglichen, Schlaf ok, Ruhepuls wieder normal → «normal». Heute Unterkörper (erstes Training mit Plan v6).
- Coach: `coach.json` – Tagesbotschaft 4.12. (Unterkörper, Gewichte vom letzten Mal) + Nachricht «Wasser ist raus».
- Cockpit: alle vier Datensätze neu erzeugt und verglichen – identisch → nur Zeitstempel.
- Kritischer Blick (Eiweiss-Karte nach #46): Code sauber, nur ungenutzte Wasser-Farbe im CSS übrig – harmlos, beim nächsten
  Eiweiss-PR mit entfernen. Eiweiss-Nutzung selbst erst am 14.12. bewerten.

## Tagesprotokolle 3.12.2026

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

## Tagesprotokolle 2.12.2026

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

## Tagesprotokolle 1.12.2026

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

## Tagesprotokolle 28.11.–30.11.2026

### Mo 30.11.2026 – Arbeits-Lauf 18:34

- **Live:** #44 Nutzungszähler (Frist abgelaufen, CI grün, Pages veröffentlicht). Unsichtbar → kein Push.
- #43 (Vorschau): `main` hineingeführt, Tests grün, Vorschau neu gebaut. Live Di 1.12. 13:34 ohne Einwand.
- **PR #45** Coach-Karte + Coach-Seite (liest `coach.json`, hinter dem bestehenden Schalter «Coach», kein vierter Schalter). Review-Agent:
  nichts blockierend; behoben: Schalter-Text nannte nur den Trainings-Knopf, Frage wurde beim Löschen einer alten Notiz zur normalen
  Notiz, Cache wird beim Start neu geprüft, Knopf «Aktualisieren». Vorschau erst nach #43 (nur ein Vorschau-Pfad).
- Daueraufgaben: kein neues Training (Sync 12:35), keine neuen App-Notizen, Garmin-Sync heute 15:18 ok. `coach.json` unverändert
  (Botschaft von heute passt). Cockpit nur im ersten Lauf.
- Kritischer Blick (Notiz an Jarvis): der Text versprach noch «Arbeits-Lauf Mo, Mi, Fr» – seit 27.11. falsch. Kleine Texte veralten
  still; bei jeder Änderung der Arbeitsweise die App-Texte mit `grep` prüfen.

### Mo 30.11.2026 – Arbeits-Lauf 13:34

- **Live:** #38 Eiweiss-Portionen, #39 Aufwärmsätze, #40 Aufwärmen bereit (Neu im Test), #41 Coach im Training (Neu im Test), #42 Split
  nach Häufigkeit. Gemergt über die Zwischenstände des Sammel-Branchs (PR-Branches vorgespult, CI auf allen vier parallel grün,
  #39 mit #40 zusammen). `main` = Sammel-Branch (Diff leer), Pages veröffentlicht.
- PR #43 auf `main` umgestellt, `main` hineingeführt, Tests grün → **Vorschau** (Label), live Di 1.12. 13:34 ohne Einwand.
- PR #44 Nutzungszähler (Review-Agent: Speichern bei jedem Tipp, Zähler gingen beim Import verloren, Prototyp-Schlüssel, keine
  Schlüssel-Obergrenze – alles behoben). Merge um 18:34 nach Fristablauf.
- Daueraufgaben: Jarvis-Sync heute 12:35 ok (kein neues Training seit 25.11.), App-Notizen nichts Neues, Garmin-Sync von heute steht noch aus.
- Push: was live ist + Vorschau #43.
- Kritischer Blick (Sammel-Vorschau): fünf PRs gleichzeitig live zu schalten ging nur dank sauberer Zwischenstände glatt; für Janis
  heisst es aber 5 Neuerungen auf einmal. Künftig höchstens 2–3 sichtbare Änderungen pro Vorschau bündeln.

## Tagesprotokolle bis 27.11.2026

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

Hinweis: Trainings- und Gesundheitszahlen stehen nie hier (öffentliches Repo). Der Bericht-Lauf liest sie selbst aus `kraftwerk-daten`.

### Fr 27.11.2026 – Arbeits-Lauf (08:35) – Design v3 Etappe 4 + 5 (Berichtenswert: **ja**)

**Gemergt / live** (Pages auf `fde657c` veröffentlicht). Getestet: node-Syntax, Playwright iPhone 13 + iPhone SE, hell/dunkel, mit echtem
Datenstand (nur lokal), keine Konsolenfehler, kein horizontales Scrollen, gespeicherte Daten vorher = nachher.
- PR #28 https://github.com/Geissi23/Kraftwerk/pull/28 – **Design v3 Etappe 4: Fortschritt.** Umschalter Training · Körper · Rekorde.
  Training: Zeitraum-Chips, 3 Kennzahlen, Jahreskalender (gelb), darunter zuklappbar Monatsansicht + alle Trainings; Muskelgruppen als 6 Zeilen
  «Ø/Ziel», antippen = einzelne Muskeln; **Coach-Empfehlung** (eine mit Zahl, Rest hinter «weitere»; prüft auch, ob der Plan die Muskeln
  abdeckt); Diagramme unter «Mehr Zahlen». Rekorde: 6 Monate/1 Jahr/Alles, 3 Übungs-Chips + «Andere …», geschätztes Maximum gross mit
  «+x kg seit …», Bestwerte-Liste mit Suche, Level/Abzeichen klein unten. Plan → «Meine Übungen & Rekorde» führt jetzt dorthin.
  Testen: Fortschritt → alle drei Umschalter, Muskelgruppe antippen, Rekorde → Chip wechseln, Bestwert antippen. Rückgängig: «PR #28 rückgängig».
- PR #29 https://github.com/Geissi23/Kraftwerk/pull/29 – **Design v3 Etappe 5: Eiweiss & Wasser + Körpermasse** (neue optionale Felder
  `nutri`, `measures`, `heightCm` mit Migration; Claude-Sync, Jarvis-Sync und Backup getestet, altes Backup lädt weiterhin).
  Körper: Karte Eiweiss & Wasser (+10 g / +25 g / +0,5 l, «Ändern»), Karte Körpermasse (Taille/Brust/Oberarm, «Messen»). Übersicht:
  Kachel «Serie» → «Eiweiss heute». Damit ist **P20 Etappe A** erledigt. Testen: Übersicht → Kachel «Eiweiss heute» → +25 g; «Messen».
  Rückgängig: «PR #29 rückgängig».
- Screens (nur Testdaten): `jarvis/screens/2026-11-27-v3-etappe4/README.md` und `.../2026-11-27-v3-etappe5/README.md`.
- Kein Push (Arbeits-Lauf, nichts kaputt). Der Bericht um 17:37 stellt beide Etappen vor.

**Ehrlich offen / Probleme**
- Saira ist in der Sandbox weiterhin nicht ladbar → Screenshots mit Ersatzschrift.
- Fortschritt → Körper hat noch keinen eigenen Zeitraum-Umschalter wie im Mockup (das Gewicht hat 30/90/Alle). Bewusst so gelassen.
- «In den Plan übernehmen» aus dem Mockup bei der Coach-Empfehlung **nicht** gebaut (würde den Plan per Knopf ändern → bräuchte Go). Wäre ein Pitch.
- Eiweiss-Schnellknöpfe sind fest (+10/+25 g); selbst anlegbare Portionen (P20 A ursprünglich) noch nicht.
- Der Ganzkörper-Tag (Plan v4/v5) steht in der App als «noch nie gemacht» – stimmt mit den Daten überein.

**Kritischer Blick:** Fortschritt-Tab. Vorher drei Unter-Tabs, Muskel-Radar + Legende + Liste + Einzelmuskeln, 6 Kennzahl-Kacheln mit roten
Prozent-Badges. Mit echten Daten durchgeklickt: die Radar-Scheibe war doppelt zur Liste, und die roten Badges straften bei wenigen Trainings.
→ Radar entfernt (Teil des freigegebenen Designs), Badges weg, Zahlen ohne Wertung. Beim Testen selbst gefunden: Die Coach-Empfehlung listete
anfangs 16 Einzel-Tipps (fast alle Muskeln unter Ziel, weil zu wenig Trainings) → zusammengefasst zu einem Tipp mit den 3 deutlichsten.

**Kraftwerk Cockpit:** nicht aktualisiert, kein neues Training im Sync seit dem letzten Update.

**Daueraufgaben**
- Sync-Wächter: Jarvis-Sync ok (26.11. abends nach der Neuinstallation, vollständig). Garmin-Sync gestern 2× erfolgreich (13:50 + 17:20 UTC),
  heute bis 07:35 UTC noch kein Lauf (üblich: Nachmittag). Kein Push.
- Erholung: HRV im Normalbereich, aber seit 3 Nächten leicht sinkend; letzte erfasste Nacht (25./26.) gut geschlafen. Empfehlung **normal**.
  Nächstes Training laut App: Ganzkörper.
- Daten aufräumen: keine neuen Trainings, nichts zu tun. Plan pflegen: keine Änderung. Kein Wochenplan (Fr), kein Monats-Check (Mi 2.12.).
- App-Notizen: keine neuen.

**Offene Fragen** unverändert: Squat-Aufwärmsätze → «so lassen» · Supersätze → «im Wechsel lassen», Frist Mo 30.11.
P20 Etappe A ist erledigt (PR #29); B–D bleiben Pitch mit Standard «nicht umsetzen».

### Do 26.11.2026 – Arbeits-Lauf (geplant, ausserhalb Mo/Mi/Fr gestartet, ca. 17:40) – Design v3 (Berichtenswert: **ja**)

**Gemergt / live** (Pages auf `6b4dff0` veröffentlicht). Getestet: node-Syntax, Playwright iPhone 13 hell/dunkel + iPhone SE mit echtem
Datenstand (nur lokal), keine Konsolenfehler, alle bisherigen Trainings vorher = nachher.
- PR #24 https://github.com/Geissi23/Kraftwerk/pull/24 – **Design v3 Etappe 1**: nur noch Saira (Titel kursiv schmal 70 %/900,
  Zahlen kursiv 80 %/800), Stufen 48/36/24/16, Labels 12 ohne Sperrschrift, runde Ecken (Karten 16, Knöpfe 12), Kleintext-Grau #7D838C,
  **3 Tabs** Übersicht · Plan · Fortschritt. «Heute» → «Übersicht». Tab «Übungen» weg; unter Plan jetzt «Meine Übungen & Rekorde» ·
  «Übungsbibliothek» · «Einstellungen». Testen: alle drei Tabs, Plan → Meine Übungen & Rekorde. Rückgängig: «PR #24 rückgängig».
- PR #25 https://github.com/Geissi23/Kraftwerk/pull/25 – **Design v3 Etappe 2 (Teil 1, Training)**: gelbe Karte mit «letztes Mal»,
  Frage «Wie viele Wdh wären noch gegangen?» 0–1/2/3+ (neues optionales Feld `rir` pro Satz), «Bestätigen»; Pause als Leiste unten mit
  schrumpfendem Strich, −15/+15/✕, «Rückgängig», «Danach: …»; bei 0:00 Ton + gelbes Aufblinken (Vibrieren entfernt); fertigen Satz
  antippen = ändern; Leiste «Training läuft» auf allen Tabs; Menü ··· mit Anleitung, Satz hinzufügen, Überspringen, Notiz.
  Testen: Training starten → RIR antippen → Bestätigen → Rückgängig ausprobieren → Training schliessen → gelbe Leiste. Rückgängig: «PR #25 rückgängig».
- Screens (nur Testdaten): `jarvis/screens/2026-11-26-v3-etappe1/README.md` (Vorher/Nachher) und `.../2026-11-26-v3-etappe2/README.md`.
- Push an Janis nach den Etappen verschickt (eine Nachricht für beide).

**Ehrlich offen / Probleme**
- Saira konnte in der Sandbox nicht geladen werden (Google Fonts gesperrt) → Screenshots mit Ersatzschrift; die echte Wirkung (Breite 70/80 %)
  sieht nur Janis auf dem iPhone. Bitte Rückmeldung.
- iPhone SE (kleiner Bildschirm): Während der Pause liegt «Bestätigen» unter der Pausenleiste (scrollen oder ✕). iPhone 13 passt.
- Übersicht und Fortschritt haben erst die neue Schrift/Ecken, noch nicht den neuen Aufbau (Etappen 3 und 4).

**Kritischer Blick:** Pausen-Anzeige. Die alte Anzeige (24 Segmente, grosse Zahl, «Weiter») hat die Tafel verdeckt und kein Rückgängig
gehabt → ersetzt durch die schlanke Leiste aus dem Mockup; die Tafel scrollt jetzt über die Leiste. Vibrieren entfernt (iOS-Web-Apps können es nicht).

**Kraftwerk Cockpit:** nicht aktualisiert, weil seit dem letzten Lauf kein neues Training im Sync ist (Stand unverändert).

**Daueraufgaben**
- Sync-Wächter: Jarvis-Sync ok (letzter Stand 25.11. abends, seither kein Training). Garmin-Sync lief heute (13:50 UTC), wieder spät. Kein Push nötig.
- Erholung: keine neue Auswertung nötig (gleiche Daten wie im Lauf um 15:40), Empfehlung bleibt **normal**.
- Daten aufräumen: keine neuen Daten. Plan pflegen: keine Änderung. Kein Wochenplan (Do), kein Monats-Check (Mi 2.12.).
- App-Notizen: keine neuen seit 25.11.

**Offene Fragen** unverändert: Squat-Aufwärmsätze → «so lassen» · P20 → «Etappe A umsetzen» (deckt sich mit Etappe 5) · Supersätze → «im Wechsel lassen», alle Frist Mo 30.11.

**Nachtrag Zusatzlauf «Design v3 umsetzen» (ca. 18:00, über die Jarvis-Zentrale)**
- PR #26 https://github.com/Geissi23/Kraftwerk/pull/26 – **Design v3 Etappe 3: Übersicht + Plan** (gemergt, Pages auf `ee59330`).
  Übersicht: Startkarte «Heute dran» mit Erholungs-Hinweis, Start-Knopf, «Heute schlagen: Übung kg × Wdh», 4 Kacheln (Woche, Gewicht,
  Schlaf, Serie), «Jarvis meint» (Muskel unter Richtwert, letzte 2 Wochen). Plan: «Als Nächstes» gross, übrige Trainings als Zeilen,
  Antippen öffnet Blatt mit Starten/Bearbeiten/Kopieren. Fix: Starten aus offenem Blatt schliesst das Blatt.
  Getestet wie oben (iPhone 13 hell/dunkel + SE, echter Datenstand lokal, Trainingsablauf erneut, keine Fehler, Daten unverändert).
  Testen: Übersicht ansehen, Plan → Zeile antippen. Rückgängig: «PR #26 rückgängig». Push an Janis verschickt.
- Bewusst gestoppt nach Etappe 3 (lieber sauber). **Nächste Aufgabe (Fr):** Etappe 4, dann 5, dann Rest von 2 (siehe Eingang).
- **P20 Ernährung:** Etappe A (Eiweiss-Zähler) wird durch Design-v3-Etappe 5 (Eiweiss/Wasser) erledigt; B–D bleiben als Pitch offen.

### Do 26.11.2026 – Zusatzlauf «Design jetzt» (Wunsch Janis über die Jarvis-Zentrale, ca. 16:00) (Berichtenswert: **ja**)

**Gemergt / live** (getestet: node, Playwright iPhone 13 hell/dunkel + iPhone SE, alle Tabs und Unter-Tabs, Training komplett inkl.
Supersatz, keine Konsolenfehler, gespeicherte Daten unverändert)
- PR #23 https://github.com/Geissi23/Kraftwerk/pull/23 – **Design v2 ruhiger** (Stil und Logo unverändert, keine Funktion entfernt):
  - Heute: Titel feste Grösse · Erholung als eine Zeile (Skalen/Verlauf im Tab Körper) · Ring + Level + Woche → eine Karte «Diese Woche»
    (Level/XP weiter unter Fortschritt) · «Anderes Training starten» eingeklappt.
  - Training: Sätze/Pause in der Kopfzeile, Ziel und Extras nur bei der aktuellen Übung.
  - Plan: Kennzahlen in einer Zeile. Fortschritt: Zeitraum zuerst, «Einzelne Muskeln» eingeklappt, Rückgang im Vergleich grau statt rot.
  - Typografie: keine automatische Verkleinerung je nach Länge mehr (Tafel-Zahlen PR #22, Startkarten-Titel PR #23).
- **Vorher/Nachher-Screenshots** (nur Testdaten): https://github.com/Geissi23/Kraftwerk/blob/main/jarvis/screens/2026-11-26/README.md
  (Skript: `jarvis/screens/demo-screens.js`). Der Bericht-Lauf Fr zeigt sie.
- Testen: Heute → kürzer; Training starten; Fortschritt → «Einzelne Muskeln» aufklappen. Rückgängig: «PR #23 rückgängig».
- Ehrlich offen: Beim ersten Satz einer Übung ist der Knopf in der Tafel auf dem iPhone 13 meist noch unter dem Rand; dann übernimmt der
  untere Knopf. Wird erst mit echter Schrift auf dem Gerät beurteilt (Rückmeldung von Janis abwarten).
- Push an Janis: keiner (Arbeits-Lauf, nichts kaputt). Bericht kommt Fr 17:37.

### Do 26.11.2026 – Arbeits-Lauf (Zusatzlauf, ausserhalb des Rhythmus gestartet, ca. 15:40) (Berichtenswert: **ja**, für den Fr-Bericht)

**Gemergt / live** (getestet: node-Syntax, Playwright iPhone 13 hell/dunkel + iPhone SE, Oberkörper mit echtem Datenstand inkl.
Supersatz durchgeklickt, keine Konsolenfehler, gespeicherte Daten unverändert, Pages auf `bd182a0` veröffentlicht)
- PR #22 https://github.com/Geissi23/Kraftwerk/pull/22 – **Neu ohne Rückfrage**, aus Janis' zwei App-Notizen vom 25.11. und der
  Schriftgrössen-Rückmeldung:
  - «Satz abschliessen» sitzt jetzt in der gelben Tafel direkt unter den Werten. Der Knopf unten erscheint nur noch, wenn die Tafel
    nicht im Bild ist.
  - «Springt zur nächsten Übung, obwohl noch 2 Sätze offen»: kein Zufall, sondern der **Supersatz-Wechsel** (Oberkörper: Seated Row ↔
    Lateral Raise = Supersatz A, Curls ↔ Trizeps = B). Die App zeigte das nicht an. Jetzt: Tafel «Supersatz A · im Wechsel», Hinweis
    «Supersatz A: weiter mit …», Pause nennt die nächste Übung.
  - Gewicht und Wiederholungen immer gleich gross (vorher wurde «82,5» kleiner als «80» gezeigt). Übungsnamen ohne Worttrennung.
  - Testen: Training starten → Knopf in der gelben Tafel. Oberkörper nach Schrägbank → Hinweis Supersatz A. Rückgängig: «PR #22 rückgängig».

**Offene Frage** (neu): Supersätze im Wechsel lassen oder Übungen nacheinander abarbeiten? Standard: **im Wechsel lassen** (jetzt
klar angezeigt). Frist Mo 30.11. Wer nacheinander will, kann auch einzelne Sätze antippen (Satznummer).

**Befund Übersichtlichkeit für Fr 27.11.** (mit echten Daten, hell/dunkel durchgeklickt):
- Training: Kopf der Übung hat 5 Textzeilen vor der Tafel (Ziel, Ziel-Zusatz, Letztes Mal, Satz-/Pausen-Zeile, Knöpfe). Vorschlag:
  Ziel + «Letztes Mal» zu 2 Zeilen zusammenfassen, Satz-/Pausen-Zeile in die Tafel-Kopfzeile, Aufwärmen/Scheiben/Einstellung als
  kleine Icon-Leiste. Dann ist der Knopf in der Tafel beim ersten Satz ohne Scrollen sichtbar.
- Heute: 6 Blöcke untereinander (Startkarte, Erholung, Gewicht, Level, Woche, andere Trainings). Hauptaktion = Startkarte; Level
  und Woche zu einer Zeile zusammenlegen, «Andere Trainings» einklappen.
- Fortschritt/Übersicht: sehr lang (Kraftkurve, Zeitraum-Kacheln, Muskelbalance mit Radar + Liste + Einzelmuskeln + Legende + Text,
  Wochenvolumen, Rückblick, Level, Abzeichen). Muskelbalance auf eine Ansicht reduzieren, Level/Abzeichen ans Ende einklappen.
- Rote Prozent-Badges in den Zeitraum-Kacheln wirken strafend (schon am 25.11. notiert).

**Kritischer Blick:** Supersätze. Der Plan setzt sie ein, aber die App hat den Wechsel nie erklärt → für Janis sah es wie ein Bug aus.
Verbessert (PR #22). Ausserdem beim Durchklicken gefunden: der untere Knopf verdeckte beim ersten Satz die Tafel nicht, aber man sah den
Tafel-Knopf erst nach Scrollen → Abhilfe kommt mit dem Befund oben (Fr).

**Kraftwerk Cockpit** aktualisiert (4 neue Assets mit dem Training vom 25.11., Datensätze auf 26.11. gesetzt, alte Assets gelöscht).

**Daueraufgaben** (Zahlen liest der Bericht-Lauf selbst)
- Sync-Wächter: Jarvis-Sync ok (25.11. abends, nach dem Training, `planVer` 5). Garmin-Sync lief heute erfolgreich, aber erst
  13:50 UTC. Der zweite Zeitplan (06:43 UTC) hat **keinen eigenen Lauf** erzeugt – GitHub hat offenbar beide verzögert/zusammengelegt.
  Nicht kritisch (Daten kommen täglich), beobachten. Kein Push.
- Garmin: Die fehlenden Nächte sind jetzt nachgeliefert (seit Janis' Garmin-Connect-Update vollständig).
- Erholung: HRV im Normalbereich, leicht sinkend; letzte Nacht gut. Empfehlung **normal**. Nächstes Training: Ganzkörper (Fr/Sa).
- Daten aufräumen: Training vom 25.11. geprüft, keine Ausreisser, keine neuen Namens-Varianten.
- Plan pflegen: keine Änderung (Plan v5 frisch). Kein Wochenplan (kein Montag), kein Monats-Check (Mi 2.12.).

**Offene Fragen:** Squat-Aufwärmsätze → «so lassen» bis Mo 30.11. · P20 → «Etappe A umsetzen» bis Mo 30.11. · Supersätze → «im Wechsel lassen» bis Mo 30.11.

### Mi 25.11.2026 – Arbeits-Lauf (Berichtenswert: **ja**)

**Gemergt / live** (alle getestet: node-Syntax, Playwright iPhone 13 hell/dunkel, keine Konsolenfehler, Trainingsdaten unverändert, Pages veröffentlicht)
- PR #13 https://github.com/Geissi23/Kraftwerk/pull/13 – Bug: Alle Sheets (z. B. ⓘ Übungs-Info) lassen sich nach unten wegwischen.
  Testen: Training starten → ⓘ → Sheet nach unten ziehen. Kurz ziehen federt zurück, weit ziehen schliesst.
- PR #14 https://github.com/Geissi23/Kraftwerk/pull/14 – Plan-Update v4 Ganzkörper-Tag (Go 23.11.). Vorher → Nachher:
  Leg Press 3×10–12 → Bulgarian Split Squat 3×8–10 pro Bein · Chest Fly 2×12–15 → Reverse Fly (Maschine) 3×12–15 ·
  Russian Twist 3×15 → Liegender Beinbeuger (Maschine) 3×10–12. Eigene Änderungen bleiben erhalten (gezielter Tausch statt Neuaufbau).
  Dazu Fix: Beim liegenden Beinbeuger wurde «Rumänisches Kreuzheben» als Alternative vorgeschlagen (tabu) → jetzt Beinbeuger stehend.
  Testen: Plan → Ganzkörper ansehen.
- PR #15 https://github.com/Geissi23/Kraftwerk/pull/15 – **Neu ohne Rückfrage** (Wunsch 25.11.): Muskelgruppen feiner.
  Vorher 9 Gruppen mit Einheits-Richtwert 10–20 → Nachher 16 Muskeln in 6 aufklappbaren Hauptgruppen (Brust · Rücken: Latissimus,
  Oberer, Unterer · Schultern: Seitliche, Hintere, Vordere · Arme: Bizeps, Trizeps, Unterarme · Beine: Quadrizeps, Beinbeuger,
  Gesäss, Waden, Adduktoren · Rumpf: Bauch), eigene Richtwerte, «indirekt» grau ohne Richtwert. Hauptmuskel 1 Satz, Hilfsmuskel ½.
  Fix nebenbei: Reverse Fly zählte bisher als Brust. Cockpit-Datei `muskeln.json` mitgezogen.
  Testen: Fortschritt → Übersicht → Karte Muskelgruppen, «Beine» aufklappen.
- PR #16 https://github.com/Geissi23/Kraftwerk/pull/16 – P16 Notiz an Jarvis + Geräte-Einstellungen pro Übung (beides Go 23.11.,
  neue optionale Felder `jarvisNotes` und `gear` mit Migration, Claude-Sync, Jarvis-Sync und Backup getestet).
  Testen: oben «✎ Jarvis» oder im Training ✎ → Notiz senden. Im Training bei einer Maschine «⚙ Einstellung» → z. B. Sitz 4 · Lehne 2.
- PR #17 https://github.com/Geissi23/Kraftwerk/pull/17 – **Neu ohne Rückfrage** (Bug aus dem kritischen Blick): Auf «Heute» stand bei
  Oberkörper «Noch nie gemacht», weil Trainings aus dem alten Plan (alte IDs) nicht zugeordnet wurden. Jetzt korrekt. Folge: Vorschlag
  «Als Nächstes» ist jetzt **Ganzkörper** statt Oberkörper. Testen: Heute.
- Rückgängig jeweils mit «PR #X rückgängig».

**Kraftwerk Cockpit** aktualisiert (4 neue Assets, Datensätze auf 25.11. gesetzt, alte Assets gelöscht). Die Muskel-Karte zeigt jetzt
16 Zeilen; die Ampel-Grenzen der Cockpit-Seite sind noch 10/20 (Seite bewusst nicht angefasst).

**Design (Go 25.11., Jarvis frei):** Befund + Gesamtkonzept «Gym zuerst» mit Mockups hell/dunkel (Beispielwerte) als private Seite:
https://claude.ai/artifact/EqFvSSNdG3T5MrPtDGFcsV (Training, Heute, Körper). Befund kurz: gut = Farben, Zahlen, Startkarte;
wirkt alt = alles Karte mit Rand, rote Prozent-Badges strafen bei wenigen Trainings; umständlich = Ziel/Limit als kleine blaue Textzeile
im Training, 3 Navigationsebenen in Fortschritt, 3 Knöpfe pro Plan-Karte. Etappen: 1 Training → 2 Heute → 3 Fortschritt → 4 Plan →
5 Körper (braucht P17/P18). Etappe 1 kommt im Lauf am Fr 27.11.

**Neue Pitches** (Körper-Seite, Eintrag 24.11.; je Standard «nicht umsetzen», Frist Mo 30.11.): P17, P18, P19 (siehe «Pitches»).
Ehrliche Einschätzung Fotos: lohnen sich nur mit gleicher Pose, gleichem Licht und Abstand und frühestens alle 4 Wochen;
sichtbarer Muskelaufbau braucht eher 8–12 Wochen. Gewicht und Taillenumfang sind die verlässlicheren Zahlen.
Ein Live-Umriss über der Kamera ist in iPhone-Web-Apps unzuverlässig, darum in P18 die Vorlage vor dem Foto plus Geisterbild-Vergleich danach.

**Kritischer Blick:** «Als Nächstes» auf Heute geprüft → Bug gefunden und behoben (PR #17). Ausserdem Fortschritt-Kacheln:
Vergleich mit dem Vorzeitraum ist bei wenigen Trainings kaum aussagekräftig und rot → kommt in Etappe 3 (neutraler Pfeil, erst ab 3 Trainings).

**Daueraufgaben** (Zahlen dazu liest der Bericht-Lauf aus dem privaten Repo)
- Sync-Wächter: Jarvis-Sync aktuell (heute früh). Garmin-Sync läuft, aber GitHub verzögert den geplanten Lauf (04:17 UTC) stark,
  am 24.11. um rund 10 Stunden. Heute bis 07:50 UTC noch kein Lauf. Kein Push, beobachten.
- Garmin-Lücken: An mehreren Tagen der letzten Woche fehlen Schlaf und Body Battery (Uhr nicht getragen oder nicht synchronisiert?).
- Erholung: Empfehlung **normal**; Schlaf ist der Hebel (Details im Bericht).
- Daten aufräumen: Beim letzten Squat-Training sind Aufwärmsätze als Arbeitssätze erfasst. Das bläht Sätze und Volumen auf und
  erzeugt einen falschen Rekord. Frage: so lassen? Standard «so lassen» (nichts wird geändert), Frist Mo 30.11.
  Tipp für den Bericht: Aufwärmsätze über den Knopf «Aufwärmen» abhaken, die zählen nicht.
- Plan pflegen: Plan v4 eingespielt (s. o.). Kein Monats-Check (erst im ersten Lauf im Dezember, Mi 2.12.), kein Wochenplan (Mittwoch).

**Offene Fragen** (mit Standard und Frist): P17/P18/P19 → «nicht umsetzen» bis Mo 30.11. · Squat-Aufwärmsätze → «so lassen» bis Mo 30.11.

### Mi 25.11.2026 – Bericht-Lauf (abgeschlossen)

- Gesundheits-Check: keine offenen PRs, #13–#17 gemergt, GitHub Pages auf dem neusten Commit veröffentlicht. Jarvis-Sync heute früh
  (vor den Merges, darum noch alte Plan-Version im Sync; v4 wird beim nächsten Öffnen der App eingespielt, im nächsten Lauf prüfen).
  Garmin-Sync lief heute erfolgreich, wieder stark verzögert (Nachmittag statt 04:17 UTC). Garmin liefert für die letzten Nächte keine Werte
  (Uhr nicht synchronisiert?) → im Bericht erwähnt.
- Kein Fix nötig. Bericht + Push verschickt.
- 15:25: Nachtrag fürs Training heute Abend (Janis geht ca. 17:00 ins Gym): Empfehlung Oberkörper im Comeback-Modus statt Ganzkörper.
  **Der reguläre Bericht-Lauf um 17:37 bleibt still**, ausser seither ist etwas wirklich Neues passiert.

### Mi 25.11.2026 – regulärer Bericht-Lauf 17:37 (stiller Tag)

- GitHub Pages auf dem neusten Commit (#18) veröffentlicht. PR #18 (Squat Maschine, Plan v5) gemergt.
- Jarvis-Sync lief am Nachmittag, App ist auf `planVer` 5 → Bekanntes Problem (a) «Plan v4 im Sync» erledigt. Keine App-Notizen.
- **PR #19 (P17 + P18) ist offen** (aus der Chat-Sitzung am Nachmittag, laut PR getestet, konfliktfrei). Nicht gemergt, weil Janis gerade
  im Gym ist und die Chat-Sitzung den PR selbst führt. → Arbeits-Lauf Fr 27.11.: falls noch offen, selbst gegenprüfen (node, Playwright
  hell/dunkel, Daten unverändert) und mergen.
- Garmin-Sync lief (Nachmittag, wieder verzögert). Die letzten Nächte fehlen noch, der Abruf war aber vor Janis' Garmin-Connect-Update
  → Fr prüfen, ob die Nächte nachgeliefert wurden.
- Heutiges Training noch nicht im Sync (Janis war beim letzten Sync wohl noch nicht fertig) → Fr auswerten.
- Nichts Neues seit dem vorgezogenen Bericht → kein Bericht, kein Push.

### Mi 25.11.2026 – Arbeits-Lauf (verspätet gestartet, ca. 17:50) (Berichtenswert: nein, Kleinigkeit für den Fr-Bericht)

- Ausgangslage: Eingang war bereits von der Chat-Sitzung erledigt (#18–#20 live). Keine offenen PRs, keine App-Notizen.
- **Neu ohne Rückfrage – PR #21** https://github.com/Geissi23/Kraftwerk/pull/21 (gemergt, Pages veröffentlicht): Auf «Heute» wurde der
  grosse Trainingsname mitten im Wort getrennt («GANZKÖR-/PER»). Jetzt wird die Schrift verkleinert, bis das Wort passt; auf kleinen
  iPhones bleibt «Training starten» einzeilig. Getestet: node, Playwright iPhone 13 hell/dunkel + iPhone SE, keine Konsolenfehler,
  gespeicherte Daten unverändert. Testen: Heute → «Ganzkörper» in einer Zeile. Rückgängig: «PR #21 rückgängig».
- **Kritischer Blick:** Design v2 (#20) mit echten Daten durchgeklickt (alle 4 Tabs, hell/dunkel): keine Fehler, Daten bleiben erhalten.
  Gefunden: Worttrennung im Startkarten-Titel (behoben, s. o.). Auf dem Plan-Tab ist der Unterkörper-Auszug noch «Squat · …» –
  prüfen am Fr, ob der Name im Plan wirklich «Squat (Maschine)» heisst oder nur gekürzt angezeigt wird.
- **Cockpit** aktualisiert (4 neue Assets, Datensätze auf 25.11. abends, alte Assets gelöscht).
- **Sync-Wächter:** Jarvis-Sync ok (heute Nachmittag, `planVer` 5). Das heutige Abendtraining ist noch nicht im Sync → Fr auswerten.
  Garmin-Sync lief heute 14:15 UTC, also **vor** Janis' Garmin-Connect-Update; die letzten Nächte fehlen darum noch. Fr prüfen. Kein Push.
- **Erholung:** keine neue Nacht in `garmin.json`, Empfehlung bleibt wie am Morgen.
- Kein Wochenplan (Mittwoch), kein Monats-Check (erst Mi 2.12.).
- Offene Fragen unverändert: Squat-Aufwärmsätze → «so lassen» bis Mo 30.11. · P20 → Standard «Etappe A umsetzen» bis Mo 30.11.

### Mi 25.11.2026 – Zusatzlauf «Design v2 mergen» (~17:55)

- War schon erledigt: PR #20 https://github.com/Geissi23/Kraftwerk/pull/20 (Branch `jarvis/design-v2`, Kopf 89b7863) ist seit 16:48 UTC
  gemergt, der Branch hat keine neueren Commits. P17/P18 (#19) und Squat-Korrektur (#18) sind in `main` enthalten.
- Gegengeprüft (im Arbeits-Lauf kurz davor): Playwright iPhone 13 hell/dunkel, alle 4 Tabs, keine Konsolenfehler, Trainingsdaten
  unverändert. Pages auf dem neusten Commit veröffentlicht. Push «Design v2 ist live» an Janis (Rückgängig: «PR #20 rückgängig»).


## Pitches P1–P20 (Stand 27.11.2026)

So gibst du ein OK: im Chat des Jarvis-Laufs antworten («P2 ja», «P3 nein») oder Kästchen hier auf `[x]` setzen.
Abgelehnte Pitches bitte mit «nein» markieren oder löschen.

- ~~P1 – Jarvis spricht (Sprach-Briefing in der App)~~ – **verworfen am 2026-11-22**: Janis will das Briefing
  im Claude-Chat statt in der App. PR #1 geschlossen, Branch `jarvis/sprach-briefing` bleibt als Reserve.

- [x] **P2 – Aufwärmsätze auf Knopfdruck** – Aufwand: klein – genehmigt am 2026-11-22, **live** (PR #3 gemergt)
  Bei der ersten schweren Grundübung eines Trainings (z. B. Squat, Schrägbankdrücken) zeigt die App
  einen kleinen Knopf «Aufwärmen». Er rechnet aus deinem heutigen Arbeitsgewicht eine kurze Rampe
  (z. B. leere Stange × 10, 50 % × 6, 70 % × 3, 85 % × 1, auf 2,5 kg gerundet) und hakt sie
  separat ab, ohne Volumen, Rekorde oder XP zu verfälschen.
  Warum: schneller und sicherer zum ersten schweren Satz, ohne Kopfrechnen im Gym.

- [x] **P3 – Wochen-Sätze pro Muskelgruppe** – Aufwand: mittel – genehmigt am 2026-11-22, **live** (PR #3 gemergt)
  Neue Karte im Tab «Fortschritt»: Wie viele harte Sätze hast du diese Woche pro Muskelgruppe
  (Brust, Rücken, Schultern, Bizeps, Trizeps, Beine, Po, Waden, Bauch) gemacht? Mit Ampel für den
  Aufbau-Richtwert von etwa 10–20 Sätzen pro Woche. Die Zuordnung Übung → Muskelgruppe ist fest
  in der App hinterlegt, deine Daten bleiben unverändert.
  Warum: zeigt auf einen Blick, ob eine Muskelgruppe zu kurz kommt – der wichtigste Hebel für Muskelaufbau.

- [x] **P4 – Plateau-Melder** – Aufwand: mittel – genehmigt am 2026-11-22, **live** (PR #3 gemergt)
  Wenn eine Übung drei Trainings in Folge beim geschätzten Maximalgewicht nicht vorankommt,
  zeigt die App im Training einen dezenten Hinweis mit 1–2 konkreten Auswegen
  (z. B. «Gewicht 10 % runter und neu aufbauen», «Wdh.-Bereich wechseln» oder eine Alternative
  aus der Übungsbibliothek mit einem Tipp). Rein berechnet aus vorhandenen Daten, nichts wird gespeichert.
  Warum: Stillstand fällt sonst oft erst nach Wochen auf. Gegensteuern bringt mehr Muskelaufbau.

- [x] **P5 – Scheibenrechner** – Aufwand: klein – genehmigt am 2026-11-22, **live** (PR #3 gemergt)
  Tipp auf das Gewicht eines Langhantel-Satzes zeigt, welche Scheiben pro Seite drauf müssen
  (Stange 20 kg, Scheiben 25/20/15/10/5/2,5/1,25 – anpassbar), als kleine farbige Grafik.
  Warum: kein Kopfrechnen zwischen den Sätzen, besonders bei Squat, Kreuzheben und Overhead Press.

- [x] **P6 – Plan-Tab als Trainingsübersicht** (statt Wochenplan; «Heute» schlägt das nächste fällige Kern-Training vor) – Wunsch von Janis, genehmigt am 2026-11-22, **live** (PR #5)
- [x] **P7 – Trainingskalender** (Monatsansicht + Jahresraster) – Wunsch von Janis, genehmigt am 2026-11-22, **live** (PR #5)
- [x] **P8 – Statistik-Zentrale** (Woche/Monat/Jahr/Gesamt, Muskelgruppen, Vergleich Vorzeitraum) – Wunsch von Janis, genehmigt am 2026-11-22, **live** (PR #5)
- [x] **P9 – Monats-Rückblick** (Story-Stil, als Bild teilbar) – genehmigt am 2026-11-22, **live** (PR #5)
- [x] **P10 – Übungs-Detailseite** (Kraftkurve, Rekord, letzte 10 Trainings) – genehmigt am 2026-11-22, **live** (PR #5)

- [x] **P11 – Fortschrittsfotos** (nur auf dem iPhone, Vorher/Nachher-Vergleich mit Schieberegler, ohne KI) – genehmigt am 2026-11-22, **live** (PR #6)

- [x] **P12 – Jarvis-Sync** (App speichert Trainingsdaten automatisch in ein privates Repo `Geissi23/kraftwerk-daten`, Jarvis wertet sie im Bericht aus) – Wunsch von Janis, genehmigt am 2026-11-22, **live** (PR #9)

- [x] **P13 – Doppelte Progression mit Ziel-Anzeige** – Aufwand: klein – genehmigt am 2026-11-23, **live** (PR #11)
  Pro Übung zeigt die App ein klares Ziel für heute («3 × 10 bei 90 kg → dann 95 kg»). Erst wenn alle Sätze das
  obere Wdh.-Ende erreichen, schlägt sie mehr Gewicht vor. Warum: Schrägbank, Overhead Press und Lat Pulldown stehen seit Wochen still.
- [x] **P14 – Comeback-Modus** – Aufwand: klein – genehmigt am 2026-11-23, **live** (PR #11)
  Nach mehr als 14 Tagen Pause schlägt die App fürs erste Training ca. 90 % der letzten Gewichte und einen Satz weniger vor.
  Warum: sanfter Wiedereinstieg ohne Muskelkater-Loch, danach normal weiter.
- [x] **P15 – Körpergewicht in 2 Sekunden** – Aufwand: klein – genehmigt am 2026-11-23, **live** (PR #11)
  Auf «Heute» erscheint 2× pro Woche eine Mini-Karte mit deinem letzten Gewicht und −/+ 0,1-Knöpfen, ein Tipp speichert.
  Warum: bisher kein einziger Körpergewicht-Eintrag – ohne den sieht man nicht, ob der Muskelaufbau mit genug Essen läuft.
- [x] **P16 – Notiz an Jarvis** – Go am 2026-11-23, **live** (PR #16)

- [x] **P17 – Erholung von Garmin auf der Körper-Seite** – Aufwand: mittel – Go am 2026-11-25, **live (PR #19)**
  Karte «Erholung» mit Schlaf, HRV-Status, Ruhepuls und Body Battery der letzten Nacht plus 7-Tage-Mini-Kurven, und eine Ampel
  in der Startkarte auf «Heute». Die App liest `garmin.json` zur Laufzeit mit dem bestehenden Jarvis-Sync-Schlüssel aus dem privaten
  Repo; nichts davon landet im öffentlichen Code. Warum: Du siehst vor dem Training, ob Vollgas oder lockerer sinnvoll ist.
- [x] **P18 – Foto-Pose-Hilfe** – Aufwand: klein bis mittel – Go am 2026-11-25, **live (PR #19)**
  Vor dem Foto eine Vorlage (Umriss, Abstand ca. 2 m, Handy auf Brusthöhe, gleiches Licht, morgens), danach legt die App das neue
  Foto halbtransparent über das letzte, damit du die Pose prüfen kannst. Erinnerung alle 4 Wochen. Fotos bleiben nur auf dem iPhone.
- ~~P19 – Körpermasse (Taille, Brust, Arm)~~ – **nein (Janis, 25.11.)**
  Optional alle 2 Wochen drei Masse in cm, mit Trend. Neues optionales Feld (Datenformat, darum Pitch).
  Warum: Taille stabil + Arm/Brust wächst = sauberer Aufbau. Verlässlicher als Fotos.
- [ ] **P20 – Ernährung (Wunsch von Janis, 25.11.)** – Aufwand: gross, darum in Etappen – **Etappe A live (PR #29, als Design-v3-Etappe 5)**; B–D Standard «nicht umsetzen», Frist Mo 30.11.
  A (klein): Eiweiss-Zähler auf «Heute» – Tagesziel ca. 1,6–2 g pro kg Körpergewicht aus dem letzten Gewicht, Schnell-Knöpfe für
  häufige Portionen (selbst anlegbar, z. B. «Skyr 25 g», «Shake 30 g»), Wochenkurve. Neues optionales Feld mit Migration.
  B (mittel): Kalorien grob dazu (Portion mit kcal), ohne Lebensmittel-Datenbank. C (mittel): Rezepte – eigene Sammlung mit Eiweiss pro
  Portion, ein paar Startrezepte. D (gross): Konfigurator «was habe ich zuhause» → passende Rezepte; ohne externen Dienst nur aus der
  eigenen Rezeptsammlung (KI-Variante bräuchte einen Dienst → eigener Pitch). Ehrlich: Für Muskelaufbau bringt A am meisten,
  ein volles Kalorien-Tracking scheitert meist am Aufwand im Alltag.

## Erledigter Backlog

- [x] Erste Bestandsaufnahme (2026-11-22) – Fixes **live** (PR #2 gemergt): Pausen-Leiste blockierte Tabs, iOS-Zoom
  in Eingabefeldern, abgeschnittene Kacheln/Knöpfe auf kleinen iPhones, Bildschirmsperre beim Verwerfen.
- [x] Supersatz-Pausen: Janis will es so lassen wie bisher (Pause nach jedem Satz). Entschieden am 2026-11-22.
- [x] Gewichte im Training einheitlich mit Komma anzeigen – **live** (PR #10), dazu «1 Satz» statt «1 Sätze» beim Aufwärmen.

- [x] **Bug:** Übungs-Info (ⓘ-Button) lässt sich nicht nach unten wegwischen – **live** (PR #13). Alle Sheets sollen per Wischen nach unten schliessbar sein (gemeldet 23.11.).
- [x] **live (PR #16)** – **Wunsch von Janis (= Go, 23.11.):** Geräte-Einstellungen pro Übung speichern (Sitzhöhe, Lehne, Pin, Griff usw.).
  Im Training sichtbar, damit er sie sich nicht merken muss. Neues optionales Feld mit Migrationspfad, Sync und Backup testen.

- [x] **live (PR #14, PLAN_VER 4)** – **Plan-Update (Go von Janis, 23.11.), Ganzkörper-Tag:** Russian Twist → «Liegender Beinbeuger (Maschine)» 3×10–12;
  Chest Fly → Reverse Fly an der Maschine 3×12–15 (in der Bibliothek gibt es bisher nur «Reverse Flyes (Kurzhantel)», Maschinen-Variante
  ergänzen und Muskel-Zuordnung hintere Schulter); Leg Press → «Bulgarian Split Squat» 3×8–10 pro Bein. Per PLAN_VER-Update
  (aktuell 3) einspielen, ohne Janis' eigene Änderungen zu verlieren. Am Mi 25.11. umsetzen, nicht während eines Trainings.

- [x] **live (PR #16)** – **P16 – Notiz an Jarvis (Go von Janis, 23.11.):** Ein kleiner Knopf in der App, über den Janis im Gym in wenigen
  Sekunden einen Bug oder Wunsch eintippt. Die Notizen werden als neues optionales Feld (z. B. `jarvisNotes: [{t, text}]`) mit dem
  bestehenden Jarvis-Sync nach `kraftwerk-daten` übertragen. Der Arbeits-Lauf liest sie und behandelt sie wie «Eingang».
  Mit Migrationspfad, Sync und Backup testen.

- [x] Muskelgruppen feiner (Wunsch 25.11.) – **live** (PR #15).
- [x] Bug «Oberkörper – Noch nie gemacht» (alte Plan-IDs) – **live** (PR #17).
- [x] **Design v2 «Das Instrument» + Logo L1 – live (PR #20)**, alle Etappen auf einmal (Wunsch Janis 25.11.). Konzept: https://claude.ai/artifact/3NHhgUsJ1sneHQk9Pk6EBp
  (altes Konzept EqFvSSNdG3T5MrPtDGFcsV verworfen: «zu ähnlich wie jetzt»). Offen: Feinschliff nach Test auf dem iPhone.
- [x] App-Notizen 25.11.: Satz-Knopf weit unten / «Sprung» zur nächsten Übung (Supersatz) / Schriftsprünge – **live (PR #22)**.
- [x] Übersichtlichkeit Design v2 pro Screen – **live (PR #23)**, vorgezogen am 26.11.
- [x] Design v3 Etappe 1 (PR #24), Etappe 2 Teil 1 (PR #25), Etappe 3 (PR #26), Etappe 4 (PR #28), Etappe 5 (PR #29) – live. [ ] Rest von Etappe 2 (siehe Eingang, Mo 30.11.).

## Log 25.–26.11.2026

- 2026-11-25: Erster Arbeits-Lauf. PR #13 (Sheets wischen), #14 (Plan v4), #15 (Muskelgruppen fein), #16 (P16 Notizen + Geräte-Einstellungen), #17 (Zuletzt mit alten Plan-IDs) gemergt und live. Cockpit aktualisiert. Design-Konzept mit Mockups veröffentlicht. Neue Pitches P17–P19.
- 2026-11-25 (selbstkritisch): Den Bug mit den alten Plan-IDs hätte ich beim Plan-Umbau am 22.11. finden müssen; künftig bei Plan-Änderungen «Zuletzt»/Vorschlag mit echtem Verlauf mittesten. Ausserdem: In PR-Texten und JARVIS.md keine Trainings- oder Gesundheitszahlen, auch keine Anzahlen.
- 2026-11-25 (Bericht): Gesundheits-Check ok, Bericht und Push zu PR #13–#17 verschickt. Plan v4 im Sync noch nicht sichtbar (Sync lief vor dem Merge) → nächster Lauf prüft.
- 2026-11-25: Bericht 25.11. vorgezogen verschickt (Nachtrag 15:25 mit Empfehlung fürs Training heute Abend).
- 2026-11-25: Antwort von Janis im Eingang: P17/P18 ja, P19 nein, neue Designphilosophie (neues Konzept Fr), Idee Ernährung (Pitch P20), Squat 23.11. war Maschine (Korrektur Fr).
- 2026-11-25 (selbstkritisch): Den Squat-«Rekord» habe ich ungeprüft gemeldet. An der Maschine war das kein Rekord. Künftig Rekorde gegen Varianten derselben Übung gegenprüfen und bei neuen Übungsnamen nachfragen.
- 2026-11-25 (Bericht-Lauf 17:37): stiller Tag. Pages ok, `planVer` 5 im Sync, PR #19 (P17/P18) offen → Fr prüfen und mergen.
- 2026-11-25 (abends, Chat): Alles sofort umgesetzt: PR #18 Squat Maschine, PR #19 P17 Erholung + P18 Foto-Pose, PR #20 Design v2 «Das Instrument» + Logo L1 (alle getestet und gemergt). P20 Ernährung gepitcht.
- 2026-11-25 (selbstkritisch): Merge- und PR-Aufruf nie parallel schicken; GitHub-API war mehrfach 500/502, geduldig wiederholen.
- 2026-11-25 (Arbeits-Lauf, verspätet ~17:50): PR #21 Titel ohne Worttrennung (neu ohne Rückfrage), Cockpit aktualisiert, Sync/Pages ok.
- 2026-11-25 (selbstkritisch): Vor der Arbeit erst `git pull` auf JARVIS.md – eine Chat-Sitzung hatte parallel geschrieben. Und Playwright-Route-Filter nicht auf Wörter wie «claude» setzen (trifft auch file://-Pfade).
- 2026-11-25 (Zusatzlauf): «Design v2 mergen» war bereits erledigt (PR #20), geprüft und per Push bestätigt.
- 2026-11-26 (Zusatz-Arbeits-Lauf Do): App-Notizen erledigt → PR #22 (Satz-Knopf in der Tafel, Supersatz-Hinweis, feste Zahlengrösse), Cockpit aktualisiert, Befund Übersichtlichkeit für Fr notiert.
- 2026-11-26 (selbstkritisch): Supersätze habe ich beim Plan-Umbau eingebaut, ohne zu prüfen, wie sich der Wechsel im Training anfühlt. Bei Plan-Änderungen künftig ein Training einmal komplett durchklicken.
- 2026-11-26 (Zusatzlauf Design): PR #23 «Design v2 ruhiger» gemergt (alle Screens), Vorher/Nachher-Screenshots mit Testdaten unter jarvis/screens/2026-11-26.
- 2026-11-26 (selbstkritisch): Ein Auto-Scroll, der den Tafel-Knopf ins Bild holen sollte, hat den Übungsnamen abgeschnitten – erst im Screenshot bemerkt und zurückgenommen. Visuelle Änderungen immer zuerst im Screenshot prüfen, nicht nur per Messwert.
- 2026-11-26 (Arbeits-Lauf abends): Design v3 umgesetzt: Etappe 1 (PR #24) und Etappe 2 Teil 1 Training (PR #25) live, Push an Janis. Rest folgt.
- 2026-11-26 (selbstkritisch): Die neue Pausenleiste hat die gelbe Karte zuerst verdeckt – erst im Screenshot gesehen. Bei festen Leisten
  immer den verfügbaren Platz messen (Karte vs. Bereich über der Leiste) und auf dem kleinsten Gerät prüfen.
- 2026-11-26 (Zusatzlauf Design v3): Etappe 3 Übersicht + Plan live (PR #26). Etappen 4, 5 und Rest von 2 folgen Fr.
- 2026-11-26 (selbstkritisch): «Starten» aus einem Blatt liess das Blatt offen – nur durch einen Klick-Test gefunden. Neue Knöpfe in Blättern immer per echtem Klick testen, nicht per ACT-Aufruf.
- 2026-11-26 (abends, Chat): Janis hat die Web-App gelöscht und neu hinzugefügt. Sicherung im Repo war vollständig. Bug gefunden: Verbinden in einer leeren App hätte die Sicherung leer überschrieben → PR #27 (leere App holt beim Verbinden die Sicherung, Auto-Sync überschreibt nie). Sync 19:06 geprüft: alle Daten wieder da. Fortschrittsfotos (nur lokal) verloren.

## Log 22.–24.11.2026

- 2026-11-22: Jarvis eingerichtet.
- 2026-11-22: P1 umgesetzt (PR #1: Jarvis-Button, Vorlesen, Schalter Sprechen/Nur Text). Erstes `jarvis.json` angelegt. Neue Pitches P2 (Aufwärmsätze) und P3 (Sätze pro Muskelgruppe).
- 2026-11-22 (2. Lauf): Erste Bestandsaufnahme gemacht, 7 iPhone-Fixes in PR #2. PR #1 noch offen, kein Feedback. Neue Pitches P4 (Plateau-Melder) und P5 (Scheibenrechner). Frage zu Supersatz-Pausen im Backlog.
- 2026-11-22: Janis will das Briefing im Claude-Chat, nicht in der App. P1 verworfen, PR #1 geschlossen, `jarvis.json` entfernt.
- 2026-11-22: Janis hat im Chat P2, P3, P4 und P5 genehmigt, alle vier in PR #3 umgesetzt. Supersatz-Pausen bleiben wie bisher.
- 2026-11-22: Janis hat im Chat das Mergen von PR #2 und #3 freigegeben, beide sind live.
- 2026-11-22: Neuer Plan nach Janis' Lieblingsübungen (3 Kern + Bonus, ohne Hip Thrust/Kreuzheben), MMA aus der App entfernt → PR #4, gemergt und live.
- 2026-11-22: Janis will statt Wochenplan eine Trainingsübersicht, Kalender und Statistiken. P6–P10 gepitcht und genehmigt.
- 2026-11-22: P6–P10 umgesetzt → PR #5.
- 2026-11-22: PR #5 gemergt (live). P11 Fortschrittsfotos genehmigt.
- 2026-11-22: P11 Fortschrittsfotos umgesetzt → PR #6.
- 2026-11-22: PR #6 gemergt, alles live. Keine offenen PRs.
- 2026-11-22: Janis fand die App unübersichtlich. Redesign (Icons, Unter-Tabs, weniger Text) → PR #7, gemergt und live.
- 2026-11-22: Körper-Icons statt bunter Hantel-Icons → PR #8, gemergt und live.
- 2026-11-22: Janis: Läufe Mo/Mi/Fr mit Bericht bis 18:00, Jarvis darf getestete PRs selbst mergen, Bericht mit Testhinweisen, Rückgängig-Hinweis, In Arbeit, Problemen, Pitches und Trainingstipp.
- 2026-11-22: P12 Jarvis-Sync (Variante B: privates GitHub-Repo) von Janis genehmigt.
- 2026-11-22: P12 Jarvis-Sync live (PR #9). Wartet auf Einrichtung durch Janis (privates Repo + Token).
- 2026-11-23: Backlog Komma-Anzeige erledigt + «1 Satz»-Fix → PR #10, gemergt und live. Daten-Sync vom 22.11. gelesen (letztes Training 3.11.). Neue Pitches P13–P15.
- 2026-11-23: Janis hat P13–P15 genehmigt → PR #11, gemergt und live. Pause seit 3.11. ohne Training (Beine seit 22.9.), heute will er Beine trainieren.
- 2026-11-23: Janis wünscht spannendere Berichte (wie ein Pitch, der den Chef beeindruckt). Als Stilregel unter «Ablauf» festgehalten.
- 2026-11-23: Janis will die Idee «Live-Dashboard». Kraftwerk Cockpit gebaut (Skript via PR #12). Die übrigen Ideen hat er abgelehnt. Er wünscht sich, dass Jarvis ihm mehr Arbeit abnimmt, statt neue Features vorzuschlagen.
- 2026-11-23: Janis überträgt Jarvis 4 Daueraufgaben (Plan pflegen, Daten aufräumen, Sync-Wächter, Erholung via Garmin). athletedata ist verbunden, wartet aber noch auf Garmin-Verknüpfung + Abo.
- 2026-11-23: Janis wählt die Gratis-Variante Garmin Personal API statt athletedata. Jarvis hat `garmin.yml` und `garmin_sync.py` gebaut. Schreiben in `kraftwerk-daten` ist im Lauf gesperrt, deshalb legt Janis die Dateien selbst an. Key-Ablauf beachten (max. 1 Jahr).
- 2026-11-23: Garmin-Sync läuft (erster Lauf erfolgreich, alle 6 Endpunkte liefern Daten). Skript liegt in `kraftwerk-daten` unter `.github/workflows/scripts/garmin_sync.py`, täglich 04:17 UTC.
- 2026-11-23: Janis meldet für Mittwoch: Info-Sheet nicht wegwischbar (Bug) und Wunsch nach Geräte-Einstellungen pro Übung. Beides im Backlog, Umsetzung im Lauf am Mi 25.11.
- 2026-11-23: Balance-Check des Plans: Beinbizeps (4 Sätze/Wo.), hintere Schulter (0) und Po zu schwach. Janis hat 3 Tausche am Ganzkörper-Tag genehmigt.
- 2026-11-23: Neuer Rhythmus: Arbeits-Lauf Mo/Mi/Fr 08:34 + Bericht-Lauf 17:37, Antworten über «Eingang», Fragen mit Standard. Erster Arbeits-Lauf am Mi 25.11.
- 2026-11-23: Janis genehmigt alle 7 Ablauf-Ideen: Team Manager auf Arbeits- und Bericht-Lauf umgestellt, erst machen dann fragen, stille Tage, Wochenplan am Montag, P16 Notiz-Knopf, Monats-Check, Sonntags-Wochenüberblick für beide Apps.
- 2026-11-23: Leitbild «Immer besser werden» von Janis aufgenommen: kritischer Blick auf Features, auf Jarvis' eigene Arbeit und ehrliches Feedback an Janis. Gilt auch für den Team Manager.
- 2026-11-23: Aufgeräumt: Team-Manager-Jarvis wird ab jetzt nur in der Team-Manager-Sitzung gepflegt (eigene JARVIS.md, Freeze). Diese Kraftwerk-Sitzung ändert nichts mehr am Team Manager. Der Sonntags-Wochenüberblick liest beide Apps.

## Aus JARVIS.md verschoben am 28.11.2026

### Fr 27.11.2026 – Sofort-Lauf «Einrichtung neue Arbeitsweise» (ca. 11:00–11:45)

**Gemergt / live** (Pages veröffentlicht):
- PR #30 https://github.com/Geissi23/Kraftwerk/pull/30 – automatische Tests bei jedem PR (Syntax, iPhone 13 + SE hell/dunkel, alle Tabs,
  Training komplett, Daten-Erhalt inkl. Jarvis-Sync und altem Backup, keine Konsolenfehler). Absichtlich kaputte Version wird erkannt.
- PR #31 https://github.com/Geissi23/Kraftwerk/pull/31 – Vorschau unter `/preview/` (Review-Agent: 1 blockierender Befund – Workflow
  prüft jetzt, dass der Branch den Schutz enthält – plus Aufräumen alter Vorschau-Stände, Laden aus der Sicherung in Safari; behoben).
  Vorschau steht auf dem Live-Stand. Rückgängig: «PR #31 rückgängig».
- PR #32 https://github.com/Geissi23/Kraftwerk/pull/32 – Einstellungen › «Neu im Test» (Grundgerüst, gerade leer). Neues optionales Feld `beta`.
- PR #33 https://github.com/Geissi23/Kraftwerk/pull/33 – Daumen hoch/runter im Abschluss-Screen, nur wenn etwas im Test ist. Feld `fb`.
- Testen: Einstellungen → Zeile «Neu im Test · Gerade nichts im Test.» Sonst nichts Sichtbares. (Morgenlauf 27.11. steht im Archiv.)

**Nachtrag (zweiter Sofort-Lauf, ca. 11:40):** PR #34 https://github.com/Geissi23/Kraftwerk/pull/34 gemergt – iPhone SE: Übersicht und
Fortschritt liessen sich in Safari 3–7 px seitwärts schieben. Gewichtskarte schmaler, Kalendertage dürfen schmaler werden, Inhalt seitlich
begrenzt (`overflow-x:clip`, Umschalter bleibt oben haften – geprüft). WebKit-Tests jetzt grün → PR #35 macht sie zur Pflicht.
Rückgängig: «PR #34 rückgängig». Kein weiterer Push (keine neue Entscheidung).

**Kritischer Blick:** Testbarkeit der App selbst. Bisher hat jeder Lauf von Hand durchgeklickt; dabei gingen Dinge wie die SE-Breite in
Safari durch, weil lokal nur Chromium läuft. Jetzt prüft WebKit in der CI mit – und hat direkt einen echten Fehler gefunden.

**Daueraufgaben:** Sync-Wächter ok (Jarvis-Sync 26.11. abends, Garmin-Sync gestern 2×, heute noch nicht – üblich Nachmittag).
Erholung unverändert seit dem Morgen, Empfehlung **normal**. Daten aufräumen / Plan pflegen: nichts Neues. Cockpit: erledigt im Morgenlauf.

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

## Aus JARVIS.md verschoben am 30.11.2026

### So 29.11.2026 – Arbeits-Lauf 18:34

- PR #43 https://github.com/Geissi23/Kraftwerk/pull/43 – Körper-Rhythmus: Gewichts-Karte auf der Übersicht einmal pro Woche (ab Montag,
  bis eingetragen; × gilt für die Woche), Trend als Wochenmittel im Körper-Tab, Körpermasse-Karte nur am 1.–7. des Monats, ohne Messungen
  kompakt. Kein neues Datenfeld. Review-Agent: nichts Blockierendes; behoben: kaputter Skip-Wert blendete für immer aus, Gewicht mit
  Zukunftsdatum, alter Trend ohne Hinweis, «−0 kg», Waage-Symbol auf dem SE weg, Tests (Wochenwechsel, altes Skip-Format) ergänzt.
  Gestapelt auf die Sammel-Vorschau, damit nicht wieder Konflikte entstehen. Kein Push (nichts live, keine neue Entscheidung).
- Kritischer Blick (Gewicht-Karte, alt): sie erschien alle 3 Tage und × galt nur für heute – also fast täglich eine Karte über den Kacheln.
  Für 3 Trainings pro Woche zu laut; jetzt eine Frage pro Woche.
- Daueraufgaben: Jarvis-Sync zuletzt heute 08:59 (kein Training seit 25.11.; Mo prüfen). Garmin-Sync heute 15:52 ok, HRV ausgeglichen,
  letzte zwei Nächte ohne Schlafdaten (Uhr nachts nicht getragen?) → **normal**. App-Notizen: keine neuen. Daten aufräumen / Plan: nichts.

### So 29.11.2026 – Arbeits-Lauf 13:34

- PR #37 https://github.com/Geissi23/Kraftwerk/pull/37 gemergt (Frist ohne Einwand abgelaufen, CI grün), Pages veröffentlicht – der
  Gewichtsschritt pro Übung ist live. Rückgängig: «PR #37 rückgängig».
- Sammel-Vorschau #38–#42 steht: https://geissi23.github.io/Kraftwerk/preview/ (Konflikte mit #37 in Feldlisten, `BETA`, Aufwärm-Schritt und
  Tests gelöst; Tests lokal iPhone 13 hell/dunkel grün, keine Konsolenfehler). Push «zum Ausprobieren». Ohne Einwand live Mo 30.11. 13:34.
- Kritischer Blick: Fünf PRs, alle aus demselben alten `main`, kollidieren jetzt einzeln mit #37 – das Stapeln verdoppelt die Konfliktarbeit
  (einmal im Sammel-Branch, nochmals beim Merge). Künftig neue PRs direkt auf dem jeweils neuesten Stand bauen und nach jedem Merge die
  offenen PR-Branches sofort nachziehen.
- Daueraufgaben: Jarvis-Sync zuletzt heute 09:59 (kein neues Training seit 25.11.; ab Mo prüfen). Garmin-Sync gestern ok, heute noch nicht
  (üblich Nachmittag) → **normal**. App-Notizen: keine neuen. Daten aufräumen / Plan pflegen: nichts. Coach-Daueraufgabe startet nach #41 live.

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

### Mo 30.11.2026 – Arbeits-Lauf 08:34

- Fristen abgelaufen, mit Standard entschieden: Squat-Aufwärmsätze vom 23.11. **bleiben so** · Supersätze **im Wechsel** · P20 Ernährung
  B–D **nicht umsetzen** (aus «Später» gestrichen).
- **Wochenplan KW 49** (Rotation «am längsten her», letzte Woche unter dem Ziel, Ganzkörper fehlte): Mo Ganzkörper · Mi Unterkörper ·
  Fr Oberkörper. Erholung **normal** (HRV am unteren Rand von «ausgeglichen», Schlaf eher kurz; Uhr seit 28.11. nachts nicht getragen).
- Coach: erste `coach.json` im privaten Repo geschrieben (Tagesbotschaft + Wochenplan). Die App liest sie noch nicht (kommt mit
  Coach-Karte) – so gibt es beim Bauen echte Daten.
- Kein Code: Merge #38–#42 ist für 13:34 angesetzt, neue PRs auf altem Stand würden wieder Konflikte erzeugen (Lehre vom 29.11.).
  Nutzungszähler (Frist 18:34) baue ich darum direkt auf dem neuen `main`.
- Daueraufgaben: Jarvis-Sync zuletzt 29.11. 09:59, kein Training seit 25.11. (passt zur Pause, kein Sync-Fehler). Garmin-Sync 29.11.
  ok, heute noch nicht (Nachmittag). App-Notizen: keine neuen (25.11. längst erledigt). Daten aufräumen: nichts. Cockpit: Daten
  unverändert (gleiche Prüfsumme) → nur Zeitstempel. Kein Push (nichts live, keine neue Entscheidung).
- Kritischer Blick (Wochenplan bisher): stand nur hier im Protokoll, das Janis nicht liest – wirkungslos. Ab jetzt zusätzlich in
  `coach.json`, sichtbar sobald die Coach-Karte live ist; das macht die Karte zur nächsten Priorität nach dem Merge.

## Archiviert am 7.12.2026 (Lauf 18:34)

### Eingang (erledigt)

- **7.12. Janis (Wochenbericht-Chat): «Alles ok»** → Go für beide Fragen aus dem Wochenbericht vom 7.12.:
  (1) Waden im Ganzkörper-Tag: Sit-up 3 → 2 Sätze, Wadenheben sitzend 2×10–15 am Schluss → **im nächsten Arbeits-Lauf bauen**, Frist
  nicht mehr abwarten. (2) «Aufwärmen bereit» und «Coach» **behalten** → Schalter nach Ablauf der Testphase am Mo 14.12. entfernen,
  Code bleibt, keine weitere Rückfrage.
- **6.12. Janis (Lauf-Chat): «Dann mache ich Schultern und Arme»** → Training ist noch nicht synchronisiert (letzter App-Sync 6.12. 13:15).
  Sobald es da ist: auswerten. Übrige Einträge vom 6.12. erledigt (PR #52 live, Wochenplan) → Archiv.
- **2.12. App-Notizen im Training (Oberkörper, 18:14–18:41):** (1) Pausenzeit «hängt im Bildschirm», (2) Satz-Abschluss kaum sichtbar,
  Übergang zu schnell, (3) prägnanter Ton am Pausen-Ende, Spotify nicht unterbrechen → **erledigt in PR #47, live 2.12. 19:05**.
  (4) «Seated Row springt nach dem 1. Satz zur nächsten Übung» (Supersatz-Wechsel) → **Supersätze aus dem Standard-Plan, PR #51 live
  3.12. 18:40** (Frist ohne Einwand). (5) «Die eine Stange ist 7.5kg» → **erledigt in PR #49, live 3.12.**

### So 6.12.2026 – Arbeits-Lauf 13:34 (kurz)

- Seit dem Morgen: Janis' Chat-Fragen (Bonus-Inhalt, Training heute) waren schon beantwortet, `coach.json` angepasst. Sync 13:15 ok
  (App geöffnet), noch kein Training heute, keine neuen Notizen/👍👎, keine offenen PRs/Kommentare, Pages grün.
- Bonus-Vorschlag vorbereitet: **PR #52 Plan v7** (Schrägbankdrücken → Schulterdrücken KH 3×8–10, Wadenheben → Hammer Curl KH 3×10–12,
  gezielter Tausch nur im Bonus, Verlauf bleibt, neuer Test). Merge Mo 08:34 nach Frist. Kein Push (Frage steht schon offen).

### So 6.12.2026 – Arbeits-Lauf 08:34 (kurz)

- Kein neues Training seit 5.12., keine neuen App-Notizen oder 👍/👎, keine offenen PRs/Kommentare, Pages grün. Garmin-Sync 5.12. ok
  (6.12. folgt später). Erholung → «normal», heute Ruhetag.
- Split nachgerechnet (`gymFreq()` ≈ 1/Woche → `nextWhy()` Ganzkörper): `coach.json` 6.12. «Ruhetag, morgen Ganzkörper» mit Latzug- und
  Split-Squat-Ziel. Cockpit mit dem Ganzkörper-Training vom 5.12. aktualisiert (neue Assets, alte gelöscht).
- Kritischer Blick (Coach-Seite, PR #45, Nutzungszähler seit 2.12.): `coachpage` noch nie getippt, im Training dagegen `coach` 6×,
  «Gerät besetzt» 3×. Die Sofort-Hilfe trägt, die Seite (noch) nicht – am 14.12. mit der Beta-Frage bewerten; wenn weiter 0, Coach-Seite
  auf die Karte reduzieren (Entfernen nur mit Go). Bewusst nichts gebaut (Plan v6 erst 1× im Gym). Kein Push.

### Log bis 30.11.2026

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

## Archiviert am 8.12.2026

### Mo 7.12.2026 – Arbeits-Lauf 13:34 (erster Lauf des Tages, vom 08:34-Lauf gibt es keine Spur)

- **Live:** [PR #52](https://github.com/Geissi23/Kraftwerk/pull/52) Plan v7 (Frist 08:34 ohne Einwand abgelaufen). Vorher → Nachher im Bonus:
  Schrägbankdrücken → Schulterdrücken (Kurzhantel) 3×8–10, Wadenheben → Hammer Curl (Kurzhantel) 3×10–12.
- **Live:** [PR #53](https://github.com/Geissi23/Kraftwerk/pull/53) Bugfix: «Coach-Empfehlung» unter Fortschritt › Training fehlte seit #45 (3.12.),
  weil zwei Funktionen `coachCard` hiessen. Neuer Test findet doppelte Funktionsnamen.
- **Live:** [PR #54](https://github.com/Geissi23/Kraftwerk/pull/54) Bugfix: Plateau-Meldung vergleicht nach einer Pause über 14 Tage nur noch mit den
  Trainings seither (riet vorher zu weniger Gewicht, während der Coach zu mehr riet).
- **Wochenplan KW 50** in `coach.json`: Di · Do · Sa Ganzkörper (Split nachgerechnet: `nextRoutine()` = Ganzkörper), Di auf Mi, falls die Beine
  noch müde sind. Heute Pause und wiegen.
- **Sync-Wächter:** Garmin-Automatik läuft, liefert aber seit dem Abend des 4.12. keine Werte (Uhr nicht getragen oder nicht mit Garmin Connect
  synchronisiert) → Erholung nicht beurteilbar, im Push erwähnt. Keine neuen App-Notizen, 👍/👎 oder Kommentare.
- Cockpit: Daten identisch (Prüfsummen verglichen), nur Zeitstempel. Testen: Fortschritt › Training nach unten; Plan › Bonus. Keine neuen Fragen.

### Log 1.–3.12.2026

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

## Log 4.–5.12.2026 (archiviert am 8.12.2026)

- 2026-12-06 (Arbeits-Lauf 18:34, kurz): seit 13:15 kein App-Sync, das angekündigte Schultern-&-Arme-Training ist noch nicht in den Daten →
  Auswertung Mo 08:34. Keine neuen Notizen/Kommentare, PR #52 grün und mergebar (Frist Mo 08:34), Garmin-Automatik ok, aber ohne Schlaf-/HRV-Werte
  der letzten zwei Nächte. `coach.json` gilt. Nichts gebaut; Coach (a)/(c) sind noch nicht begonnen, (c) ist nach #52 als Nächstes dran. Kein Push.
- 2026-12-06 (Arbeits-Lauf 13:34, kurz): PR #52 Plan v7 (Bonus Schultern & Arme) vorbereitet, Merge Mo nach Frist. Kein Push.
- 2026-12-06 (Arbeits-Lauf 08:34, kurz): `coach.json` 6.12., Cockpit aktualisiert, Protokolle 4.12. archiviert. Kein Push.
- 2026-12-06 (selbstkritisch): Die Coach-Seite habe ich als Teil von #45 gebaut, ohne zu prüfen, ob Janis überhaupt eine zweite Coach-Ansicht
  braucht – drei Tage Nutzungsdaten sagen bisher nein. Nächstes Mal zuerst die kleinste Form bauen und mit dem Zähler belegen.
- 2026-12-05 (Arbeits-Lauf 18:34): Ganzkörper-Training ausgewertet, `coach.json` an die App angeglichen, Protokolle 3.12. archiviert. Kein Push.
- 2026-12-05 (selbstkritisch, 18:34): Zwei Tage «Unterkörper» als Tagesbotschaft, während die App nach meiner eigenen Regel (#42) Ganzkörper
  vorschlug – ich habe die Empfehlung aus dem Wochenplan abgeschrieben statt aus dem Code nachgerechnet. Zwei Stimmen, die sich widersprechen, kosten Vertrauen.
- 2026-12-05 (Arbeits-Lauf 13:34, kurz): Sync ok, Plan v6 auf dem Gerät migriert, sonst nichts zu tun. Kein Push.
- 2026-12-05 (Arbeits-Lauf 08:34, kurz): kein Training seit 2.12., `coach.json` 5.12., Cockpit-Zeitstempel, Protokolle 2.12. archiviert. Kein Push.
- 2026-12-05 (selbstkritisch): Die Tagesbotschaft vom 4.12. hat das Training angekündigt, das dann ausfiel – sie gilt aber nur einen
  Tag; besser wäre, sie offen für «heute oder morgen» zu formulieren, wenn das Wochenende Spielraum lässt.

- 2026-12-04 (Arbeits-Lauf 18:34, kurz): kein Training/Sync seit 2.12., keine Notizen, PRs oder Kommentare, CI/Pages grün,
  Garmin-Sync ok (keine Aktivität heute), `coach.json` gilt. Unterkörper offen → Plan v6 erst nach dem nächsten Training bewerten. Kein Push.
- 2026-12-04 (Arbeits-Lauf 13:34, kurz): nichts Neues; «Was ist dran» war schon gebaut → Roadmap bereinigt. Kein Push.
- 2026-12-04 (selbstkritisch, 13:34): «Was ist dran» stand fünf Tage als offen auf der Roadmap, obwohl die Logik längst existierte –
  vor dem Eintragen einer Aufgabe kurz im Code nachsehen.

- 2026-12-04 (Arbeits-Lauf 08:34): PR #46 live (Wasser weg), Vorschau zurückgesetzt, `coach.json`, Cockpit-Zeitstempel. Push.
- 2026-12-04 (selbstkritisch): Der Code-Klon stand wieder auf losgelöstem HEAD (Vorschau-Commit) – die Regel «zu Beginn
  `checkout -B main origin/main`» gilt für beide Repos und gehört in den ersten Befehl, nicht in den zweiten.

### Do 10.12.2026 – Arbeits-Lauf 18:34

- **Live:** [PR #62](https://github.com/Geissi23/Kraftwerk/pull/62) Monats-Bilanz (Frist ohne Einwand abgelaufen). Vorher main (#64) nachgezogen, Tests lokal und CI grün
  (Chromium und WebKit), Pages hat veröffentlicht. Testen: Fortschritt › Training › unten.
- **Vorschau:** [PR #65](https://github.com/Geissi23/Kraftwerk/pull/65) Trainingstage im Kalender, main (#62) nachgezogen, Tests lokal grün. Testen: Vorschau › Einstellungen ›
  «Trainingstage im Kalender». Merge Fr 11.12. 18:34 ohne Einwand.
- **Feature-Check:** RIR-Eingabe (Reserve pro Satz) wird im Training genutzt → behalten.
- Kein neuer App-Sync seit dem 7.12. abends (falls heute Beine trainiert wurde, kommt es beim nächsten Öffnen). Garmin-Sync von heute steht noch aus. `coach.json` gilt bis heute Abend.

### Do 10.12.2026 – Arbeits-Lauf 13:34 (kurz)

- Nichts fällig (Merge #62 und Vorschau #65 um 18:34, Coach-Idee ab Fr). Kein neuer App-Sync seit dem 7.12. abends, keine Notizen, keine Kommentare, CI grün.
- **Feature-Check:** Scheibenrechner wird im Training genutzt (seit 2.12. mehrfach) → behalten.

### Do 10.12.2026 – Arbeits-Lauf 08:34

- **Live:** [PR #64](https://github.com/Geissi23/Kraftwerk/pull/64) Kalender-Dateien (statisch, ohne persönliche Daten; App unverändert).
- **Neu:** [PR #65](https://github.com/Geissi23/Kraftwerk/pull/65) Einstellungen › «Trainingstage im Kalender»: Tage + Startzeit, je Tag ein wöchentlicher
  Termin mit Erinnerung. Review-Agent: nichts Blockierendes; behoben: echter Link statt window.open (kein Hängenbleiben in der Home-Bildschirm-App),
  «Geöffnet» statt «Hinzugefügt», Hinweis bei anderer Startzeit, Wochenziel 7, Label, mehr Tests. Bewusst: Doppeltipp öffnet den Dialog zweimal (harmlos).
  Vorschau ab 18:34 (bis dahin zeigt sie #62).
- `coach.json`: heute Beine (Gewichte wie am 23.11., Muskelkater-Hinweis). Cockpit: Daten unverändert seit 9.12. → nichts hochgeladen.
- **Feature-Check:** Trainingsvorschlag der App vs. Coach-Wochenplan – heute widersprechen sie sich (Janis will Beine, die App schlägt anderes vor) → Idee unter «Offene Fragen».
- Kein neuer App-Sync seit dem 7.12. abends (Plan v8, `coachApplied` weiter offen), keine Notizen, Garmin-Sync gestern ok (Schlaf der letzten Nacht fehlt noch).
