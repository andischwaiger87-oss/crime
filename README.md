# Casewright

Fünfzehn eigenständige Kriminalfälle für eine Person oder eine Gruppe an einem Gerät. Alle Illustrationen, Figuren und Texte wurden für dieses Spiel erstellt. Die Fotos der Spielvorlage sind nicht enthalten.

| Fall | Empfohlen ab | Schwierigkeit | Richtzeit |
| --- | --- | --- | --- |
| Die verschwundene Torte | 8 | Leicht | 10 Min. |
| Das falsche Signal | 10 | Mittel | 15 Min. |
| Tod im Alpenexpress | 16 | Schwer | 25 Min. |
| Die Villa im Nebel | 12 | Mittel | 20 Min. |
| Die letzte Vorstellung | 12 | Mittel | 25 Min. |
| Der blaue Diamant | 10 | Mittel | 15 Min. |
| Die gestohlene Nacht | 14 | Experte | 35 Min. |
| Die Königin aus Glas | 8 | Leicht | 10 Min. |
| Post für die Aurora | 12 | Mittel | 20 Min. |
| Schnee über Zimmer 13 | 14 | Schwer | 25 Min. |
| Mord auf Sendung | 16 | Experte | 35 Min. |
| Die stumme Zugabe | 12 | Schwer | 30 Min. |
| Der dreizehnte Schlag | 16 | Experte | 40 Min. |
| Ein Stern zu viel | 12 | Schwer | 30 Min. |
| Area 51 · Das vierte Negativ | 16 | Experte | 60 Min. |

Die Empfehlungen beziehen sich auf Inhalt und Knobelaufwand. Fälle mit Mord kommen ohne grafische Gewaltdarstellung aus. Der Altersfilter zeigt alle Fälle, deren Mindestalter das ausgewählte Alter nicht übersteigt.

## Hintergrundmusik

Jeder Fall verwendet seine eigene MP3 unter `public/music/<Fall-ID>.mp3`. Der Klick auf einen Fall startet die Musik mit 28 % Lautstärke. Bei einem direkten Link lässt sie sich über „Musik starten“ aktivieren. Der Regler neben dem Titel und die Notentaste im Bildvollbild steuern nur die Musik. Lautstärke und Stummschaltung bleiben im Browser gespeichert.

Beim Vorlesen sinkt die Musik auf 18 % des eingestellten Pegels. Beim Verlassen des Falls klingt sie aus. Andere Tabs, das Archiv und pausierte Fälle laden keine neuen Titel im Voraus. Die 15 Stücke sind in Stereo mit 160 kbit/s gespeichert. Der Sprachgenerator und der Sprachkatalog bleiben davon unabhängig.

## Vorlesen und Vollbild

Ein Tipp auf das Bild oder auf „Bildvollbild“ vergrößert den Tatort. Die Nummern lassen sich mit der Augentaste oder N ausblenden. Zoome mit zwei Fingern, dem Mausrad oder den Tasten + und − und verschiebe den Ausschnitt durch Ziehen. Ein Tipp auf die Prozentzahl passt das Bild wieder ein. In der Großansicht kannst du direkt Hinweise öffnen. Auf Geräten ohne native Vollbildfunktion nutzt das Bild den verfügbaren Browserbereich.

„Vollbild“ in einem Fall blendet das Hauptmenü aus und nutzt den Vollbildmodus, wenn der Browser ihn erlaubt. „Beenden“ führt zurück. Der Tonknopf im Kopfbereich regelt die Spieleffekte. „Anhören“ liest Spielregeln, Archiv, Akten, Personen, Spuren, Tipps, Fragen und Auflösungen. Wenn noch keine Aufnahme vorliegt, verwendet der Browser nach Möglichkeit seine eigene deutschsprachige Stimme. Die Anzeige nennt die Quelle.

## Stand der Aufnahmen

