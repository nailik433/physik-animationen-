/* ==========================================================
   VERZEICHNIS ALLER ANIMATIONEN
   Die Übersichtsseite (index.html) baut sich komplett aus dieser Liste auf.
   Neue Unterkategorie = einfach einen neuen "thema"-Namen verwenden.
   Neue Animation     = einen Eintrag unten ergänzen (siehe README.md).
   Informatik/Mathematik = zusätzlich  fach: 'Informatik',  bzw.  fach: 'Mathematik',  als erste Zeile im Eintrag (eigener Reiter).
   ========================================================== */
window.PHYSIK = {
  klassen: [7, 8, 9, 10],

  animationen: [
    {
      klasse: 7,
      thema: 'Magnetismus',
      titel: 'Elementarmagnete: Nagel magnetisieren',
      beschreibung: 'Ein Eisennagel wird durch Streichen magnetisiert und durch Klopfen oder Erhitzen wieder entmagnetisiert – im Modell der Elementarmagnete.',
      datei: 'animationen/klasse-7/magnetismus/elementarmagnete/nagel_magnetisierung.html',
      icon: '🧲',
      tags: ['Elementarmagnete', 'Magnetisieren', 'Entmagnetisieren', 'Nagel', 'Curie-Temperatur']
    },
    {
      klasse: 7,
      thema: 'Magnetismus',
      titel: 'Lernumgebung Magnetismus: Teste dich selbst',
      beschreibung: 'Selbsttest zur Klassenarbeit: Blitz-Check, acht Module (Fair testen, magnetische Stoffe, Polregel, Elementarmagnete, Abschirmung, Kompass und Erde, Feldlinien, Strom und Magnetfeld) mit Animationen und Fragen mit sofortiger Rückmeldung, dazu ein Abschlusscheck.',
      datei: 'animationen/klasse-7/magnetismus/lernumgebung/index.html',
      icon: '🧭',
      tags: ['Magnetismus', 'Selbsttest', 'Polregel', 'Elementarmagnete', 'Feldlinien', 'Oersted', 'Kompass', 'Blitz-Check']
    },
    {
      klasse: 7,
      thema: 'Optik',
      titel: 'Licht durch ein Loch – Randstrahlen',
      beschreibung: 'Lichtquelle, Lochschirm und Schirm von der Seite: Abstände und Lochgröße verschieben und beobachten, wie groß der helle Fleck wird – mit Randstrahlen, als Punkt oder als echte Flamme mit unscharfem Rand.',
      datei: 'animationen/klasse-7/optik/licht-durch-ein-loch/index.html',
      icon: '💡',
      tags: ['Lichtausbreitung', 'Randstrahlen', 'Lochkamera', 'Schatten', 'Lichtquelle', 'Loch']
    },
    {
      klasse: 8,
      thema: 'Kräfte',
      titel: 'Goldene Regel der Mechanik',
      beschreibung: 'Lernstationen zur Goldenen Regel: Was man an Kraft spart, muss man an Weg zugeben. Mit Arbeitsblatt (Word) im selben Ordner.',
      datei: 'animationen/klasse-8/kraefte/goldene-regel/goldene_regel.html',
      icon: '⚖️',
      tags: ['Goldene Regel', 'Kraft', 'Weg', 'Arbeit', 'Flaschenzug', 'Hebel']
    },
    {
      klasse: 8,
      thema: 'Druck und Gase',
      titel: 'Boyle-Mariotte: Interaktive Lernstation',
      beschreibung: 'Ein Gas wird im Zylinder zusammengedrückt: p · V bleibt konstant. Mit Teilchenmodell, Messtabelle und Diagramm.',
      datei: 'animationen/klasse-8/druck-gase/boyle-mariotte/index.html',
      icon: '🧪',
      tags: ['Gasdruck', 'Volumen', 'Kolben', 'Teilchenmodell', 'Hyperbel']
    },
    {
      klasse: 9,
      thema: 'Elektrizität',
      titel: 'Leiter und Nichtleiter',
      beschreibung: 'Materialproben im Stromkreis und der Blick ins Material: Metalle, Graphit, Lackdraht, Kunststoff, Holz, Glas, Luft sowie destilliertes Wasser und Salzwasser (Ionenfluss). Mit Versuchsprotokoll.',
      datei: 'animationen/klasse-9/elektrizitaet/leiter-nichtleiter/index.html',
      icon: '🔌',
      tags: ['Leiter', 'Nichtleiter', 'Isolator', 'freie Elektronen', 'Salzwasser', 'Ionen']
    },
    {
      klasse: 9,
      thema: 'Elektrizität',
      titel: 'Der Weg durch das Lämpchen',
      beschreibung: 'Die Elektronen kommen am einen Anschluss hinein, laufen durch den Glühdraht und verlassen das Lämpchen am anderen.',
      datei: 'animationen/klasse-9/elektrizitaet/weg-durchs-laempchen/index.html',
      icon: '💡',
      tags: ['Glühlampe', 'Anschlüsse', 'Stromkreis', 'Elektronen']
    },
    {
      klasse: 9,
      thema: 'Elektrizität',
      titel: 'Stromstärke im Modell',
      beschreibung: 'Elektronen schubsen sich wie Kugeln im Schlauch oder die Glieder einer Fahrradkette: Mit dem Finger anschieben, an A, B und C zählen – überall kommt gleich viel vorbei.',
      datei: 'animationen/klasse-9/elektrizitaet/stromstaerke-im-modell/index.html',
      icon: '🔢',
      tags: ['Stromstärke', 'Zählstellen', 'Elektronen', 'Schubsen', 'Fahrradkette', 'Schlauch']
    },
    {
      klasse: 9,
      thema: 'Elektrizität',
      titel: 'Rollenspiel: Wir sind der Stromkreis',
      beschreibung: 'Zwölf Elektronen laufen im Kreis, die Zählstellen A, B und C zählen mit: Überall kommen gleich viele vorbei – die Stromstärke ist überall gleich. Umschaltbar auf zwei Lämpchen: 4 Energiekärtchen, Lämpchen 1 bekommt 3, Lämpchen 2 nur 1.',
      datei: 'animationen/klasse-9/elektrizitaet/rollenspiel-stromkreis/index.html',
      icon: '🚶',
      tags: ['Stromstärke', 'Stromkreis', 'Elektronen', 'Rollenspiel', 'Energie']
    },
    {
      klasse: 9,
      thema: 'Elektrizität',
      titel: 'E-Lehre: Teste dich selbst',
      beschreibung: 'Selbsttest und Wiederholung zur E-Lehre in sechs Modulen: Forscher-Weg, einfacher Stromkreis, Schaltzeichen und Schaltpläne, Leiter und Nichtleiter, Stromstärke, Messen und Reihenschaltung. Mit Animationen und Rückmeldung.',
      datei: 'animationen/klasse-9/elektrizitaet/e-lehre-teste-dich-selbst/index.html',
      icon: '🔋',
      tags: ['Selbsttest', 'Stromkreis', 'Schaltplan', 'Leiter', 'Stromstärke', 'Reihenschaltung', 'Amperemeter']
    },
    {
      klasse: 10,
      thema: 'Induktion und Transformator',
      titel: 'Transformator-Labor',
      beschreibung: 'Wann leuchtet die Lampe an der Sekundärspule? Gleichspannung, Umstecken und Wechselspannung im Vergleich.',
      datei: 'animationen/klasse-10/induktion-transformator/transformator-labor/index.html',
      icon: '🧰',
      tags: ['Transformator', 'Induktion', 'Wechselspannung', 'Magnetfeld', 'Eisenkern']
    },
    {
      klasse: 10,
      thema: 'Induktion und Transformator',
      titel: 'Elektromagnetismus: Teste dich selbst',
      beschreibung: 'Selbsttest zur Klasse 10: Elektromagnet und Induktion, Gleich- und Wechselspannung, Transformator, Leistung und Energie, Fernleitung und Stromnetz. Mit Animationen, Rechenaufgaben und Rückmeldung.',
      datei: 'animationen/klasse-10/induktion-transformator/elektromagnetismus-teste-dich-selbst/index.html',
      icon: '🧲',
      tags: ['Selbsttest', 'Induktion', 'Transformator', 'Wechselspannung', 'Leistung', 'Energieversorgung']
    },
    {
      klasse: 10,
      thema: 'Induktion und Transformator',
      titel: 'Die Diode – Lernpfad',
      beschreibung: 'Stunde 6: Wie macht ein Ladegerät aus 230 V nur noch 5 V? Gruppenarbeit mit Steckbrett und iPad: Diode als Ventil, Polungsanzeiger, Diode an Wechselspannung, Brücke mit vier Dioden und Kondensator.',
      datei: 'animationen/klasse-10/induktion-transformator/die-diode-lernpfad/index.html',
      icon: '🔌',
      tags: ['Diode', 'Gleichrichter', 'Wechselspannung', 'Gleichspannung', 'Ladegerät', 'LED', 'Kondensator']
    },
    {
      klasse: 10,
      thema: 'Elektrische Energieversorgung',
      titel: 'Vom Kraftwerk zur Steckdose',
      beschreibung: 'Lernumgebung (Stunde 5): Der Weg der Energie vom Generator über Hochspannungsleitungen und Umspannwerke bis zur Steckdose. Mit Animationen, Simulationen, Arbeitsblatt-Aufgaben und Abschlussquiz.',
      datei: 'animationen/klasse-10/elektrische-energieversorgung/vom-kraftwerk-zur-steckdose/index.html',
      icon: '🏭',
      tags: ['Kraftwerk', 'Generator', 'Hochspannung', 'Transformator', 'Stromnetz', 'Leistung', 'Wärmeverlust']
    },
    {
      klasse: 10,
      thema: 'Wärmelehre',
      titel: 'Temperatur und Teilchen',
      beschreibung: 'Teilchenmodell der Temperatur: Farbe verteilt sich in kaltem und heißem Wasser unterschiedlich schnell; mit dem Temperaturregler (−273 bis 200 °C) werden die Teilchen langsamer oder schneller, für Wasser, Alkohol, Stickstoff und Eisen mit fest, flüssig, gasförmig. Celsius- und Kelvin-Skala.',
      datei: 'animationen/klasse-10/waermelehre/temperatur-und-teilchen/index.html',
      icon: '🌡️',
      tags: ['Temperatur', 'Teilchenmodell', 'Aggregatzustände', 'absoluter Nullpunkt', 'Kelvin', 'Diffusion', 'Wärmelehre']
    },
    {
      fach: 'Informatik',
      klasse: 7,
      thema: 'Daten und Codierung',
      titel: 'Mission Bitti: Bit, Byte und Buchstaben',
      beschreibung: 'Lernmission zu Bit und Byte: Wie viele Muster entstehen aus Bits, wie viel Platz braucht das Alphabet, und wie funktioniert ein Geheimcode?',
      datei: 'animationen/informatik/klasse-7/daten-codierung/mission-bitti/index.html',
      icon: '💾',
      tags: ['Bit', 'Byte', 'Binärcode', 'Codierung', 'Buchstaben', 'Mission']
    },
    {
      fach: 'Mathematik',
      klasse: 7,
      thema: 'Geometrie',
      titel: 'Winkel messen und zeichnen',
      beschreibung: 'Winkel mit dem Geodreieck ablesen und anlegen, spitze, rechte, stumpfe und überstumpfe Winkel unterscheiden, Winkel selbst zeichnen.',
      datei: 'animationen/mathematik/klasse-7/geometrie/winkel-messen-zeichnen/index.html',
      icon: '📐',
      tags: ['Winkel', 'Geodreieck', 'messen', 'zeichnen', 'Geometrie']
    },
    {
      fach: 'Mathematik',
      klasse: 6,
      thema: 'Brüche',
      titel: 'Erweitern und Kürzen: verfeinern und vergröbern',
      beschreibung: 'Lernpfad: Brüche gleichwertig machen – Schokoriegel, Rechteck, Kreis und Zahlenstrahl verfeinern (erweitern) und wieder vergröbern (kürzen), mit Aufgaben zum Mitmachen.',
      datei: 'animationen/mathematik/klasse-6/brueche/erweitern-und-kuerzen/index.html',
      icon: '🍫',
      tags: ['Brüche', 'erweitern', 'kürzen', 'verfeinern', 'vergröbern', 'gleichwertige Brüche', 'Lernpfad']
    },
    {
      fach: 'Mathematik',
      klasse: 7,
      thema: 'Geometrie',
      titel: 'Besondere Linien im Dreieck',
      beschreibung: 'Mittelsenkrechten, Winkelhalbierenden, Höhen und Seitenhalbierenden im Dreieck erkunden, Eckpunkte verschieben und die Schnittpunkte beobachten.',
      datei: 'animationen/mathematik/klasse-7/geometrie/besondere-linien-im-dreieck/index.html',
      icon: '📐',
      tags: ['Dreieck', 'Mittelsenkrechte', 'Winkelhalbierende', 'Höhe', 'Seitenhalbierende', 'Umkreis', 'Inkreis', 'Schwerpunkt']
    },
    {
      fach: 'Mathematik',
      klasse: 7,
      thema: 'Geometrie',
      titel: 'Satz des Thales',
      beschreibung: 'Punkt auf dem Halbkreis über dem Durchmesser verschieben: Der Winkel an der Spitze bleibt immer 90°.',
      datei: 'animationen/mathematik/klasse-7/geometrie/satz-des-thales/index.html',
      icon: '⭕',
      tags: ['Thales', 'Halbkreis', 'rechter Winkel', 'Kreis', 'Geometrie']
    }
  ]
};
