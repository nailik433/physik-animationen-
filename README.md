# Physik-Animationen

Interaktive Physik-Animationen für den Unterricht, sortiert nach **Klasse 7 · 8 · 9 · 10** und darin nach **Thema** (Unterkategorie).
Reines HTML/CSS/JavaScript – kein Build, keine Installation, keine Internetverbindung nötig.

## Öffnen

- Lokal: `index.html` im Browser öffnen (Doppelklick genügt).
- Online: in den Repository-Einstellungen unter *Pages* den Branch `main` (Ordner `/`) veröffentlichen.

## Aktueller Stand

| Klasse | Thema | Animation |
|---|---|---|
| 7 | Magnetismus | Elementarmagnete: Nagel magnetisieren |
| 7 | Magnetismus | Lernumgebung Magnetismus: Teste dich selbst (Blitz-Check, 8 Module, Abschlusscheck; QR-Code und Einzeldatei im Ordner `material/`) |
| 7 | Optik | Licht durch ein Loch – Randstrahlen (Fleckgröße bei Punkt und Flamme) |
| 8 | Kräfte | Goldene Regel der Mechanik (mit Arbeitsblatt als Word-Datei im Ordner) |
| 8 | Druck und Gase | Boyle-Mariotte: Interaktive Lernstation |
| 9 | Elektrizität | Leiter und Nichtleiter |
| 9 | Elektrizität | Der Weg durch das Lämpchen |
| 9 | Elektrizität | Stromstärke im Modell |
| 9 | Elektrizität | Rollenspiel: Wir sind der Stromkreis |
| 9 | Elektrizität | E-Lehre: Teste dich selbst |
| 10 | Induktion und Transformator | Transformator-Labor |
| 10 | Induktion und Transformator | Elektromagnetismus: Teste dich selbst |
| 10 | Induktion und Transformator | Die Diode – Lernpfad |
| 10 | Elektrische Energieversorgung | Vom Kraftwerk zur Steckdose |
| 10 | Wärmelehre | Temperatur und Teilchen |

**Informatik** (eigener Reiter in der Übersicht):

| Klasse | Thema | Animation |
|---|---|---|
| 7 | Daten und Codierung | Mission Bitti: Bit, Byte und Buchstaben |

**Mathematik** (eigener Reiter in der Übersicht):

| Klasse | Thema | Animation |
|---|---|---|
| 6 | Brüche | Erweitern und Kürzen: verfeinern und vergröbern (Lernpfad) |
| 7 | Geometrie | Winkel messen und zeichnen |
| 7 | Geometrie | Besondere Linien im Dreieck |
| 7 | Geometrie | Satz des Thales |

Die Klassenzuordnung steht in `daten/animationen.js` und lässt sich dort jederzeit ändern (Eintrag `klasse`/`thema` anpassen, Ordner bei Bedarf verschieben).

## Neue Animation hinzufügen

1. Vorlage kopieren: `animationen/_vorlage.html` →
   `animationen/klasse-<N>/<thema>/<name>.html`
   (Ordner in Kleinbuchstaben, ohne Umlaute, z. B. `klasse-8/optik/lichtbrechung.html`).
2. Animation in der neuen Datei ausarbeiten. Gemeinsame Helfer (Schaltsymbole, Elektronen, Diagramme, Regler) stehen in `assets/common.js`.
3. In `daten/animationen.js` einen Eintrag ergänzen:

   ```js
   {
     klasse: 8,
     thema: 'Optik',                       // neuer Name = neue Unterkategorie, entsteht automatisch
     titel: 'Lichtbrechung',
     beschreibung: 'Ein Satz, was die Animation zeigt.',
     datei: 'animationen/klasse-8/optik/lichtbrechung.html',
     icon: '🔦',
     tags: ['Brechung', 'Snellius']
   }
   ```

Die Übersicht sortiert Klassen aufsteigend und Themen alphabetisch – sie muss nicht angefasst werden.

Für die Reiter **Informatik** und **Mathematik** im Eintrag als erste Zeile `fach: 'Informatik',` bzw. `fach: 'Mathematik',` ergänzen und die Datei unter `animationen/informatik/klasse-<N>/<thema>/` bzw. `animationen/mathematik/klasse-<N>/<thema>/` ablegen. Ohne `fach` gehört ein Eintrag zu Physik.

## Aufbau

```
index.html                 Übersicht (Klasse → Thema → Animation, mit Suche)
daten/animationen.js       Verzeichnis aller Animationen
assets/style.css           gemeinsames Design (Hell/Dunkel, Beamer-tauglich)
assets/common.js           gemeinsame Helfer (Phys.*)
animationen/_vorlage.html  Startpunkt für neue Animationen
animationen/klasse-N/thema/*.html
```

## Farbcode (in allen Animationen gleich)

Elektronen / Minuspol **blau** · Pluspol **rot** · Spannung U **violett** · Stromstärke I **türkis** · Widerstand R **orange** · Leistung/Energie P, E **rot**.
