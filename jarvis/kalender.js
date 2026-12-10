// Erzeugt kalender/<tag>-<HH>.ics: ein wöchentlich wiederkehrender Trainingstermin pro Wochentag und Startzeit
// (06–22 Uhr, 75 Min., Erinnerung 1 Std. vorher). Keine persönlichen Daten – die App verlinkt die passende Datei.
// Aufruf: node jarvis/kalender.js [ordner]   (Standard: kalender)
const fs=require('fs'),path=require('path');
const out=process.argv[2]||path.join(__dirname,'..','kalender');
fs.mkdirSync(out,{recursive:true});
const DAYS=[['mo','MO','07'],['di','TU','08'],['mi','WE','09'],['do','TH','10'],['fr','FR','11'],['sa','SA','12'],['so','SU','13']]; // Woche ab Mo 7.12.2026
const TZ=['BEGIN:VTIMEZONE','TZID:Europe/Zurich',
  'BEGIN:DAYLIGHT','TZOFFSETFROM:+0100','TZOFFSETTO:+0200','TZNAME:CEST','DTSTART:19700329T020000','RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU','END:DAYLIGHT',
  'BEGIN:STANDARD','TZOFFSETFROM:+0200','TZOFFSETTO:+0100','TZNAME:CET','DTSTART:19701025T030000','RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU','END:STANDARD',
  'END:VTIMEZONE'];
let n=0;
for(const [tag,by,d] of DAYS)for(let h=6;h<=22;h++){
  const hh=String(h).padStart(2,'0');
  const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Kraftwerk//Trainingstage//DE','CALSCALE:GREGORIAN','METHOD:PUBLISH',...TZ,
    'BEGIN:VEVENT',`UID:kraftwerk-training-${tag}-${hh}@geissi23.github.io`,'DTSTAMP:20261210T000000Z',
    `DTSTART;TZID=Europe/Zurich:202612${d}T${hh}0000`,'DURATION:PT1H15M',`RRULE:FREQ=WEEKLY;BYDAY=${by}`,
    'SUMMARY:Kraftwerk · Training','DESCRIPTION:Kraftwerk öffnen – die App weiss\\, was dran ist.','URL:https://geissi23.github.io/Kraftwerk/',
    'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:Kraftwerk · Training','TRIGGER:-PT1H','END:VALARM',
    'END:VEVENT','END:VCALENDAR'];
  fs.writeFileSync(path.join(out,`${tag}-${hh}.ics`),lines.join('\r\n')+'\r\n');n++;
}
console.log(n+' Dateien in '+out);
