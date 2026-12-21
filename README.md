# Tatspur

Sieben eigenständige Kriminalfälle für eine Person oder eine Gruppe an einem Gerät. Alle Illustrationen, Figuren und Texte wurden für dieses Spiel erstellt. Die Fotos der Spielvorlage sind nicht enthalten.

| Fall | Empfohlen ab | Schwierigkeit | Richtzeit |
| --- | --- | --- | --- |
| Die verschwundene Torte | 8 | Leicht | 10 Min. |
| Das falsche Signal | 10 | Mittel | 15 Min. |
| Tod im Alpenexpress | 16 | Schwer | 25 Min. |
| Die Villa im Nebel | 12 | Mittel | 20 Min. |
| Die letzte Vorstellung | 12 | Schwer | 25 Min. |
| Der blaue Diamant | 10 | Mittel | 15 Min. |
| Die gestohlene Nacht | 14 | Experte | 35 Min. |

Die Empfehlungen beziehen sich auf Inhalt und Knobelaufwand. Der Alpenexpress behandelt einen Mord ohne grafische Gewaltdarstellung. Der Altersfilter zeigt alle Fälle, deren Mindestalter das ausgewählte Alter nicht übersteigt.

## Cloudflare Pages

Das fertige Spiel liegt vollständig in `public/`. Die Bereitstellung benötigt keinen Build, keine API-Schlüssel und keine Datenbank.

1. In Workers & Pages die Erstellung einer Pages-Anwendung wählen und das bestehende GitHub-Repository `andischwaiger87-oss/crime` importieren.
2. Den Produktionsbranch auf `main` stellen. Das Stammverzeichnis auf der Standardeinstellung belassen.
3. Als Framework-Voreinstellung „None“, als Build-Befehl `exit 0` und als Ausgabeverzeichnis `public` verwenden.
4. Speichern und bereitstellen. Auf der neuen Adresse einen Fall starten und die Seite neu laden. Die Fallansicht sollte wieder geöffnet werden.

[Anleitung für statische HTML-Seiten bei Cloudflare](https://developers.cloudflare.com/pages/framework-guides/deploy-anything/)

## Spielablauf

Öffne eine Fallakte und vergleiche die Personen und ihre Aussagen. Acht nummerierte Spuren pro Tatort lassen sich über das Bild und über Karten öffnen. Die ersten sechs aufgedeckten Spuren sind frei. Die siebte und achte kosten je einen Punkt. Tipps und erneutes Lesen sind frei.

Für null, eine, zwei oder drei richtige Antworten gibt es 0, 4, 7 oder 10 Punkte vor Abzug. Mindestens null Punkte bleiben erhalten. Nach der Abgabe erscheinen der vollständige Hergang und die Begründungen. Ein Neustart löscht nur den laufenden Fall samt Notizen und erhält die Bestwertung.

Alle Spielstände liegen im lokalen Browserspeicher je Website. Es gibt keine Konten und keine Synchronisierung. Die Lösungen stehen wie die übrigen Spieldaten im öffentlich lesbaren Quellcode.

## Entwicklung

Mit `python3 -m http.server 8020 --directory public` lokal starten und [localhost:8020](http://localhost:8020) öffnen. Die JavaScript-Module brauchen einen Webserver.

- `public/cases.js` enthält Falltexte, Spuren mit prozentualen Bildkoordinaten, Fragen, richtige Antworten und Erklärungen.
- `public/dossiers.js` enthält die Personen, Porträtpositionen und den Hergang.
- `public/state.js` verwaltet Spielstände und Punkte.
- `public/app.js` steuert Archiv, Ermittlung und Auswertung.
- `public/art/` enthält die WebP-Illustrationen. Die Schriftarten DM Sans und Lora liegen samt OFL-Lizenzen in `public/fonts/`.

Mit Node.js 22 oder neuer prüft `npm test` die Fallstruktur, zentrale Schlussfolgerungen und die Punkteberechnung. Für den Browsertest bei laufendem lokalem Server zuerst `npm install --no-save playwright@1.56.1` und `npx playwright install chromium` ausführen, danach `npm run test:browser`. GitHub Actions prüft bei Änderungen auf main und bei Pull Requests automatisch fünf Ansichtsbreiten und erzeugt Screenshots.
