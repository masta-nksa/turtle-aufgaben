# Turtle-Aufgaben

Lernaufgaben für [Turtle](https://masta-nksa.github.io/turtle/) (Python mit der Turtle im
Browser, Repo [masta-nksa/turtle](https://github.com/masta-nksa/turtle)). Das Tool bleibt
kursunabhängig; die Kurse liegen hier, ein Ordner pro Kurs. Für die Schülerinnen und Schüler sieht
es aus, als wären die Aufgaben im Tool eingebaut.

## Kurse

| Ordner | Kurs | Link für die Klasse |
| --- | --- | --- |
| `beispiel/` | Programmieren mit der Turtle: 6 Einheiten und Projekt Snake (10–12 Doppelstunden); dazu 6 Dossiers für Papier (Word) und 3 Kompakt-Dossiers für je zwei Einheiten, mit Lösungen online (`beispiel/dossier/`) | <https://masta-nksa.github.io/turtle/?kurs=turtle-aufgaben/beispiel> |

Ein Link auf eine bestimmte Aufgabe: `…?kurs=turtle-aufgaben/beispiel&aufgabe=achteck`
(in der Aufgabe: «Link zum Teilen kopieren»).

## Aufbau eines Kurses

```
<kurs>/kurs.json     Reihen und Aufgaben (Format: README des Tools, «Aufgabenformat»)
<kurs>/bilder/…      optional, Bilder zu Aufgaben («bild»: "bilder/blume.png")
<kurs>/dossier/…     optional, Dossiers für Papier und ihre Lösungen (siehe «Dossiers für Papier»)
```

Der Beispielkurs ist so gegliedert:

- **Einheiten 1–6** (Reihen): Zeichnen · Wiederholen · Eigene Befehle · Veränderung · Entscheiden
  und Zufall · Interaktion. Eine Einheit ist eine Doppelstunde (3 und 4: anderthalb), mit 6–9
  Pflichtaufgaben in festem Rhythmus (frei nach PRIMM: erst tun, dann denken):
  - **Einstieg**: *Ausprobieren* (`art: "ausprobieren"`, erledigt nach dem ersten Start): ein
    lauffähiges Programm starten und verändern. Dann *Vorhersagen* mit einer geprüften Frage
    `vorher` (Bild, Text oder Zahl), bevor das Programm läuft.
  - **Üben**: 3–5 Aufgaben mit Zielbild: *Nachbauen* (oft mit einer Frage `nachher`), *Ordnen*
    (die richtigen Zeilen stehen durcheinander und ohne Einrückung im Startcode) und *Fehler finden*.
  - **Werkstatt** (`art: "werkstatt"`): eine offene Aufgabe für 20–30 Minuten mit Checkliste und
    Ideenkarten (`ideen`), selbst abgehakt.
  - **Zusatz** (★, `zusatz`): *Knobeln* (`art: "knobeln"`) und eine *Selbstkontrolle*
    (`kontrolle`) mit Zielbild, ohne Hinweise. Freiwillig; zählen nicht zum Fortschritt.
- **Projekt Snake**: sechs Meilensteine, die aufeinander aufbauen, mit Checklisten zum Selbst-Prüfen;
  die Hinweise führen in Stufen hin (Frage, Teil, Verweis auf ein Konzept), ohne fertigen Code.
  Dazu ★ Erweiterungen als Werkstatt.
- Schnee als kleine Animation: «Es schneit» (Einheit 2, die Turtle als Figur) und «Die
  Schneeflocke fällt» (Einheit 3, `clear`/`update` mit eigenem Befehl).
- **Konzepte**: Die Etiketten bei den Aufgaben und der Knopf «Konzepte» öffnen die Konzepte in der
  Doku des Tools (nach <https://oinf.hexcode.ch/konzepte>, Nicolas Ruh): `befehle`, `variablen`,
  `schleifen`, `verzweigungen`, `funktionen`, `modulo`, `zufall`, `farben`, `text`, `eingaben`,
  `listen`, `objekte`, `ereignisse`, `animation`. Der Kurs braucht kein eigenes Feld `konzepte`;
  nur ein Konzept, das das Tool nicht hat, käme dort mit neuer id dazu.

## Dossiers für Papier

Zu den Einheiten 1–6 des Beispielkurses gibt es je ein Dossier als Word-Datei (A4), zum Ausdrucken
und Anpassen: <https://masta-nksa.github.io/turtle-aufgaben/beispiel/dossier/>. Es lässt sich ohne
Computer bearbeiten oder zusätzlich zu den Aufgaben im Tool.

- **Lernziele** in der Ich-Form mit Anforderungsbereich (AFB I–III) und Selbsteinschätzung.
- **Theorie**: Zusammenfassung der Einheit mit Beispielen, Bildern und Stolpersteinen, passend zu
  den Konzepten der Doku im Tool.
- **Übungen** im Rhythmus des Kurses, aber andere Aufgaben als im Tool: von Hand ausführen,
  vorhersagen (Bildauswahl), rechnen und Wertetabellen, Programm schreiben (Zeilen mit
  Einrückungslinien), Zeilen ordnen (Streifen zum Nummerieren oder Ausschneiden), Fehler finden,
  Werkstatt zum Planen, ★ Knobeln, ★ Selbstkontrolle. Etiketten verweisen auf die passende
  Aufgabe im Tool («Im Tool: …») oder sagen, dass sich das Programm im Tool prüfen lässt.
- **Lösungen** online: Zu Beginn der Übungen führt ein QR-Code auf die Lösungsseite des Dossiers.
  Dort stehen Antworten, Bilder und Programme; «Im Tool öffnen» lädt ein Programm über den
  Teilen-Link ins Tool (das Tool fragt zuerst, gestartet wird nichts).

**Kompakt-Dossiers**: Zusätzlich gibt es drei kürzere Dossiers für je zwei Einheiten (1+2, 3+4, 5+6),
je in einer Lektion (etwa 40 Minuten) zu bearbeiten. Aufbau: höchstens vier Lernziele (eine
Viertelseite), «Das Wichtigste» auf einer Seite, dann sechs bis sieben Übungen mit Minutenangabe
(zusammen etwa 35 Minuten), gegliedert in Teil A und Teil B nach Einheit, und zwei ★ Zusätze. Die
Übungen sind eine Auswahl aus den sechs Dossiers (gleiche Programme, gleiche Lösungen). Lösungen wie
oben über QR-Code, Seiten `loesungen/kompakt-1-2.html` usw.

```
beispiel/dossier/index.html                     Übersicht mit Downloads
beispiel/dossier/dossier-1-zeichnen.docx …       die sechs Dossiers (Word)
  dossier-6-interaktion.docx
beispiel/dossier/kompakt-1-2-zeichnen-wiederholen.docx …   drei Kompakt-Dossiers (Word)
  kompakt-5-6-entscheiden-interaktion.docx
beispiel/dossier/loesungen/1.html … 6.html      Lösungen (Ziel der QR-Codes)
beispiel/dossier/loesungen/kompakt-1-2.html,    Lösungen der Kompakt-Dossiers
  kompakt-3-4.html, kompakt-5-6.html
dossier/dossier.css, dossier/dossier.js          Layout und Figuren der Lösungsseiten, für alle Kurse
```

Die Word-Dateien sind die Vorlage: Änderungen direkt in Word machen. Die QR-Codes zeigen auf
`https://masta-nksa.github.io/turtle-aufgaben/<kurs>/dossier/loesungen/<n>.html`; Dateinamen der
Lösungsseiten darum nicht ändern.

Lösungen gibt es nur zu den Übungen der Dossiers, nie zu den Aufgaben im Tool. Eine Übung, die
einer Aufgabe im Tool gleicht, wird darum so abgeändert, dass ihre Lösung die Aufgabe im Tool
nicht verrät.

Bilder der Lösungsseiten entstehen beim Öffnen aus einer kleinen Turtle in JavaScript, unten auf
der Seite: `Dossier.figur("haus", function (t) { t.goto(100, 0); … })` und im Text
`<figure class="figur" data-figur="haus" data-start data-achsen></figure>`. Die Turtle `t` kennt
`forward`, `back`, `left`, `right`, `goto`, `setheading`, `penup`, `pendown`, `circle(r, extent)`,
`dot(d, farbe)`, `color`, `pensize`, `begin_fill`, `end_fill`, `write(text, pt)`. Weitere
Attribute (Massstab, Achsen, Turtle am Start/Ende) stehen am Anfang von `dossier.js`. Programme
stehen in `<pre class="tool" data-name="Dossier 1 · Fahne">…</pre>`; `dossier.js` setzt den Link
«Im Tool öffnen» darunter (`from turtle import *` kommt davor, wenn es fehlt).

Jeder Codeblock der Theorie und jedes Lösungsprogramm muss mit `from turtle import *` davor im
Tool fehlerfrei laufen.

## Aufgaben schreiben

1. Aufgabe in `kurs.json` eintragen (`id` eindeutig im ganzen Kurs; nie nachträglich ändern,
   sonst verlieren die Schülerinnen und Schüler Programm und Haken).
2. Soll das Tool automatisch prüfen: Zielbild erzeugen.
   - Tool mit `?werkzeug=ziel` öffnen: <https://masta-nksa.github.io/turtle/?werkzeug=ziel>.
   - Die eigene Lösung einfügen und «Start» drücken.
   - Unter dem Feld steht das Zielbild als JSON; «Farben übernehmen» nur ankreuzen, wenn die
     Farbe Teil der Aufgabe ist. «Kopieren» und als `"ziel"` in die Aufgabe einfügen.
   - **Die Lösung selbst kommt nicht ins Repo**, nur das Ziel.
3. Den Text so genau schreiben, dass das Ziel eindeutig ist: Startpunkt, Längen, Drehrichtung
   («nach links drehend»), Farbnamen, wenn sie geprüft werden.
4. Den Startcode prüfen: Er darf die Aufgabe nicht schon lösen.
5. Fragen `vorher`/`nachher`: Den Schlüssel für `richtig` erzeugt das Fragen-Werkzeug
   (<https://masta-nksa.github.io/turtle/?werkzeug=frage>, im Kurs mit `&werkzeug=frage`). Bilder
   als Antworten sind Zielbilder aus dem Zielbild-Werkzeug (nur `elemente`). Die richtige Antwort
   steht nie im Klartext im Repo.
6. Ohne Zielbild (Spiele, Zufall, freie Aufgaben): `checkliste` angeben; erledigt wird durch
   Selbst-Abhaken.

Ist `kurs.json` fehlerhaft, nennt das Tool die Stelle («Reihe 2, Aufgabe 5, text: fehlt.») und
läuft ohne Kurs weiter. Darum vor dem Hochladen lokal testen.

### Lokal testen

Beide Repos nebeneinander auschecken (`…/turtle` und `…/turtle-aufgaben`), im Ordner darüber

```
python3 -m http.server 8000
```

und <http://localhost:8000/turtle/?kurs=turtle-aufgaben/beispiel> öffnen.

## Eigene Kurse anderer Lehrpersonen

Ein eigenes Repo mit GitHub Pages genügt, z. B. `kollegin/turtle-kurse` mit dem Ordner `3b/`.
Aufruf: `https://masta-nksa.github.io/turtle/?kurs=kollegin/turtle-kurse/3b`.

## GitHub Pages

Settings → Pages → Source: «Deploy from a branch», Branch `main`, Ordner `/ (root)`.
Die leere Datei `.nojekyll` im Root muss bestehen bleiben.

## Besucherstatistik

[GoatCounter](https://www.goatcounter.com/) zählt die Aufrufe, ohne Cookies und ohne gespeicherte IP-Adressen (Zeile im `<head>` jeder Dossier-Seite, auch in neue Seiten übernehmen).
Auswertung: <https://nksa.goatcounter.com> (Anmeldung nötig), dort nach `/turtle-aufgaben/` filtern. Lokale Vorschauen werden
nicht gezählt. Das eigene Gerät nimmt man aus, indem man eine Seite einmal mit `#toggle-goatcounter` am Ende der Adresse aufruft.

## Herkunft

Aufgaben und Konzepttexte stützen sich auf das bisherige Unterrichtsmaterial der Lehrperson
(oinf.hexcode.ch, OneNote).
