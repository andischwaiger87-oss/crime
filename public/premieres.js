export const premieres = [
{
 id:'salzburg',title:'Die stumme Zugabe',level:2,age:12,time:30,
 place:'Salzburg · Theater an der Salzach',alt:'Eine Werkstatt mit einem blauen Prinzen, Samtband, Spiegel und Geige. Durch das Fenster sieht man Salzburg.',
 teaser:'Der letzte Ton verklingt. Eine Marionette öffnet ihre Hand und lässt ein leeres Blatt ins Publikum fallen.',
 story:'Jeden Herbst spielt das kleine Theater an der Salzach eine einzige Vorstellung nur für seine ehemaligen Mitglieder. Heuer soll der blaue Prinz beim letzten Vorhang einen Brief seiner Schöpferin ins Publikum fallen lassen. Darin steht, wem sie die wertvollen Figuren vermachen wollte. Doch das Blatt, das zu Boden segelt, ist leer.\n\nBei der Generalprobe hatte die Direktorin das Original selbst in die Hand der Figur gelegt. In der Pause blieb der Prinz in der Werkstatt. Für die Zugabe probten dort vier Personen an vier festen Plätzen nebeneinander. Sie wechselten zweimal auf ein musikalisches Zeichen hin den Platz.\n\nDer Geiger Felix, die Schneiderin Rita, der Puppenspieler Kofi und die Verwalterin Judith hatten alle ein Interesse an dem Brief. Eine dieser Personen tauschte ihn allein aus. Zwischen den Plätzen standen seitliche Sichtblenden. Das Bild zeigt die Werkstatt nach der Vorstellung. Die Blenden sind schon weggeräumt und der Prinz hängt wieder an seinem Haken neben dem Regal.\n\nEine Kamera hat die ganze Probe gefilmt. Auf dem Film sind weder Gesichter noch Namen zu erkennen. Besonders merkwürdig ist, dass der Prinz dort auf der anderen Seite der Werkstatt hängt.',
 clues:[
 [9,40,'Blauer Prinz','Vom Zuschauerraum aus zählt die Direktorin die Plätze von links nach rechts als 1 bis 4. Während der gesamten Probe hing der Prinz am zweiten Platz von rechts. Nur wer dort stand, konnte etwas in seiner Hand austauschen.'],
 [22,74,'Rotes Samtband','Ritas Stoffschere passt genau zu den Schnittspuren am Band. Auf dem Film ist zu erkennen, wie sie es um die leere Hülle legt. Die Direktorin bestätigt den Auftrag. Das Band umschloss nie das Blatt in der Hand der Figur.'],
 [37,30,'Goldspiegel','Die Kamera filmte nur die Spiegelung der Reihe im breiten Probenspiegel. Ein Standbild liegt hinter dem goldenen Spiegel. Zu Beginn des Films stehen von links nach rechts eine Person mit hochgestecktem Haar, eine mit Fliege, eine mit Maßband und eine mit Barett. Links und rechts sind im Vergleich zum Zuschauerraum vertauscht.'],
 [24,30,'Farbdosen','Hinter den Dosen liegen zwei quittierte Kaufverträge für denselben Prinzen. Beide Anzahlungen gingen auf das Privatkonto der Person mit der Fliege. Bei beiden bestätigte Judith persönlich die Zulässigkeit des Verkaufs. Beide Verträge wären durch die Verlesung aufgeflogen.'],
 [89,78,'Geige','Auf dem Tonband hört man zwei Wechsel. Beim ersten Signal tauschen jeweils die Nachbarn 1 und 2 sowie 3 und 4. Beim zweiten wechseln nur die beiden inneren Personen miteinander. Es gilt immer die Zählung aus dem Zuschauerraum.'],
 [60,86,'Briefumschlag','Das Siegel ist echt. Im Futter steckt der Durchschlag der Schenkung. Die Figuren sollten an eine öffentliche Schule gehen. Der Brief nennt außerdem einen heimlichen Verkauf der Hauptfigur an zwei Sammler und kündigt eine Prüfung der Kasse an.'],
 [94,19,'Scheinwerfer','Im Lichtprotokoll beginnen beide Uhren bei null. Die Platzwechsel sind nach 36 und 54 Sekunden vollzogen. Das Licht geht erst nach der Probe aus. Der schwarze Fleck im Bild vor dem ersten Signal ist der Schatten eines Spielkreuzes.'],
 [49,67,'Spielkreuze','Die Werkstattkamera läuft mit 24 Bildern pro Sekunde. Die ersten Hände berühren das Papier bei Bild 1.080. Bei Bild null begann die Probe. Auf dem Film ist der Tausch vollständig zu sehen, noch bevor der Vorhang aufgeht.']
 ],
 hint:'Schreibe die erste Reihe aus Sicht des Publikums auf. Rechne Bilder in Sekunden um und bewege die Personen, nicht die Figuren. Vergleiche die Merkmale mit den Porträts.',
 questions:[
 ['Wann wurde der Brief getauscht?',['Vor dem ersten Wechsel','Zwischen den beiden Wechseln','Nach dem zweiten Wechsel'],1,'1.080 Bilder bei 24 Bildern pro Sekunde ergeben 45 Sekunden. Die Wechsel liegen bei 36 und 54 Sekunden.'],
 ['Wer tauschte das Blatt?',['Judith','Felix','Rita','Kofi'],0,'Im Saal sieht man anfangs Kofi, Rita, Felix und Judith. Nach dem ersten Wechsel stehen dort Rita, Kofi, Judith und Felix. Der Prinz hängt an Platz 3.'],
 ['Was sollte durch den Austausch verborgen bleiben?',['Ein heimlicher Doppelverkauf','Eine beschädigte Geige','Die Herkunft des Samtbandes','Ein Plagiat am Kostüm'],0,'Die Schenkung benennt zwei Verkäufe derselben Figur. Das Vertragsversteck belegt die Zahlungen. Die Verlesung hätte das Geschäft entlarvt.']
 ],
 people:[
 [41,'Felix','Geiger','Er trägt als Einziger eine schwarze Fliege. Der Prinz ist das einzige Werk seiner verstorbenen Mutter, das ihm noch geblieben wäre.','Ich habe eine Anzahlung angenommen. Das ist noch lange kein Diebstahl.'],
 [42,'Rita','Schneiderin','Über ihrem Kleid hängt das einzige Maßband. Sie behauptet, die Figuren mitentwickelt zu haben, und verlangt einen Teil des Erlöses.','An der Hülle war ich. Am Prinzen war ich nicht.'],
 [43,'Kofi','Puppenspieler','Er trägt das einzige Barett. Ohne die Figuren verliert er seine bereits gebuchte Tournee.','Ich wollte den Abend absagen. Aber niemand hat mir zugehört.'],
 [44,'Judith','Verwalterin','Nur sie trägt das Haar zu einem hohen Knoten gesteckt. Sie haftet persönlich für jeden Verkauf, den sie in der Theaterkasse gegenzeichnet.','Die Verträge sind in Ordnung. Ich habe sie selbst geprüft.']
 ],
 ending:'Zwei Käufer für einen Prinzen',
 resolution:[
 'Zwei Sammler hatten für dieselbe Figur bezahlt. Felix hatte das Geld entgegengenommen, Judith hatte beide Verträge gegengezeichnet. Als sie von der angekündigten Verlesung erfuhr, fürchtete sie um ihre berufliche Zukunft. Ein Abend Aufschub würde ihr Zeit geben, einen der Käufer auszuzahlen.',
 'Zunächst hing der Prinz direkt vor Felix. Nach 36 Sekunden wechselte Judith von rechts außen auf seinen Platz. Neun Sekunden später nahm sie den Brief an sich und steckte das leere Blatt in die Holzhand. Beim nächsten Wechsel trat Kofi an ihre Stelle.',
 'Rita schnitt auf Anweisung das Band für die Hülle zu. Die Aufnahme schien zuerst auf der falschen Seite des Raums entstanden zu sein. Erst die umgekehrte Reihenfolge im Spiegel entlastete Kofi und Rita und trennte Felix’ Geldgeschäft vom eigentlichen Austausch. Als die Direktorin den Durchschlag entdeckte, las sie ihn selbst vor.'
 ]
},
{
 id:'fort',title:'Der dreizehnte Schlag',level:3,age:16,time:40,
 place:'Festung Morgenstein · Glockenturm',alt:'Eine Glocke, ein Treppenaufgang, ein rotes Banner und ein Schreibtisch im winterlichen Festungsturm.',
 teaser:'Um Mitternacht zählt der Nachtwächter dreizehn Schläge. Als er die Glockenstube erreicht, ist der Burgherr tot.',
 story:'Nach dem letzten Rundgang schließt der Nachtwächter die Festung Morgenstein. Im Turm brennt noch Licht. Burgherr Jakob hat vier Menschen zu einer Aussprache gebeten. Morgen sollte eine Urkunde entscheiden, ob der Ort unterhalb der Festung seinen einzigen Winterzugang zum Tal behält.\n\nUm Mitternacht schlägt die Glocke zwölfmal. Vom äußeren Wehrgang hört der Wächter wenig später einen weiteren Schlag. Sein Weg zum Hof dauert sechs Minuten. Als er die Glockenstube erreicht, liegt Jakob tot an der Winde. Jemand hat ihn im Streit absichtlich gegen das Rad gestoßen und die Urkunde mitgenommen. Das Bild zeigt den Raum bei der Spurensicherung im ersten Morgenlicht. Ein Unfall ist nach den Spuren ausgeschlossen.\n\nVier Gäste waren noch innerhalb der Mauern. Der Kastellan, die Juristin, der Neffe und die Ortschronistin hatten jeweils einen Grund, Jakob zum Schweigen zu bringen. Genau eine dieser Personen war im Turm und handelte allein.\n\nAn den Kontrollpunkten notierten die Wachen Ankunftszeiten und Namen. Alle Uhren waren synchron. Die entscheidende Frage ist, ob der Weg zum Turm und von dort zurück zwischen zwei Beobachtungen überhaupt zu schaffen war.',
 clues:[
 [50,79,'Wachbuch','Einträge jeweils vor und nach der Tat. Anton am Tor um 23.57 und am Brunnen um 00.09 Uhr. Sora am Brunnen um 23.58 und am Tor um 00.11 Uhr. Max am Tor um 23.56 und an der Küche um 00.09 Uhr. Frieda an der Küche um 23.59 und am Tor um 00.12 Uhr.'],
 [84,87,'Handschuhe','Auf den roten Handschuhen des Neffen ist Blut. Das Labor ordnet es Max selbst zu. Die Sanitäterin behandelte ihn vor dem Abendessen an der Hand. Ein Foto von damals zeigt die Handschuhe bereits auf diesem Tisch.'],
 [52,30,'Banner','Hinter dem Banner hängt der alte Mauerplan. Alle Wege führen über den Hof. Zwischen Hof und Tor braucht man mindestens vier Minuten, zwischen Hof und Brunnen zwei und zwischen Hof und Küche drei. Die Wege sind in beiden Richtungen gleich schnell. Es gibt keine Abkürzungen.'],
 [13,34,'Glocke','Der Mitschnitt beginnt beim ersten Schlag um 00.00 Uhr. Zwischen je zwei aufeinanderfolgenden regulären Schlägen liegen genau zehn Sekunden. Nach dem letzten vergehen zwei Minuten und zehn Sekunden bis zum einzelnen Schlag.'],
 [9,73,'Truhe','Antons Schal liegt neben einem Drohbrief, in dem Jakob zum Verzicht auf die Urkunde aufgefordert wird. Der Umschlag trägt das Siegel des Kastellans. Im Wachbuch ist seine Beschlagnahmung am Vortag eingetragen.'],
 [93,49,'Turmtreppe','Hinter der Holztür rechts endet die einzige Treppe vom Hof. Sie hat keinen Seitenzugang. Hinauf braucht man mindestens drei Minuten, hinunter mindestens eine. Die sichtbaren Stufen neben dem Banner führen nur auf eine geschlossene Wartungsbühne.'],
 [76,45,'Seilwinde','Beim tödlichen Stoß riss Jakobs Ärmel den Zug der Alarmglocke mit. Der einzelne Schlag erfolgte exakt beim Stoß. Die Turmkamera zeigt nur die Füße der Anwesenden. Zwischen dem Eintritt und dem Stoß vergeht eine Minute, bis zum Hinausgehen genau zwei weitere. Alle Gäste tragen gleich aussehende Winterüberschuhe. Ton gibt es auf dem Film keinen.'],
 [67,84,'Schlüssel','Der kleine Schlüssel öffnet Jakobs Kassette. Darin liegt eine beglaubigte Abschrift. Die Urkunde sichert dem Ort den freien Durchgang. Auf der Rückseite nennt Jakob eine doppelte Unterschrift. Zwei angeheftete Vollmachten tragen dasselbe Kanzleisiegel. Die erste nennt den Ort als Mandanten, die zweite dessen Gegner im selben Rechtsstreit. Beide Abrechnungen sind von der zuständigen Anwältin unterzeichnet.']
 ],
 hint:'Zwölf Schläge bilden wie viele Abstände? Trage für jeden Gast die früheste Ankunft oben und die späteste mögliche Abreise von dort ein. Die Minuten im Turm kommen zu beiden Wegen dazu.',
 questions:[
 ['Wann starb Jakob?',['00.03 Uhr','00.04 Uhr','00.04 Uhr und zehn Sekunden','00.05 Uhr'],1,'Elf Abstände zu zehn Sekunden ergeben 110 Sekunden. Dazu kommen 130 Sekunden. Insgesamt sind es genau vier Minuten nach Mitternacht.'],
 ['Wer konnte den gesamten Ablauf schaffen?',['Frieda','Max','Anton','Sora'],3,'Spätestens um 00.03 Uhr musste die Person oben sein, frühestens um 00.06 Uhr konnte sie aufbrechen. Anton und Frieda erreichen den Turm erst um 00.04 und 00.05 Uhr. Max käme nicht vor 00.10 Uhr an der Küche an. Sora erreicht den Turm um 00.03 Uhr und das Tor um 00.11 Uhr.'],
 ['Was sollte mit der Urkunde verschwinden?',['Der Plan eines Geheimgangs','Der Beleg einer Doppelvertretung','Die testamentarische Erbfolge','Der Nachweis unterschlagener Weggebühren'],1,'Jakobs Vermerk dokumentierte, dass dieselbe Juristin in dieser Sache beide Seiten vertreten hatte. Die Abschrift sichert den Beleg.']
 ],
 people:[
 [45,'Anton','Kastellan','Er kassiert für jeden Transport durch das Tor. Ein freier Zugang würde ihn ein zweites Einkommen kosten.','Ich habe den Brief geschrieben. Wegen eines Weges würde ich aber keinen Menschen töten.'],
 [46,'Sora','Juristin','Sie hat die Verträge der Festung ausgehandelt. Ein Verfahren vor der Kammer könnte ihre Kanzlei ruinieren.','Zwischen Brunnen und Tor war ich kurz im Hof. Dann ging ich direkt weiter.'],
 [47,'Max','Neffe','Er möchte die Festung als Hotel verkaufen. Ein öffentlicher Durchgang senkt den gebotenen Preis.','Mit diesen Handschuhen habe ich heute die Laternen aufgehängt.'],
 [48,'Frieda','Ortschronistin','Ihr preisgekröntes Buch erklärt den Weg zur Legende. Ein Gegenbeweis würde ihren Ruf beschädigen.','Ich habe Jakob gebeten, die Veröffentlichung zu verschieben.']
 ],
 ending:'Elf Abstände bis zum letzten Ton',
 resolution:[
 'Sora hatte sich von beiden Seiten bezahlen lassen. Als Jakob die widersprüchlichen Unterschriften fand, lud er alle Beteiligten vor. Seine Notiz auf der Urkunde hätte am Morgen eine Untersuchung ausgelöst. Sora wollte das Schriftstück vor der Aussprache zurückholen.',
 'Um 23.58 Uhr verließ sie den Brunnen. Um Mitternacht war sie im Hof, drei Minuten später oben. Jakob weigerte sich, ihr die Urkunde zu geben. Nach einer Minute stieß sie ihn gegen die Winde. Der Alarmzug übertrug den Zeitpunkt der Tat bis ins Tal. Um 00.06 Uhr hatte sie das Papier und lief los. Eine Minute hinunter und vier weitere zum Tor brachten sie gerade noch rechtzeitig zur Kontrolle. Als der Nachtwächter um 00.10 Uhr den Hof erreichte, war die Treppe schon seit drei Minuten leer.',
 'Anton und Frieda hätten den Beginn des Streits verpasst. Max wäre zwar rechtzeitig oben gewesen, hätte aber seine nächste Kontrolle verfehlt. Sein Blut und Antons Drohung stammten aus der Zeit vor dem Treffen. Was Sora nicht wusste, war, dass Jakob bereits eine beglaubigte Abschrift hatte anfertigen lassen.'
 ]
},
{
 id:'market',title:'Ein Stern zu viel',level:2,age:12,time:30,
 place:'Salzburger Christkindlmarkt · Domplatz',alt:'Eine weihnachtliche Markthütte mit goldenem Stern, Schatulle, bunten Kugeln und einer Waage vor dem Salzburger Dom.',
 teaser:'Alle Lose sind verkauft. Dann beanspruchen zwei Kinder mit derselben Losnummer den goldenen Stern.',
 story:'Am letzten Abend vor Weihnachten drängen sich die Kinder vor der kleinen Hütte am Domplatz. Wer ein Los kauft, unterstützt die Musikschule. Als Hauptpreis hängt ein goldener Stern über dem Tresen. Die Kapelle spielt gerade „Stille Nacht“, als zwei Kinder mit derselben Gewinnnummer nach vorne treten.\n\nDie Druckerei hat jede Nummer genau einmal gedruckt. Vier Helfer haben nacheinander je einen eigenen Block verkauft. Eine dieser Personen hat den gesamten eigenen Block kopiert und das zusätzliche Geld behalten. Die Kopien sind so gut, dass sich die beiden verkauften Sätze mit bloßem Auge nicht unterscheiden lassen.\n\nJedes Los kostet zwei Euro. Die Originale wurden lückenlos in aufsteigender Reihenfolge verkauft, ein Block pro Schicht. Die vier Helfer haben weder Blöcke noch Schichten getauscht. Alle Lose, auch die Kopien, wurden verkauft.\n\nIm Gewühl sind die Papierschilder mit den Namen von den Blöcken gefallen. Die Leiterin hat noch ihr Kassenbuch und zwei Zwischenabrechnungen. Wer hat die Weihnachtsaktion ausgenutzt?',
 clues:[
 [12,74,'Schatulle','Die beiden Kinder haben die Nummer 147. Die Originalserie reichte von 101 bis einschließlich 180. Die ersten beiden Blöcke enthielten zusammen 35 Originale.'],
 [47,79,'Wollschal','Beim Aufräumen hat die Leiterin Fundstücke in den bunten Schal am Tresen gewickelt. Darunter sind Kopierpapier und Ninos Kassenbon. Der Papierladen bestätigt, dass er dort am Nachmittag 30 Kopien bestellt hat. Seine Lehrerin hält die dreißig Notenblätter für den Chor bereit. Das Wasserzeichen passt zum Papier im Schal.'],
 [64,67,'Waage','Das Wiegeprotokoll der Druckerei nennt die vier Blockgrößen in aufsteigender Reihenfolge. Es waren 12, 21, 23 und 24 Lose. Diese Liste gibt die Größen wieder, nicht die Verkaufsreihenfolge.'],
 [79,21,'Glaskugeln','An den Bändern der Kugeln hängen die Schichtzettel. Zwei Zettel sind noch lesbar. Nach dem Bäcker kam direkt die Studentin. Der Schüler arbeitete früher als die Glaskünstlerin.'],
 [72,82,'Lebkuchenherz','Die Chorleiterin sah, wie zwei Helfer vor Verkaufsbeginn mit der Druckerei sprachen. Sie erinnert sich an eine rote Mütze und eine bemehlte Schürze. Dabei wurde heftig über Geld gestritten.'],
 [91,49,'Punschkessel','Der Punschstand quittiert eine Übergabe. Die Glaskünstlerin war nicht die Letzte. Der Schüler hatte seinen Dienst beendet, bevor der Bäcker überhaupt antrat.'],
 [15,20,'Stern','Auf der Rückseite klebt eine Rechnung über die Reparatur des Sterns. Jemand hat mit genau 40 Euro in Zweieuromünzen bezahlt. Die Uhrzeit auf dem Beleg liegt eine Stunde vor Verkaufsbeginn.'],
 [28,79,'Kassenbuch','Der zweite und der dritte Block enthielten zusammen 44 Originale. Der erste Block bestand aus genau halb so vielen Losen wie der vierte. Gezählt sind hier nur die Originale.']
 ],
 hint:'Nenne die Größe des ersten Blocks x. Der vierte hat dann doppelt so viele Lose. Wie viele Originale bleiben für diese beiden zusammen? Beachte beim Nummerieren, dass auch das erste Los mitzählt.',
 questions:[
 ['In welchem Block liegt die doppelte Gewinnnummer?',['Im ersten','Im zweiten','Im dritten','Im vierten'],2,'Von 80 Losen entfallen 44 auf die Mitte. Für außen bleiben 36, also 12 und 24. Vorne sind es zusammen 35. Auf 12 und 23 folgen 21 und 24. Block drei reicht von 136 bis 156.'],
 ['Wer hat die Kopien verkauft?',['Nino','Tessa','Leni','Georg'],3,'Nino war vor Georg und vor Leni dran. Leni war nicht die Letzte. Georg und Tessa bilden ein festes Paar. Die einzige passende Reihenfolge ist Nino, Leni, Georg, Tessa.'],
 ['Wie viel Geld fehlte der Musikschule durch den zweiten Verkauf?',['24 Euro','40 Euro','42 Euro','48 Euro'],2,'Der dritte Block hatte 21 Lose. Für den zweiten Satz kassierte die Person noch einmal 21 mal zwei Euro.']
 ],
 people:[
 [49,'Leni','Glaskünstlerin','Sie hat den Stern gefertigt und die Reparatur aus eigener Tasche bezahlt. Die Leitung lehnt eine Erstattung ab.','Ich habe die Rechnung an den Stern geklebt. Dann kann niemand sagen, er habe sie nicht gesehen.'],
 [50,'Georg','Bäcker','Für die letzte Rate seines neuen Ofens fehlen ihm ein paar Zehner. Der Händler hat ihm nur noch bis morgen Zeit gegeben.','Es hat eben viele Leute gegeben, die passend bezahlt haben.'],
 [51,'Tessa','Studentin','Sie organisiert den Marktauftritt der Musikschule. Im Vorjahr musste sie eine Kassendifferenz selbst ersetzen.','Ich weiß noch, dass die beiden vor mir ganz unterschiedliche Mengen Lose hatten.'],
 [52,'Nino','Schüler','Er möchte seiner Schwester den Stern schenken. Am Nachmittag wurde er mit einem Stapel Kopien gesehen.','Mein eigener Schal ist weinrot und cremefarben. Den bunten hat jemand am Tresen liegen lassen.']
 ],
 ending:'Zwei Lose mit derselben Zahl',
 resolution:[
 'Am nächsten Morgen war die letzte Ofenrate fällig. Georg fehlten vierzig Euro. Ohne die Zahlung würde der Händler den Ofen noch vor den Feiertagen abholen. Die schlichten Papierlose konnte er am Vorabend kostenlos auf dem Kopierer im Laden seiner Schwester vervielfältigen. Er hoffte, der Hauptgewinn würde auf einen der drei anderen Blöcke fallen. Am nächsten Abend gab er den ersten Satz vorne an der Hütte aus und verkaufte den zweiten an die neu hinzugekommenen Gäste.',
 'Nino begann mit zwölf Losen. Leni verkaufte die folgenden 23. Damit reichte der dritte Block von 136 bis 156. Georg verkaufte diese einundzwanzig Nummern doppelt. In der Kasse landete nur der Erlös für einen Satz, die übrigen 42 Euro behielt er. Tessa übernahm die letzten 24 Originale.',
 'Die Täuschung flog auf, als beide Kinder ihre Lose hochhielten. Ninos verdächtiges Papier gehörte dem Chor. Lenis Rechnung war längst bezahlt, als die Hütte öffnete. Beim Streit mit Leni vor der Druckerei war es um die Kosten des Sterns gegangen. Georg musste das Geld zurückgeben. Die Glaskünstlerin setzte sich nach Feierabend noch einmal an ihren Brenner. Diesmal machte sie einen zweiten Stern.'
 ]
},
{
 id:'area',title:'Area 51 · Das vierte Negativ',level:3,age:16,time:60,
 place:'Nevada · Beobachtungsraum 7',alt:'Eine leuchtende Scheibe über der Wüste. Im Kontrollraum liegen Luftbilder zwischen Radar, Tonband, Telefon und Filmdose.',
 teaser:'Vier Aufnahmen, vier Rufzeichen, ein verschwundenes Negativ. Was flog wirklich über der Wüste?',
 story:'Nevada, 1964. Über dem ausgetrockneten See steht eine silberne Scheibe. Am nächsten Morgen verlangt der Untersuchungsausschuss das Originalbild. Doch jemand hat das Negativ der Scheibe durch eine Montage ersetzt. Die anderen drei Originale sind unversehrt.\n\nKnox, Reed, Ford und Vega meldeten sich um 21, 22, 23 und 0 Uhr, jede Person genau einmal. Zu jeder Meldung gehören ein eigenes Rufzeichen, ein Aufnahmeort und ein Motiv. Echo, Luna, Nova und Orion kamen je einmal vor. Ebenso Hangar, Turm, Westposten und Südposten sowie Antenne, Ballon, Mond und Scheibe.\n\nNur die Person hinter der jeweiligen Kamera konnte vor der Versiegelung ihr eigenes Bild austauschen. Genau das geschah beim Bild der Scheibe. Alle vier wörtlichen Aussagen in den Personenakten beziehen sich auf die tatsächlichen Meldungen. Die technischen Protokolle sind intakt.\n\nLies die vier Meldungen in zeitlicher Folge bis Mitternacht. Zwischen der letzten und der ersten gibt es keinen Übergang. Die Illustration zeigt den Kontrollraum am Abend der Nachstellung. Draußen schwebt ein Modell. Die vier Meldungen stammen alle aus der ursprünglichen Testnacht.',
 clues:[
 [21,73,'Filmdose','Das Einmessprotokoll schließt zwei Zuordnungen aus. Das echte Bild der Scheibe entstand nicht am Westposten. Reed arbeitete nicht im Turm.'],
 [68,66,'Rotes Telefon','Ein Mithörer schwört, Vega habe um 23 Uhr „Bringt die Ersatzplatte!“ gerufen. Das Gespräch ist echt und kam über die Nebenleitung. Im Telefonbuch steht unter der gewählten Nummer nur „Werkstatt B“. Der Fotodienst hat sein Labor direkt daneben.'],
 [42,76,'Luftbilder','Die Kamera am Hangar lieferte genau eine Meldung vor dem Ballon ihr Bild. Der Mond stammt nicht vom Südposten. Beides steht auf dem Kontaktbogen vor dem Austausch.'],
 [16,24,'Radar','Der Papierstreifen koppelt Personen und Funk. Zwischen Knox und Nova liegt genau eine weitere Meldung, die Richtung ist unbekannt. Reed meldete sich früher als Echo.'],
 [91,23,'Tonband','Ein Techniker las zwei Quittungen vor. Ford meldete sich unmittelbar nach dem Bild der Antenne. Orion kam vor dem Mond, aber nicht zwingend unmittelbar davor.'],
 [59,12,'Scheibe','Auf der Nahaufnahme der Unterseite des Modells entdeckst du ein kleines R im Lack. Reed führt dieses Zeichen an ihrer Ausrüstung. Derselbe Buchstabe taucht auf drei kleineren Vergleichsmodellen des Requisiteurs auf. Auf dem Kontaktbogen des Testflugs ist er nirgends zu finden.'],
 [86,71,'Aktenkoffer','Das unabhängige Verhörprotokoll bestätigt genau eine Lüge unter den vier wörtlichen Aussagen in den Personenakten. Es log die Person, die das Negativ ausgetauscht hat. Alle drei übrigen Aussagen sind wahr. Beim Start, zur Zeit der ersten Meldung, bemerkte jemand am Boden eine offene Wartungsklappe. Das Original zeigte einen fehlgeschlagenen Test. Ein Vertragszusatz sicherte der Person, die diesen Test als Erfolg dokumentierte, eine Prämie.'],
 [54,39,'Funkpult','Der Turm meldete sich unmittelbar nach Luna. Der Westposten und Echo waren in zwei unmittelbar aufeinanderfolgenden Meldungen zu hören. Welche davon zuerst kam, ist unleserlich.']
 ],
 hint:'Benutze vier Spalten für die Stunden und je eine Zeile für Person, Rufzeichen, Ort und Motiv. Prüfe jede mögliche Person als Urheber der Montage. Halte Aufnahmeorte und Bildmotive getrennt. Prüfe die Aussagen erst zum Schluss.',
 questions:[
 ['Wie lautet die Folge der Rufzeichen?',['Orion · Nova · Luna · Echo'],0,'Orion kommt vom Hangar um 21 Uhr. Nova liegt zwei Stellen von Knox entfernt, also um 22 Uhr. Direkt vor der Turmmeldung kommt Luna. Echo folgt auf den Westposten.',{items:['Echo','Luna','Nova','Orion']}],
 ['Von welchen Orten kamen die vier Meldungen?',['Hangar · Südposten · Westposten · Turm'],0,'Der Hangar kommt unmittelbar vor dem Ballon. Der Turm folgt auf Luna. Für den Westposten bleibt der Platz vor Echo, der Südposten liefert das zweite Bild.',{items:['Hangar','Turm','Südposten','Westposten']}],
 ['Wer meldete sich wann und wer fälschte das Bild?',['Knox – Reed · Ford · Vega · Knox'],0,'Von 21 Uhr bis Mitternacht wurden Antenne, Ballon, Mond und Scheibe aufgenommen. Die Scheibe gehört damit zu Knox. Nur seine Aussage ist falsch. Reed und Orion melden sich gleichzeitig.',{items:['Vega','Knox','Reed','Ford'],culprit:true}]
 ],
 people:[
 [53,'Knox','Projektleiter','Er braucht einen Erfolg, um die Finanzierung des nächsten Testjahres zu sichern. Sein Bericht ist schon in Druck.','Reed meldete sich später als Orion.'],
 [54,'Reed','Physikerin','Sie wollte ihre Methode vor der nächsten Konferenz geheim halten. Ein unverändertes Bild könnte ihre Arbeit der Konkurrenz verraten.','Das Bild des Mondes kam vor Knox.'],
 [55,'Ford','Fototechniker','Er hat bereits eine Aufnahme an eine Zeitung verkauft. Eine Überprüfung der Negative würde sein Nebengeschäft gefährden.','Orion meldete sich vom Hangar.'],
 [56,'Vega','Testpilotin','Sie hatte gegen die Freigabe des Fluggeräts gestimmt. Ein misslungener Test könnte sie für immer am Boden halten. Ihr Jeep stand mit einem Loch im Boden in Werkstatt B. Deren Mechaniker quittierte um 23.05 Uhr den Empfang eines Ersatzbodens.','Der Ballon kam vor Knox.']
 ],
 ending:'Eine perfekte Landung auf Papier',
 resolution:[
 'Knox hatte dem Ausschuss einen Erfolg versprochen. Doch die Versuchsscheibe geriet über dem Salzsee aus der vorgesehenen Flugbahn. Kurz vor dem Versiegeln ersetzte er sein Bild durch die vorbereitete Montage. Unter dem Versprechen einer Prämie meldete er eine perfekte Landung. Die Scheibe war ein Testgerät. Die Aufnahme der geglückten Landung war erfunden.',
 'Die Zuordnung lässt sich prüfen, indem man nacheinander jede Person hinter der Scheibenkamera annimmt und nur ihre Aussage umkehrt. Ohne die Ausschlüsse aus der Filmdose bleiben nach allen anderen Zeit- und Verhörbedingungen genau zwei Folgen. Beide haben Orion, Nova, Luna und Echo sowie Hangar, Südposten, Westposten und Turm. Bei beiden beginnen die Motive mit Antenne und Ballon. In einer Folge fotografiert Reed die Scheibe um 23 Uhr am Westposten. In der anderen meldet sich Reed um 21 Uhr, Ford um 22 Uhr, Vega um 23 Uhr und Knox um Mitternacht. Die Filmdose schließt die erste Folge aus.',
 'Um 21 Uhr meldete sich also Reed selbst als Orion. Ford bestätigte den Hangar, Reed und Vega platzierten Mond und Ballon vor Knox. Nur Knox behauptete, Reed sei später als Orion gekommen. Knox wusste, dass Reed beim Start am Hangar eine offene Wartungsklappe gesehen hatte. Seine Lüge sollte ihre Aussage entwerten. Wer erst nach dem Start Dienst hatte, konnte den Defekt nicht selbst am Boden gesehen haben. Der Anruf wegen einer Ersatzplatte betraf den Jeep. Das R war nur auf dem Modell zu sehen. Entscheidend blieb der letzte Film aus dem Turm.'
 ]
}
]
