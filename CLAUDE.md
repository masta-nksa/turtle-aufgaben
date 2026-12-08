# Hinweise für die Arbeit an diesem Repo

Kurse für das Tool Turtle (`masta-nksa/turtle`). Fachliche Doku: `README.md` hier; das
Aufgabenformat steht im README des Tools («Kursmodus», «Aufgabenformat»).

## Konventionen

- Ein Ordner pro Kurs mit `kurs.json` (und evtl. `bilder/`). GitHub Pages aus `main`, Root;
  `.nojekyll` muss bleiben. Pages-Einstellungen richtet die Lehrperson selbst ein.
- Texte auf Deutsch (Schweiz, «ss» statt «ß»), Anrede «Sie», Anführungszeichen «…».
- Alle Programme mit `from turtle import *` (Befehle ohne Objekt); erst in den Spielbausteinen
  `kopf = Turtle()` usw.
- **Keine Lösungen zu Aufgaben im Tool und keine Testskripte im Repo** (Lösungen gibt es nur zu
  Übungen der Dossiers, siehe unten). Zielbilder entstehen mit dem Zielbild-Werkzeug des Tools
  (`?werkzeug=ziel`) aus einer Lösung, die nicht eingecheckt wird.
- Aufgaben-`id`s nie ändern oder wiederverwenden (Fortschritt und Programme im Browser hängen
  daran). Neue Aufgaben bekommen neue ids.
- Text so genau, dass das Zielbild eindeutig ist (Start, Längen, Drehrichtung, Farbnamen, wenn
  geprüft). Der Startcode darf die Aufgabe nicht schon lösen.
- Gliederung des Beispielkurses (eine Einheit = eine Doppelstunde): `abschnitt` «Einstieg»
  (Ausprobieren, Vorhersagen mit `vorher`) → «Üben» (Nachbauen, Ordnen, Fehler finden; Zielbild,
  teils `nachher`) → «Werkstatt» (offen, `ideen`, Checkliste) → «Zusatz» (★ Knobeln,
  ★ Selbstkontrolle mit `kontrolle`); danach Projekt Snake. Jede Aufgabe hat eine `art`.
- Schlüssel für `vorher`/`nachher` mit dem Fragen-Werkzeug (`?werkzeug=frage`); keine Antworten
  im Klartext. Hinweise führen hin, verraten aber keinen fertigen Code.
- Konzepte liegen im Tool (Doku, `assets/befehle.js`); Aufgaben verlinken sie per id
  (`"konzepte": ["schleifen"]`). Eigene Konzepte im Kurs nur als Ergänzung mit neuer id, nie als
  Kopie. Verweise im Text nennen die Titel aus dem Tool (z. B. Konzept «Tasten, Klicks, Timer»).
- Felder, die das Tool noch nicht kennt, erst im Tool einbauen (`kurs.js` prüft streng).
- Dossiers (`<kurs>/dossier/`): je Einheit eine Word-Datei (die Vorlage, in Word ändern) mit
  Lernziele (Ich-Form, AFB), Theorie, Übungen für Papier; andere Aufgaben als im Tool, aber gleicher
  Rhythmus und Etiketten «Im Tool: …» mit den Titeln aus `kurs.json`. Ändert sich eine Einheit im
  Kurs, das Dossier nachführen.
- Kompakt-Dossiers (`<kurs>/dossier/kompakt-<a>-<b>-….docx`): je zwei Einheiten in einer Lektion
  (40 Min.); höchstens vier Lernziele (¼ Seite), «Das Wichtigste» auf einer Seite, Übungen mit
  Minuten (Pflicht ≈ 35 Min.) als Auswahl aus den Einheiten-Dossiers, ★ Zusatz. Ändert sich eine
  übernommene Übung, beide Dossiers und beide Lösungsseiten nachführen.
- Lösungen nur zu Dossier-Übungen, in `<kurs>/dossier/loesungen/<n>.html` bzw. `kompakt-<a>-<b>.html` (Ziel der QR-Codes,
  Namen nie ändern; gemeinsam `dossier/dossier.css` und `dossier.js`), nie zu Aufgaben im Tool.
  Gleicht eine Dossier-Übung einer Aufgabe im Tool, sie so abändern, dass die Lösung nichts verrät.

## Testen

Beide Repos nebeneinander, Server im Ordner darüber, `…/turtle/?kurs=turtle-aufgaben/<kurs>`.
Testskripte nur im Scratchpad. Prüfen: Kurs lädt ohne Warnung in der Konsole, jede Lösung
besteht ihr Zielbild, kein Startcode besteht es schon, jede richtige Antwort passt (Bildantwort
zum Startcode), Fehler- und Ordnen-Startcodes melden einen Fehler.
Dossiers: Word nach PDF umwandeln und Seiten ansehen (keine halbleeren Seiten, nichts
abgeschnitten); Theorie-Codeblöcke laufen. Lösungsseiten: Desktop und Handybreite (kein
horizontales Scrollen, keine Konsolenfehler, keine «Figur … fehlt»), jedes Programm über
«Im Tool öffnen» im Tool starten.
