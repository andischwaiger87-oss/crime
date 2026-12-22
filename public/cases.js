import {collection} from './collection.js'
// Coordinates are percentages of each scene. Question indices are zero-based.
export const levels = ['Leicht', 'Mittel', 'Schwer', 'Experte']
export const cases = [
{
 id:'bakery', title:'Die verschwundene Torte', level:0, age:8, time:10,
 teaser:'Kurz vor dem Sommerfest ist die Erdbeertorte weg. Auf der Platte liegen nur noch rosa Krümel.',
 story:"Schon von der Straße aus riecht es nach warmem Brot. Auf dem Platz vor der Konditorei Rosenrot hängen bunte Wimpel. In zehn Minuten beginnt das Sommerfest. Wer als Erstes am Kuchenstand ist, darf die große Erdbeertorte anschneiden. Aber als Bäckerin Rosa die Tür zur Backstube aufstößt, findet sie nur ein paar rosa Krümel.\n\nUm drei Uhr hat Rosa selbst die letzte Erdbeere auf die Torte gesetzt. Dann ist sie nach draußen gegangen, um die Tische zu decken. Die Uhr über dem Ofen geht genau. Man hört sie sogar draußen auf dem Platz.\n\nHeute helfen Mia, Ben und Opa Theo. Mia hat ihrer Freundin ein großes Versprechen gegeben. Ben muss noch eine andere Torte abholen. Und Theo hat sich heute schon zweimal mit Rosa über den neuen Platz für die Kuchen gestritten.\n\nSeit drei Uhr konnte nur einer dieser drei Helfer die Torte wegtragen. Sie ist noch ganz und irgendwo in der Backstube. Findet ihr sie vor dem ersten Festlied?",
 place:'Konditorei Rosenrot', alt:'Sonnige Backstube mit leerer Tortenplatte, rosa Schachtel, Kühlschrank und Brotkorb.',
 clues:[
 [31,64,'Tortenplatte','Neben den Krümeln klebt ein Stück Papier mit einem blauen Stern. Rosa erklärt dir, dass sie unter jede Torte eine Pappscheibe mit einem anderen Zeichen legt. Der blaue Stern gehört zur Festtorte.'],
 [36,37,'Kühlschrank','Der große Kühlschrank summt. Er ist bis oben hin voll mit Limonade für das Fest. Nicht einmal ein kleiner Teller hätte hier noch Platz.'],
 [94,40,'Schürze','In der Tasche liegt Mias Einkaufszettel. Die Marktfrau bestätigt, dass Mia von kurz vor drei bis halb vier bei ihr am Obststand geholfen hat.'],
 [54,67,'Marmelade','Am Glas klebt ein roter Fingerabdruck. Rosa lacht. Sie hat heute früh selbst von der Marmelade genascht.'],
 [61,83,'Rezeptbuch','Opa hat eine Nachricht geschrieben. „Die Sonne scheint direkt auf die Platte. Ich bringe die Torte in den Schatten, damit die Sahne fest bleibt. Bin gleich wieder da!“'],
 [14,71,'Rosa Schachtel','Du hebst den Deckel ein wenig an. Unter einem Rand aus Sahne ragt eine Pappscheibe hervor. Ihr blauer Stern ist an einer Ecke eingerissen.'],
 [73,9,'Wanduhr','Die Uhr schlägt um Viertel nach drei einmal. Genau beim Schlag hat Rosa von draußen durch das Fenster geschaut. Da war die Platte schon leer.'],
 [92,75,'Brotkorb','Ben hat die Brötchen erst nach dem Glockenschlag um Viertel nach drei geliefert. Vorher war er den ganzen Nachmittag mit Papa auf dem Lieferwagen.']
 ],
 hint:'Wer konnte zwischen drei und Viertel nach drei in der Backstube sein? Schau dann nach dem Zeichen unter der Torte.',
 questions:[
 ['Wer hat die Torte weggebracht?',['Mia','Opa Theo','Ben'],1,'Mia war am Markt. Ben kam erst nach dem Glockenschlag. Nur Opa Theo war rechtzeitig da. Auch seine Nachricht passt dazu.'],
 ['Wo ist die Festtorte?',['In der rosa Schachtel','Im Kühlschrank','Im Brotkorb'],0,'Das abgerissene Stück auf der Platte passt zum blauen Stern in der Schachtel. Nur die Festtorte hat dieses Zeichen.'],
 ['Warum ist sie weg?',['Für eine Lieferung','Weil jemand Hunger hatte','Zum Schutz vor der Sonne'],2,'Theo wollte verhindern, dass die Sahne in der Sonne weich wird. Die Torte ist gerettet und das Fest kann beginnen!']
 ]
},
{
 id:'light', title:'Das falsche Signal', level:1, age:10, time:15,
 teaser:'Ein Funkspruch lockt das Rettungsboot in den Sturm. Doch draußen auf See fehlt jede Spur eines Schiffs.',
 story:"Der erste Notruf geht um 18 Uhr ein. „Hier ist die Möwe! Wir treiben auf die Westklippe zu!“ Dann bricht die Verbindung ab. Das Rettungsboot verlässt seinen Posten an der Zollbucht im Osten. An der Klippe finden die Retter nur Treibholz. Der echte Kutter Möwe liegt seit Tagen ohne Motor im Trockendock.\n\nDie Küstenwache kann den Ruf auf einen der drei festen Inselsender eingrenzen. Sie stehen im Hafen, auf der Mole und oben im Leuchtturm. Jedes Gerät schickt beim Einschalten automatisch eine kurze Kennung mit. Die Stimme auf der Aufnahme ist im Rauschen kaum zu verstehen.\n\nHeute haben Hafenmeisterin Nele, Funkwart Tom und Bootsbauerin Jule Dienst. Alle drei kennen die Insel gut. Alle drei hätten einem Händler einen Gefallen tun können. Nur eine dieser Personen hat den Funkspruch abgesetzt, ohne fremde Hilfe.\n\nWährend die Retter nach Westen fuhren, war die Zufahrt im Osten unbewacht. Für welches Boot hat sich dieses Ablenkungsmanöver gelohnt?",
 place:'Leuchtturm Nordkap', alt:'Wachraum am Meer mit Funkgerät, Seekarte, Schiffsmodell und rotem Mantel.',
 clues:[
 [8,48,'Sturmlaterne','Als ihr um 22.10 Uhr den Wachraum betretet, brennt die Laterne. Seit dem Gewitter flackert hier das Licht. Das Leuchtfeuer hat eine eigene Stromleitung und war den ganzen Abend in Betrieb.'],
 [21,31,'Ölzeug','Im Ärmel steckt eine Abmachung mit dem Händler. „Sobald die Retter nach Westen abdrehen, bringe ich die unverzollten Waren in die Zollbucht. Du bekommst die Hälfte.“'],
 [88,40,'Funkgerät','Seit heute zeichnet ein zweiter Empfänger auf dem Festland die kurzen und langen Signale auf Papier auf. Das weiß bisher nur das Prüfteam an Land. Um 18 Uhr steht dort „lang · kurz · kurz“. Die Kennung kann man beim Sprechen nicht ändern.'],
 [48,78,'Seekarte','Die Legende zeigt die festen Funkstellen. Hafen = kurz, lang, kurz. Leuchtturm = lang, kurz, kurz. Mole = lang, kurz, lang. Jede Station ist zu Fuß mindestens zehn Minuten von den anderen entfernt.'],
 [16,85,'Wachbuch','Von 17 bis 19 Uhr sind alle drei Stationen durchgehend einzeln besetzt. Nele hat Hafendienst. Tom tauschte vor Schichtbeginn mit Jule. Ursprünglich sollte Tom an der Mole und Jule im Turm arbeiten. Die Aufsicht bestätigt den Tausch.'],
 [83,83,'Kompass','Die Nadel zittert in der Nähe des Lautsprechers. Weiter hinten im Raum zeigt sie wieder nach Norden. Auf den aufgezeichneten Funkruf hat das keinen Einfluss.'],
 [27,64,'Fernglas','Die Küstenwache hat zwischen 17 und 19 Uhr nur zwei fahrende Boote fotografiert. Um 18.02 Uhr fährt das Rettungsboot nach Westen. Um 18.06 Uhr läuft ein grünes Boot von Osten in die nun unbewachte Zollbucht ein.'],
 [69,59,'Modellboot','Im Sockel steckt das Bootsverzeichnis. Die grüne „Tanne“ gehört einem Händler, der blaue „Pfeil“ der Post. Das Rettungsboot „Blitz“ ist rot. Jede Farbe kommt nur einmal vor.']
 ],
 hint:'Ordne die drei Pulse der Seekarte zu. Zeichne dann den Dienstplan vor und nach dem Tausch auf.',
 questions:[
 ['Von wo kam der falsche Ruf?',['Von der Mole','Vom Hafen','Vom Leuchtturm'],2,'Nur der Turmsender erzeugt die fest eingestellte Folge lang, kurz, kurz. Der Ruf benutzte den Namen eines echten Kutters, der im Dock lag.'],
 ['Wer hat gefunkt?',['Tom','Jule','Nele'],0,'Vor dem Tausch stand Jule für den Turm im Plan. Nach dem Tausch war Tom dort allein, während Jule an der Mole und Nele im Hafen blieb.'],
 ['Welches Boot sollte am Zoll vorbeikommen?',['Pfeil','Tanne','Blitz'],1,'Die Abmachung beschreibt genau das Zeitfenster nach der Abfahrt des Rettungsboots. Nur die grüne Tanne des Händlers fuhr dann in die Zollbucht.']
 ]
},
{
 id:'train', title:'Tod im Alpenexpress', level:2, age:16, time:25,
 teaser:'Ein Geiger stirbt zwischen zwei Bahnhöfen. Drei Gäste waren in seinem Abteil, doch ihre Uhren gehen auseinander.',
 story:"Der Alpenexpress rollt in den Bahnhof ein. Am Bahnsteig warten Reporter auf den Geiger Anton Kern. Am nächsten Morgen will er der Presse Unterlagen über den Konzertbetrieb übergeben. Doch an der Tür von Abteil 6 warten bereits Sanitäter. Noch während der Fahrt hatte ein Gast Hilfe geholt. Ein mitreisender Arzt versuchte vergeblich, Kern wiederzubeleben. Nachdem die Spurensicherung den Sitz freigibt, wird der Tote hinausgetragen.\n\nKern hatte sich nach dem Essen zum Üben zurückgezogen. Er zeichnete seine Proben gewöhnlich auf. Bis zum Hilferuf saß der Schaffner im lauten Verbindungsgang vor der einzigen Tür des schallgedämmten Abteils. Er kannte die Gäste aus dem Speisewagen, allerdings nur anhand ihrer Platznummern.\n\nDrei Menschen waren nacheinander allein bei Kern. Seine Agentin Ida fürchtete um ihren Vertrag. Leo hätte heute an Kerns Stelle auf der Bühne stehen können. Die Kritikerin Ruth hatte kurz zuvor vergeblich versucht, Kerns Pressegespräch absagen zu lassen. Eine dieser Personen tötete ihn während ihres Besuchs.\n\nDie Bahn rechnet in Bahnhofszeit. Nach einem Stromausfall zeigen die Uhren an Bord allerdings unterschiedliche Zeiten an. Bei den laufenden Uhren blieben die Abweichungen während der Fahrt konstant.",
 place:'Alpenexpress · Abteil 6', alt:'Leeres Zugabteil mit Geigenkasten, Koffer, Teetasse, Billets und Schaffnermütze.',
 clues:[
 [79,13,'Abteiluhr','Ein Prüfzettel der Bahn vermerkt konstante Abweichungen. Die Uhren im Musikwagen gehen sieben Minuten vor. Die Uhr des Schaffners geht drei Minuten nach. Die Uhr im Speisewagen stimmt. Abteil 6 liegt im Schlafwagen. Seine Wanduhr ist beim Stromausfall stehen geblieben.'],
 [60,8,'Päckchen','Die Schnur ist ungeöffnet. Der Absender ist ein Geigenbauer in Innsbruck. Eine Durchleuchtung zeigt lediglich Bögen und Ersatzsaiten. Unter dem Adressschild steckt eine Karte in Leos Handschrift. „Wenn du morgen sprichst, ist das dein letzter Auftritt.“ Der Poststempel ist von gestern.'],
 [52,60,'Abendblatt','Kern kündigt für morgen eine Enthüllung über schmutzige Geschäfte im Konzertbetrieb an. Noch nennt er keine Namen. Eine Tonnotiz vor dem Schlag hält die Worte des Gastes fest. „Wenn das morgen erscheint, ist meine Karriere vorbei.“'],
 [34,63,'Teetasse','Der Tee ist unauffällig. Die Kellnerin hat die Platzkarten der drei Gäste beim Abräumen unter die Untertasse gelegt. Die Namen fehlen, aber sie erinnert sich genau. Leo saß zwölf Nummern höher als Ruth. Ida hatte von den dreien die niedrigste Nummer.'],
 [16,69,'Lederkoffer','Im Seitenfach liegt der Befund. Ein heftiger Schlag gegen die Brust war tödlich. Kerns Taschenuhr ragte mit dem weichen Silberdeckel aus der offenen Brusttasche. Im Deckel steckt der Abdruck eines erhabenen, spiegelverkehrten Wappens mit drei Bergen.'],
 [43,69,'Fahrkarten','Eine Inventarliste steckt zwischen den Billets. In Reichweite waren drei schwere Gegenstände. Der Briefbeschwerer hat einen glatten Boden, der Pokal trägt einen Stern. Nur der bronzene Siegelstempel hat ein erhabenes, spiegelverkehrtes Bergwappen.'],
 [74,85,'Geigenkasten','Ein Probenrekorder im Kasten lief durch. Auf der ungeschnittenen Aufnahme ist ein Schlag zu hören. Kerns Taschenuhr zerbricht dabei. Das Gerät datiert den Schlag auf 18.22 Uhr nach der Uhr des Musikwagens, mit der der Rekorder synchron läuft.'],
 [71,52,'Schaffnermütze','Der Schaffner hat die Tür ohne Unterbrechung beobachtet und alle Besuche nach seiner eigenen Uhr notiert. Er notierte die Platznummern der Gäste. Platz 12 von 18.03 bis 18.08 Uhr, Platz 21 von 18.10 bis 18.14 Uhr, Platz 33 von 18.16 bis 18.23 Uhr.']
 ],
 hint:'Ziehe zuerst den Vorlauf des Rekorders ab. Welche Zeit zeigte dann die nachgehende Uhr des Schaffners? Die Kellnerin kann bei der Zuordnung der Plätze helfen.',
 questions:[
 ['Wann erfolgte der Schlag nach Bahnhofszeit?',['18.12 Uhr','18.15 Uhr','18.29 Uhr'],1,'Der Rekorder lief wie der Musikwagen sieben Minuten voraus. 18.22 Uhr minus sieben Minuten ergibt 18.15 Uhr.'],
 ['Wer war in diesem Moment bei Kern?',['Leo','Ida','Ruth'],2,'Um 18.15 Uhr zeigte die Uhr des Schaffners 18.12 Uhr. Dann war Platz 21 im Abteil. Ida hatte die niedrigste Nummer 12. Leo saß zwölf Nummern über Ruth, also auf 33 und Ruth auf 21. Kern wollte ihre Bestechlichkeit aufdecken.'],
 ['Womit wurde Kern erschlagen?',['Mit dem Siegelstempel','Mit dem Pokal','Mit dem Briefbeschwerer'],0,'Die zerbrochene Taschenuhr trägt das Gegenstück zum Relief des Stempels. Die beiden anderen Gegenstände können diesen Abdruck nicht erzeugen.']
 ]
},
{
 id:'villa', title:'Die Villa im Nebel', level:1, age:12, time:20,
 teaser:'Ein verschwundenes Collier, eine zerbrochene Scheibe und drei Gäste, die etwas verschweigen.',
 story:"Punkt neun verstummt das Quartett in der Villa Falk. Die Baronin öffnet vor ihren maskierten Gästen ein Samtetui. Zum letzten Mal, sagt sie, zeige sie das Smaragdcollier in Familienbesitz. Morgen soll es versteigert werden. Dann lässt sie das Schmuckstück im Etui in der Bibliothek zurück und führt die Gäste in den Ballsaal.\n\nUm 21.20 Uhr kommt die Baronin mit dem Auktionator wieder. Das Etui ist leer. An der Terrassentür zieht kalte Luft durch ein Loch in der Scheibe. Im Licht der Gartenlaternen glitzern draußen Scherben. Auf dem Teppich zeichnen sich nasse Sohlen ab.\n\nWährend des Balls führte der einzige Gang zum Westflügel an einer Wache vorbei. Sie notierte lückenlos jeden Eintritt und jeden Ausgang. Nur drei Gäste waren dort. Livia wollte das Erbstück in der Familie halten. Bruno hatte bereits einen Käufer. Vera bat am Nachmittag vergeblich um einen Vorschuss.\n\nEiner der drei Gäste nahm das Collier allein an sich. Die Wache war dabei nie in der Bibliothek. Wie viel von dem, was ihr dort seht, könnt ihr glauben?",
 place:'Villa Falk · Bibliothek', alt:'Bibliothek mit leerem Etui, zerbrochener Scheibe und nassen Schuhabdrücken auf dem Teppich.',
 clues:[
 [44,61,'Fußspuren','In den Fugen der Terrassenplatten steht Regenwasser. Direkt hinter der Schwelle zeichnen sich zwei nasse Schuhabdrücke auf dem Parkett ab. Die Schuhspitzen weisen von der Tür ins Zimmer. Auf dem Teppich werden die Abdrücke immer blasser. Der Gärtner erzählt, dass er heute zum ersten Mal schon vor dem Ball das Gartengitter abgeschlossen hat. Nur vier Schritte von der Tür entfernt liegt das Gitter hinter einer Hecke.'],
 [78,62,'Schmucketui','Unter dem Samt steckt eine Druckplatte, die das Gewicht auf Papier aufzeichnet. Um 21.14 Uhr sinkt es schlagartig um genau das Gewicht des Colliers. Es bleibt bis zur Entdeckung unverändert. Die Zeit stammt von der Standuhr.'],
 [16,52,'Kamin','Ein Stück grünes Glas funkelt in der Asche. Die Baronin erkennt die Scherbe einer Flasche, die ihr am Nachmittag vor den Kamin gefallen ist.'],
 [50,27,'Glasscheibe','Die Bruchkanten zeigen die Schlagrichtung eindeutig. Der Schlag kam aus dem Zimmer. Auch die Scherben liegen draußen. Bis die Wache kam, war die Terrasse durch ein verschlossenes Gitter vom Garten getrennt.'],
 [89,55,'Telefon','Die Zentrale bestätigt Brunos Gespräch mit einem Juwelier um 21.16 Uhr. Der Mann ist sein Bruder. Der Anruf kam aus der Bibliothek und dauerte nur eine Minute.'],
 [16,83,'Zeitung','Zwischen den Seiten liegt die Durchschrift des Wachbuchs. Laut der Liste waren im Westflügel Livia von 21.03 bis 21.08 Uhr, Vera von 21.07 bis 21.12 Uhr und Bruno von 21.13 bis 21.18 Uhr. Sonst war der Flügel leer.'],
 [71,17,'Standuhr','Auf der Rückseite klebt die Kontrollkarte des Uhrmachers. Heute ging die Standuhr konstant vier Minuten vor. Die Wache und die Telefonzentrale verwenden dagegen die richtige Ortszeit.'],
 [65,75,'Siegelbriefe','In der anonymen Korrespondenz mit einem Pfandhaus geht es um 4.000 Kronen, fällig morgen. Als Sicherheit ist für heute Abend das Smaragdcollier der Baronin zugesagt. Unter der Zusage steht nur ein Tintenklecks.']
 ],
 hint:'Die Aufzeichnung im Etui und das Wachbuch verwenden verschiedene Zeiten. Vergleiche außerdem die beiden Seiten der Terrassentür.',
 questions:[
 ['Wer nahm das Collier?',['Livia','Vera','Bruno'],1,'Die Druckplatte zeigt 21.14 Uhr. Die Standuhr geht vier Minuten vor, also war es 21.10 Uhr. Nur Vera befand sich zu dieser Zeit im Westflügel.'],
 ['Wozu brauchte die Person den Schmuck?',['Als Pfand für Schulden','Für ein Hochzeitsgeschenk','Für die eigene Sammlung'],0,'Vera schuldet einem Geldgeber 4.000 Kronen. Betrag und Frist stimmen mit dem Briefwechsel überein. Darin ist das Collier ausdrücklich als Sicherheit für das Darlehen zugesagt.'],
 ['Was geschah an der Terrassentür?',['Ein Gast kam durch die Scheibe herein','Die Scheibe zerbrach im Sturm','Jemand täuschte einen Einbruch vor'],2,'Die nassen Abdrücke zeigen, dass jemand von der Terrasse ins Zimmer ging. Sie verraten nicht, wie die Person auf die Terrasse kam. Das Gitter zum Garten war verschlossen. Vor allem aber kam der Schlag gegen die Scheibe von innen. Das passt nicht zu einem gewaltsamen Einstieg von außen.']
 ]
},
{
 id:'opera', title:'Die letzte Vorstellung', level:1, age:12, time:25,
 teaser:'Kurz vor der Premiere wird die einzige Partitur zerschnitten. Drei Menschen werden befragt. Nur eine Aussage stimmt.',
 story:"Noch zehn Minuten bis zur Uraufführung. In der Garderobe holt der Dirigent die einzige vollständige Partitur ab. Beim Durchblättern hält er inne. Die letzten Seiten sind sauber herausgeschnitten. Er legt die Noten neben die goldene Schere auf dem Schminktisch.\n\nBei der Generalprobe war der Schluss noch vollständig. Danach brachte die Inspizientin die Partitur in die Garderobe. Nur drei Personen hatten in ihrer Abwesenheit Zutritt. Pia sollte zum ersten Mal die neue Schlussarie singen. Oskar hatte den alten Schluss inszeniert. Eva stand bis vor einer Woche noch mit einem Solo auf dem Programm.\n\nEine der drei Personen schnitt die Seiten heraus und versteckte sie allein in einem der drei Bodenfächer der Requisitenkiste. Danach versiegelte der Requisiteur wie immer die Kostümpakete darin für den Transport. Bis zum Vorhang bleibt nur Zeit, ein Paket auszuwickeln.\n\nFür dieses Rätsel gilt eine feste Spielregel. Von den drei Aussagen bei Porträt, Zylinder und Maske ist genau eine wahr. Die beiden anderen sind falsch. Welche Aussage stimmt?",
 place:'Oper am Ring · Garderobe', alt:'Garderobe mit Kostümen, Noten, goldener Schere, Maske und Requisitenkiste.',
 clues:[
 [20,65,'Federmaske','Eva legt die Maske ab. Ihre Aussage lautet „Pia hat die Seiten herausgeschnitten.“'],
 [12,46,'Rosenstrauß','Die Rosen sind für Eva bestimmt. Am Griff der goldenen Schere klebt ein Stück vom roten Band des Straußes. Der Florist hat die Rosen vor der Generalprobe persönlich überreicht. Im Band fehlt ein schmaler Keil.'],
 [34,78,'Partitur','Auf dem letzten Blatt sind Druckspuren einer hastig verfassten Nachricht. Auf der frischen Schnittkante endet der Abdruck des letzten Abholscheins. Der Requisiteur kennt das Formular. Im Zahlenfeld steht, aus welchem Fach das verschwundene Material geholt werden soll. Du entzifferst „4 – 1 – 3“.'],
 [43,61,'Parfüm','Der Flakon duftet nach Veilchen. Alle drei benutzen dasselbe Bühnenparfüm. Unter dem Flakon steckt ein Foto vom Vormittag. Eva schneidet mit der goldenen Schere ein rotes Band entzwei. Im Hintergrund probt Pia aus der noch vollständigen Partitur.'],
 [43,27,'Kostümfundus','Auf einem Band ist der alte Bühnencode eingenäht. Jede Ziffer steht für den Anfangsbuchstaben des zugehörigen Requisits. 1 = Umhang, 2 = Geige, 3 = Trommel, 4 = Harfe, 5 = Orgel, 6 = Leiter, 7 = Engel.'],
 [30,49,'Porträt','Auf der Rückseite von Pias Porträt steht ihre Aussage. „Ich habe die Seiten nicht herausgeschnitten.“'],
 [68,57,'Zylinder','Oskar holt seinen Hut ab. Seine Aussage lautet „Ich habe die Seiten nicht herausgeschnitten.“'],
 [93,70,'Requisitenkiste','Unter den losen Requisiten findest du drei Fächer mit den Aufschriften HUT, LOG und TEE. In jedem liegt ein gleich großes, verschnürtes Bündel. Nur eines enthält die Noten. Du darfst nur das richtige Siegel brechen.']
 ],
 hint:'Nimm jede Person einmal als schuldig an. Zähle für jede Möglichkeit die wahren Aussagen. Für das Versteck brauchst du außerdem den Bühnencode.',
 questions:[
 ['Wer hat die Partitur zerschnitten?',['Eva','Pia','Oskar'],2,'Pia leugnet die Tat, Eva beschuldigt Pia. Eine dieser Aussagen muss stimmen. Damit lügt Oskar, wenn er die Tat leugnet.'],
 ['Wer hat die Wahrheit gesagt?',['Pia','Oskar','Eva'],0,'Oskar handelte allein. Pia war also unschuldig und sagte die Wahrheit. Eva beschuldigte die Falsche.'],
 ['Welches Fach enthält das Finale?',['TEE','HUT','LOG'],1,'Die Zahlen 4, 1 und 3 liefern Harfe, Umhang und Trommel. Ihre Anfangsbuchstaben ergeben HUT. Das Orchester kann beginnen.']
 ]
},
{
 id:'museum', title:'Der blaue Diamant', level:1, age:10, time:15,
 teaser:'Drei Kisten rollen aus dem Museum. In einer davon reist ein kostbarer Stein, der eigentlich hinter Glas liegen sollte.',
 story:"Die Klasse vor dem Stadtmuseum wartet auf den Höhepunkt ihrer Abendführung. Heute soll der berühmte blaue Diamant zum letzten Mal zu sehen sein. Als der Museumsleiter das Tuch von der Vitrine zieht, liegt dort nur ein kleines Samtkissen. Selbst die goldene Fassung fehlt.\n\nKurz zuvor wurden im Westsaal drei Transportkisten für andere Ausstellungen gepackt. Jede hat eine eigene Farbe, einen Schlüssel und genau eine zuständige Person. Unter dem Tuch stand die Rückwand der Vitrine für den Abbau offen. Alle drei konnten hinter das Tuch greifen. Beim ersten Wiegen war der Diamant noch da. Beim zweiten Wiegen war er schon weg. Die Wachen schließen das Tor, bevor einer der drei Lieferwagen das Gelände verlassen kann.\n\nKunststudent Sami wollte gegen den Verkauf des Steins protestieren. Restauratorin Ida kennt einen reichen Sammler. Luis hat die Wagen bestellt, und seine Firma braucht dringend Geld.\n\nEine der drei Personen hat den Diamanten allein in ihrer eigenen Kiste versteckt. Zwischen den beiden Wägungen ist sonst nichts hinzugekommen und nichts entfernt worden. Jede Kiste steht noch in ihrem ursprünglich zugeteilten Wagen. Welchen müsst ihr zuerst öffnen?",
 place:'Stadtmuseum · Westsaal', alt:'Museumsraum mit leerer Glasvitrine, zwei Marmorstatuen, Gemälde und Transportwagen.',
 clues:[
 [51,49,'Vitrine','Die Karte unter dem Samtpolster gibt das Gewicht des Diamanten samt goldener Fassung mit genau 180 Gramm an. Die Fassung fehlt ebenfalls. Sie lässt sich nicht vom Stein lösen.'],
 [33,42,'Bogenfenster','In der schmalen Ritze hinter dem Sims findest du winzige blaue Splitter und einen Fetzen von Samis Protestplakat. Das Gitter am Fenster ist fest verankert.'],
 [31,85,'Schlüsselbund','Die Ausgabe ist auf den Anhängern vermerkt. Sami hat den Schlüssel für Rot. Ida betreut die Kiste mit dem kleinsten Gewicht vor dem Diebstahl. Luis ist für die übrige Kiste zuständig.'],
 [89,28,'Gemälde','Das Bild geht zusammen mit der roten Kiste zur Galerie. Auf dem Lieferschein steht auch, dass Blau zum Bahnhof fährt und der Wagen mit der gelben Kiste zum Hafen unterwegs ist.'],
 [88,65,'Transportwagen','Die geeichte Waage am Ausgang druckte die Gewichte nach dem Diebstahl aus. Blau wog 2.100 Gramm, Rot 2.000 Gramm und Gelb 1.980 Gramm.'],
 [68,36,'Marmorstatue','Auf dem Sockel der Statue entdeckst du eine Kerbe. Auf dem alten Katalogfoto sieht man dieselbe Bruchstelle. Der Schaden ist bereits seit Jahrzehnten bekannt. Hinten auf dem Foto sieht man das Bogenfenster noch mit blauem Glas. Bei der Renovierung fand man Splitter genau dieses Glases auf dem Sims.'],
 [15,84,'Versandbuch','Vor dem Diebstahl wurden die fertig gepackten Kisten einzeln gewogen. Die rote wog 2.000 Gramm, die gelbe 1.800 Gramm und die blaue 2.100 Gramm.'],
 [11,10,'Überwachung','Die Kamera zeigt jede Kiste vom ersten Wiegen bis zum Tor. Alle tragen farbige Arbeitsbinden passend zur eigenen Kiste. Nur die jeweils zuständige Person öffnet sie. Gesichter sind im Gegenlicht nicht zu erkennen.']
 ],
 hint:'Achte auf die Gewichtszunahme jeder einzelnen Kiste. Die schwerste Kiste muss nicht die gesuchte sein.',
 questions:[
 ['In welcher Kiste steckt der Stein?',['Rot','Blau','Gelb'],2,'Gelb hat von 1.800 auf 1.980 Gramm zugelegt. Die zusätzlichen 180 Gramm entsprechen genau dem Stein mit seiner Fassung.'],
 ['Wer hat ihn versteckt?',['Sami','Ida','Luis'],1,'Vor dem Diebstahl war Gelb am leichtesten und damit Idas Kiste. Die Kamera schließt einen Zugriff durch andere aus.'],
 ['Welchen Wagen musst du stoppen?',['Den zum Hafen','Den zur Galerie','Den zum Bahnhof'],0,'Der Lieferschein am Gemälde ordnet die gelbe Kiste dem Wagen zum Hafen zu.']
 ]
},
{
 id:'stars', title:'Die gestohlene Nacht', level:3, age:14, time:35,
 teaser:'Wem gehört die Entdeckung des Kometen? Vier Forschende, zwei Zeitangaben und ein gefälschter Eintrag entscheiden darüber.',
 story:"Als der letzte Schnee von der Kuppel der Sternwarte Hochgrat rutscht, ruft die Akademie an. In der Nacht ist ein neuer Komet fotografiert worden. Die Entdeckung wurde schon angemeldet. Doch auf dem Tisch unter dem Fernrohr liegt ein Journal mit einem frischen Tintenklecks. Eine der vier Uhrzeiten wurde nachträglich geändert.\n\nAlma, Berta, Ciro und Erik hatten je eine Schicht. Die Schichten begannen um 21, 22, 23 und 0 Uhr nach der Uhr der Sternwarte. Jede Person fotografierte genau ein anderes Motiv. Die Platten tragen fortlaufende Nummern, aber keine Namen. Beim Schichtwechsel wurde der einzige Schlüssel persönlich weitergegeben.\n\nFür Alma geht es um den Fortbestand der Sternwarte, für die anderen um eine Bewerbung, ein Stipendium und eine feste Stelle. Eine Person hat die Uhrzeit des Fundes auf den Beginn ihrer eigenen Schicht geändert und die Entdeckung selbst angemeldet.\n\nNur dieser eine Eintrag wurde verfälscht. Die übrigen Messungen und die bestätigten Angaben zu den Schichten sind zuverlässig. Wem gebührt die Entdeckung wirklich?",
 place:'Sternwarte Hochgrat', alt:'Sternwarte mit Messwalze, Teleskop, Sternkarte und drei Fotoplatten. Eine vierte liegt im Archiv.',
 clues:[
 [24,22,'Teleskop','Im Wartungsfach des Fernrohrs liegt der unterschriebene Wechselplan. Ciro übernahm unmittelbar nach der Person, die den Sternhaufen aufnahm. Alma war später als die Person mit der Spiralgalaxie an der Reihe.'],
 [41,74,'Sternkarte','Im Rand der Karte ist das Gesichtsfeld des zweiten Instruments markiert. Es ist seit dem Winter ausgebaut. Alle Aufnahmen entstanden am selben Fernrohr.'],
 [76,39,'Mantel','Bertas und Eriks quittierte Schlüsselzettel stecken in der Manteltasche. Berta kam genau zwei Stunden vor Erik an die Reihe. Zwischen ihren beiden Schichten lag also eine weitere Schicht.'],
 [90,43,'Messwalze','Nur beim Kometen musste die Nachführung korrigiert werden. Der einzige Ausschlag liegt bei 22.20 Uhr Walzenzeit. Jede Aufnahme beginnt zur vollen Stunde der Sternwarte und dauert genau zehn Minuten.'],
 [55,15,'Kuppelspalt','Die Wetterstation meldet Wolken erst ab 00.20 Uhr. Alle vier Belichtungen waren schon beendet. Es gab keine Unterbrechung der Schichtfolge.'],
 [59,87,'Fotoplatten','Die vier Platten zeigen den Mond, einen Sternhaufen, den Kometen und eine Spiralgalaxie. Die Mondplatte liegt schon im Archiv. Die fortlaufenden Randnummern beweisen, dass die Spiralgalaxie unmittelbar nach dem Kometen aufgenommen wurde.'],
 [69,69,'Journal','Du blätterst von den Bergskizzen zum letzten Messblatt. Unter dem frischen Klecks ist nur „Komet 23 Uhr“ gut lesbar. Im Streiflicht bestätigt das Labor, dass die anderen drei Einträge unverändert sind. Die angebliche Entdeckung wurde von der Person angemeldet, deren echte Schicht um die nachträglich eingetragene Uhrzeit begann.'],
 [92,12,'Wanduhr','Um 19.45 Uhr Ortszeit stand die Uhr der Sternwarte auf 19.55 Uhr. Beim selben Signal druckte die Walze 20.10 Uhr. Alle Uhren liefen danach gleich schnell. Die Schichten folgen der Uhr der Sternwarte.']
 ],
 hint:'Korrigiere erst die Walzenzeit. Trage Komet und Galaxie ein. Für den Sternhaufen bleibt nur eine Position, nach der noch Ciros Schicht möglich ist.',
 questions:[
 ['Wie lautet die Reihenfolge der Motive ab 21 Uhr?',['Sternhaufen · Komet · Galaxie · Mond'],0,'Die Walze geht der Sternwarte um 15 Minuten voraus. 22.20 Uhr auf der Walze entspricht 22.05 Uhr. Also wurde um 22 Uhr der Komet und direkt danach die Galaxie belichtet. Auf den Sternhaufen folgte noch eine Schicht. Er muss daher an erster Stelle stehen, der Mond an letzter.',{items:['Galaxie','Komet','Mond','Sternhaufen']}],
 ['Wer hat den Kometen tatsächlich aufgenommen?',['Ciro','Alma','Berta','Erik'],0,'Ciro folgte unmittelbar auf den Sternhaufen um 21 Uhr. Damit war er um 22 Uhr am Fernrohr.'],
 ['Wer fälschte die Uhrzeit und wie lautete die echte Schichtfolge?',['Erik – Berta · Ciro · Erik · Alma'],0,'Da Ciro um 22 Uhr arbeitete, bleiben für Berta und Erik mit zwei Stunden Abstand nur 21 und 23 Uhr. Alma arbeitete um Mitternacht, wie verlangt nach der Galaxie. Nur der Eintrag für den Kometen weicht von der Messung ab. Erik verschob ihn von 22 Uhr auf seine eigene Schicht um 23 Uhr.',{items:['Alma','Berta','Ciro','Erik'],culprit:true}]
 ]
},
...collection
]