134 Aufnahmen passen weiterhin zu den aktuellen Texten. 30 der ursprünglich 164 Aufnahmen wurden durch Textänderungen ungültig. Sie bleiben auf der Festplatte und sind aus dem Wiedergabekatalog ausgetragen. Bei fehlenden Aufnahmen wird die Gerätestimme verwendet, sofern der Browser sie anbietet. Die Wiedergabe benötigt keinen ElevenLabs-Schlüssel. Im Tonstudio lässt sich mit Option 3 gezielt ein Fall nachproduzieren. Verwende dafür die aktuelle Projektversion mit dem zugehörigen Audiokatalog.

Zum Fortsetzen im gleichen Projektordner Option 2 wählen. Bei einem Rechnerwechsel den gesamten Ordner `public/audio` mitsamt `catalog.json` mitnehmen. Der Generator plant nur fehlende, beschädigte oder geänderte Aufnahmen ein.

## Einmalige MP3-Erzeugung auf dem eigenen Rechner

Unter Windows genügt im entpackten Projekt ein Doppelklick auf `Casewright-Audio.cmd` mit installiertem [Node.js ab Version 22](https://nodejs.org/). Option 1 erstellt eine Hörprobe mit den drei Fragen aus dem Salzburger Theater. Option 2 erzeugt die übrigen MP3s. Option 3 erstellt einen einzelnen Fall. Das Programm zeigt den Umfang an, bevor du den Auftrag mit JA bestätigst. Gib den Schlüssel erst bei der verdeckten Eingabe ein. Für die spätere Veröffentlichung kannst du den Ordner `public/audio` mit GitHub Desktop übernehmen.

Für die folgenden Terminalbefehle brauchst du Git, Node.js ab 22 und einen ElevenLabs-Schlüssel mit Zugriff auf Text to Speech und die Stimme `x4B5EcWcjHf76b1XEVT1`. Ein neues lokales Terminal öffnen. Falls bereits ein aktueller Klon vorhanden ist, die ersten beiden Befehle überspringen und im Projektordner beginnen.

```sh
git clone https://github.com/andischwaiger87-oss/crime.git
cd crime
node scripts/audio.js
node scripts/audio.js --generate salzburg-questions
```

Der erste Lauf ohne Parameter zeigt nur die Anzahl der fehlenden Dateien und die Textmenge an. Der zweite erzeugt eine kostenpflichtige Hörprobe, falls sie noch fehlt. Nach der Bestätigung mit JA den Schlüssel verdeckt einfügen und Enter drücken. Hörprobe in `public/audio/salzburg-questions.mp3` prüfen. Das Skript benötigt keine npm-Pakete. Es speichert den Schlüssel weder auf der Festplatte noch im Git-Verlauf. Den Schlüssel nie in eine Datei, einen Befehl oder einen Chat schreiben.

Für alle übrigen Aufnahmen anschließend im selben Verzeichnis ausführen.

```sh
node scripts/audio.js --generate
node scripts/audio.js --check
```

Ein vollständiger Satz umfasst 311 Aufnahmen mit rund 90.000 Textzeichen. Je nach Tarif und Modell fallen dafür Credits an. Der Generator speichert nach jeder MP3 einen Prüfwert in `public/audio/catalog.json`. Bei Abbruch denselben Befehl wiederholen. Intakte Aufnahmen mit identischem Text, Modell, Format und Stimme werden übersprungen. Einzelne Fälle lassen sich etwa mit `node scripts/audio.js --generate radio` erzeugen. Das Skript verrät bei der Ausgabe keine Lösungen.

Auch Teillieferungen sind möglich. Immer die fertigen Dateien und den dazugehörigen Katalog gemeinsam veröffentlichen. Die Aufnahmen werden im öffentlichen Repository und auf der Website abspielbar. Die Nutzungsrechte für die Stimme und den Tarif vor der Veröffentlichung prüfen.

```sh
git add public/audio
git commit -m "Add German narration for Casewright"
git push origin main
```

Nach dem Deployment die Seite neu laden und „Anhören“ ausprobieren. Bei einer gespeicherten Aufnahme steht am Player „ElevenLabs“. Für die Wiedergabe wird kein API-Schlüssel benötigt. Der Schlüssel kann danach widerrufen werden. Bei künftigen Textänderungen vor dem Veröffentlichen erneut auf fehlende Aufnahmen prüfen.

## Cloudflare Pages

Das fertige Spiel liegt vollständig in `public/`. Die Bereitstellung benötigt keinen Build, keine API-Schlüssel und keine Datenbank.

1. In Workers & Pages die Erstellung einer Pages-Anwendung wählen und das bestehende GitHub-Repository `andischwaiger87-oss/crime` importieren.
2. Den Produktionsbranch auf `main` stellen. Das Stammverzeichnis auf der Standardeinstellung belassen.
3. Als Framework-Voreinstellung „None“, als Build-Befehl `exit 0` und als Ausgabeverzeichnis `public` verwenden.
4. Speichern und bereitstellen. Auf der neuen Adresse einen Fall starten und die Seite neu laden. Die Fallansicht sollte wieder geöffnet werden.

[Anleitung für statische HTML-Seiten bei Cloudflare](https://developers.cloudflare.com/pages/framework-guides/deploy-anything/)

Alternativ nutzt ein bestehendes Workers-Projekt namens `crime` den Befehl `npx wrangler deploy`. Die Konfiguration in `wrangler.jsonc` veröffentlicht ausschließlich `public/` als statische Website. Keine Zugangsdaten bei Cloudflare hinterlegen.

## Spielablauf

Öffne eine Fallakte und vergleiche die Personen und ihre Aussagen. Acht nummerierte Spuren pro Tatort lassen sich über das Bild und über Karten öffnen. Die ersten sechs aufgedeckten Spuren sind frei. Die siebte und achte kosten je einen Punkt. Tipps und erneutes Lesen sind frei.

Für null, eine, zwei oder drei richtige Antworten gibt es 0, 4, 7 oder 10 Punkte vor Abzug. Mindestens null Punkte bleiben erhalten. Nach der Abgabe erscheinen der vollständige Hergang und die Begründungen. Ein Neustart löscht nur den laufenden Fall samt Notizen und erhält die Bestwertung.

Alle Spielstände liegen im lokalen Browserspeicher je Website. Es gibt keine Konten und keine Synchronisierung. Die Lösungen stehen wie die übrigen Spieldaten im öffentlich lesbaren Quellcode.

## Unabhängige Prüfung ohne Spoiler

`node scripts/review.js` schreibt zwei Textdateien aus demselben Spielstand. Nur `Casewright-A-Blindpruefung.txt` in einen neuen Chat hochladen. Für die Bildprüfung die Illustrationen mitgeben. Erst nach der ersten Antwort `Casewright-B-Referenz.txt` ungeöffnet im selben Chat nachreichen. Beide Teile verlangen eine spoilerfreie Tabelle. Die Textdateien werden außerhalb von `public` erzeugt.

## Entwicklung

Mit `python3 -m http.server 8020 --directory public` lokal starten und [localhost:8020](http://localhost:8020) öffnen. Die JavaScript-Module brauchen einen Webserver.

- `public/cases.js` enthält Falltexte, Spuren mit prozentualen Bildkoordinaten, Fragen, richtige Antworten und Erklärungen.
- `public/collection.js` ergänzt die Fälle 8 bis 11 mit ihren Figuren und Auflösungen.
- `public/premieres.js` enthält die Fälle 12 bis 15 mit ihren Figuren und Auflösungen.
- `public/viewer.js` stellt das Bildvollbild mit Touch-Gesten bereit.
- `public/dossiers.js` enthält die Personen, Porträtpositionen und den Hergang.
- `public/state.js` verwaltet Spielstände und Punkte.
- `public/app.js` steuert Archiv, Ermittlung und Auswertung.
- `public/art/` enthält die WebP-Illustrationen. Die Schriftarten DM Sans und Lora liegen samt OFL-Lizenzen in `public/fonts/`.

Mit Node.js 22 oder neuer prüft `npm test` die Fallstruktur, zentrale Schlussfolgerungen und die Punkteberechnung. Für den Browsertest bei laufendem lokalem Server zuerst `npm install --no-save playwright@1.56.1` und `npx playwright install chromium` ausführen, danach `npm run test:browser`. GitHub Actions prüft bei Änderungen auf main und bei Pull Requests automatisch fünf Ansichtsbreiten und erzeugt Screenshots.
