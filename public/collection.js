// Each case travels with its own cast and epilogue. Coordinates are percentages.
import {premieres} from './premieres.js'
export const collection = [
{
 id:'garden',title:'Die Königin aus Glas',age:8,level:0,time:10,
 place:'Schmetterlingshaus',alt:'Eine sonnige Gärtnerei mit Orchideen, leerem Topf, gelben Stiefeln und roter Schubkarre.',
 teaser:'Der gläserne Preis ist weg. Zwischen den Orchideen führt eine Spur durch die nasse Erde.',
 story:"Lotte und Finn haben den ganzen Sommer im Schmetterlingshaus gearbeitet. Heute soll ihr Beet einen Preis bekommen. Der Preis ist ein großer Schmetterling aus Glas. Wenn die Sonne durch seine Flügel scheint, tanzen bunte Punkte über die Blätter. Alle im Garten nennen ihn die Königin.\n\nBeim ersten Läuten der Gartenglocke zeigt Gärtner Emil den Preis den beiden Kindern und der Blumenhändlerin Nora. Dann legt er ihn zurück in die Holzkiste. Draußen geht ein kurzer Regenschauer nieder. Durch das offene Dach tropft Wasser auf den Weg. Als die Glocke zum zweiten Mal läutet, ist die Kiste leer.\n\nAußer den vier war niemand im Glashaus. Finn fürchtet, am Glas sei etwas kaputt. Lotte ärgert sich über das Schild am Beet. Emil hätte lieber einen Baum verschenkt. Nora möchte die Königin mit in ihren Laden nehmen.\n\nEine der vier Personen hat die Königin alleine in einem Blumentopf versteckt. Dabei musste sie durch die nasse Erde gehen. Könnt ihr herausfinden, was passiert ist?",
 clues:[
 [20,42,'Holzkiste','Am offenen Deckel hängt ein Zettel mit einer Zeichnung von einem Topf. Wenn du das Papier gegen das Licht hältst, siehst du drei kleine Löcher in einer Reihe. Die Schrift ist vom Regen verwaschen.'],
 [75,39,'Schubkarre','In der Karre stehen zwei Töpfe mit Radieschen. Du hebst sie an. Unter einem zählst du drei gelbe Punkte, unter dem anderen zwei weiße.'],
 [79,80,'Gartenweg','Der Tisch mit der Kiste endet am nassen Weg. Dort führt eine einzige frische Spur um die Tischecke, an den Blumen vorbei bis zur offenen Tür. In den kleinen Abdrücken erkennst du Sterne.'],
 [91,68,'Gummistiefel','Das gelbe Paar ist zum Ausleihen und blieb heute trocken. Alle vier haben ihre eigenen Gartenstiefel an. Die kleinen gehören Lotte und Finn. Die großen gehören Emil und Nora. Niemand hat die Stiefel getauscht.'],
 [44,46,'Leerer Topf','Du drehst den Topf um. Auf dem Boden sind drei weiße Punkte. Aber der Topf ist leer! Die Punkte markieren also mehrere Töpfe.'],
 [14,56,'Strohhut','Unter dem Hut findest du den Plan fürs Stiefelputzen. Lotte und Emil haben Sterne auf den Sohlen. Finn und Nora haben Streifen.'],
 [34,88,'Klemmbrett','Der trockene Rest des Zettels passt genau an die nasse Kante. Dort steht „Ich gebe die Königin erst zurück, wenn auf dem Schild die Namen von uns beiden stehen. Wir haben doch zusammen gepflanzt!“'],
 [92,36,'Orchideentopf','Hinter den Blüten schimmert etwas. Du zählst drei weiße Punkte auf dem blauen Topf. Zwischen den Blättern funkelt ein durchsichtiger Flügel aus Glas.']
 ],
 hint:'Vergleiche die Größe der Fußspuren und das Muster der Sohlen. Wer passt zu beidem?',
 questions:[
 ['Wer hat die Königin versteckt?',['Emil','Finn','Lotte','Nora'],2,'Die kleinen Stiefel gehören Lotte und Finn. Nur Lottes kleine Stiefel machen Sterne.'],
 ['Wo steckt der Preis?',['Bei den Orchideen','Im leeren Topf','Bei den Radieschen'],0,'Im blauen Topf ist ein Flügel aus Glas zu sehen. Die drei weißen Punkte allein hätten dich täuschen können.'],
 ['Was wollte die Person erreichen?',['Den Preis verkaufen','Zwei Namen auf dem Schild','Eine Blume für sich behalten'],1,'Der abgerissene Zettel fordert beide Namen. Das passt zu Lottes und Finns gemeinsamem Beet.']
 ],
 people:[
 [25,'Lotte','Gartenclub','Sie und Finn haben die Siegerblume zusammen gepflanzt. Auf dem Schild steht nur Finn.','Ich habe jeden Morgen gegossen. Sogar an meinem Geburtstag!'],
 [26,'Finn','Gartenclub','Er hat am Morgen einen kleinen Sprung im Glas entdeckt. Er hat Angst, dass alle ihn dafür verantwortlich machen.','Der Sprung war schon da, als ich die Kiste geöffnet habe.'],
 [27,'Emil','Gärtner','Er möchte lieber einen lebenden Baum als Preis verschenken.','Glas geht kaputt. Ein Baum wird jedes Jahr größer.'],
 [28,'Nora','Blumenhändlerin','Sie hat versprochen, die Königin heute in ihrem Schaufenster zu zeigen. Die Jury hat es verboten.','Draußen vor dem Laden warten schon so viele Kinder.']
 ],
 ending:'Zwei Namen für eine Blume',
 resolution:[
 'Lotte hatte die ersten grünen Spitzen entdeckt. Finn hatte mit einer Schnur den Stängel aufgerichtet. Den ganzen Sommer hatten die beiden auf die erste Blüte gewartet. Dann las Lotte das Schild der Jury. Ihr Name fehlte.',
 'Als die anderen das Beet für die Feier schmückten, nahm Lotte die Königin aus der Kiste. Für Finn zeichnete sie einen Topf und pikste drei Löcher ins Papier. Beim Abreißen vom Block blieb der untere Teil ihrer Nachricht auf dem Klemmbrett. In der Eile heftete Lotte nur die Zeichnung an den Deckel. Sie ging um den Tisch und schob den Preis zwischen die Blätter im blauen Topf auf der anderen Seite des Weges. Dann lief sie weiter zur Tür. Die kleinen Sterne im Schlamm verrieten ihren Weg.',
 'Emils Stiefel hatten auch Sterne, waren aber viel zu groß. Finn und Nora trugen gestreifte Sohlen. Als Finn den gläsernen Flügel entdeckte, holte er einen Stift. „Du hast etwas vergessen“, sagte Lotte und gab ihm den Preis. „Ich weiß“, sagte Finn. Diesmal schrieb er ihren Namen zuerst.'
 ]
},
{
 id:'ship',title:'Post für die Aurora',age:12,level:1,time:20,
 place:'Kapitänssalon der Aurora',alt:'Der Kapitänssalon vor dem Gang zur Brücke, mit Seekarte, Kompass und einer Reisekiste.',
 teaser:'Ein versiegelter Brief soll einen ganzen Dampfer umlenken. Wer schickt die Aurora in die falsche Bucht?',
 story:"Durch die Bullaugen auf der Seeseite fällt das letzte Sonnenlicht. Die Aurora liegt noch am Kai. Ein Bote bringt Kapitän Holm einen versiegelten Befehl auf die Brücke. Die Direktorin der Reederei verlangt einen zusätzlichen Halt. Holm fragt wegen der knappen Fahrzeit nach. Die Direktorin weiß von nichts.\n\nDer Bote wartete im Kapitänssalon vor dem geschlossenen Schreibabteil. Durch die schmale Klappe kam nur eine Hand im Handschuh zum Vorschein. Vier Menschen besitzen je einen Schlüssel zu diesem Abteil. Alle vier haben es an diesem Abend einzeln benutzt. Matrose Mats muss dringend einen Zug erreichen. Schmuckhändlerin Viola reist mit einer angeblich leeren Truhe. Reporterin Ada wittert eine große Geschichte. Und Holm selbst soll Geld für einen Umweg angeboten worden sein.\n\nEine dieser vier Personen hat dem Boten die Fälschung übergeben. Er erinnert sich noch daran, womit er die Wartezeit gemessen hat.\n\nDas Ziel steht in der Zeichensprache der Reederei im Brief. Alle drei Anleger kommen für einen Zwischenstopp infrage. Weshalb war der Umweg so wichtig, dass jemand dafür die Unterschrift der Direktorin nachmachte?",
 clues:[
 [24,73,'Brief','Der Bote legte den Brief kurz auf den Tisch, um seine Tasche zu öffnen. Diesen Moment zeigt das Bild. Jetzt faltet ihr den Befehl auseinander. Die drei Zeichen im Zielfeld sind fein ins Papier geprägt. Von links nach rechts siehst du einen Anker, eine Welle und einen Stern. Auch das rote Siegel ist eine Fälschung.'],
 [43,72,'Seekarte','Im Atlas sind die Anlegeplätze mit drei Ziffern markiert. Möwenkai hat 312, Salzpier 132 und die abgelegene Nebelbucht 321. Am Möwenkai und am Salzpier kontrolliert der Zoll die Fracht. Der dritte Anleger liegt außerhalb der Kontrollzone.'],
 [14,80,'Kompass','Unter dem Deckel steht die alte Merkhilfe der Reederei. „Stern zählt eins, Welle zählt zwei, Anker zählt drei. Lies von links nach rechts.“'],
 [60,59,'Sanduhr','Der Bote musste auf den Brief warten. Er drehte die leere Fünfminutenuhr beim ersten Schlag der Sechsuhrglocke um und sofort noch einmal, als sie abgelaufen war. Genau als auch das letzte Korn zum zweiten Mal fiel, nahm er den Brief entgegen.'],
 [72,71,'Telefon','Auf Holms Rückfrage meldet die Hafenmeisterin, dass Ada von 18.08 bis 18.13 Uhr vor ihr am Schalter an Land stand. Beide sind auf der Aufnahme der Hafenkamera durchgehend zu sehen.'],
 [88,47,'Reisetruhe','Im doppelten Boden liegen unverzollte Perlen. Das eingenähte Auftragsblatt trägt den Vermerk „Übergabe nur ohne Zoll. Sonst verliere ich die Ware.“'],
 [33,46,'Uniform','Das von zwei Lotsen gegengezeichnete Wachbuch vermerkt die ununterbrochene Anwesenheit auf der Brücke. Mats von 18 Uhr bis 18.12 Uhr, Kapitän Holm ab 18.09 Uhr bis 18.30 Uhr.'],
 [94,21,'Rettungsring','Dahinter steckt ein Bündel alter Fahrkarten zum Möwenkai. Auf jeder ist die Jahreszahl vom letzten Sommer eingestanzt.']
 ],
 hint:'Bestimme zuerst die Minute der Übergabe. Wer war genau dann weder auf der Brücke noch an Land? Lies die drei Zeichen danach wie Ziffern.',
 questions:[
 ['An welchen Ort soll die Aurora fahren?',['Salzpier','Nebelbucht','Möwenkai'],1,'Anker, Welle und Stern ergeben 321. Diese Nummer gehört zur Nebelbucht.'],
 ['Wer gab dem Boten die Fälschung?',['Mats','Ada','Holm','Viola'],3,'Zwei Durchläufe zu fünf Minuten ergeben 18.10 Uhr. Mats und Holm waren auf der Brücke, Ada an Land. Nur Viola bleibt übrig.'],
 ['Welchen Vorteil bringt gerade dieser Ort?',['Einen Bahnanschluss','Eine Übergabe ohne Zollkontrolle','Einen schnelleren Lotsenwechsel'],1,'In der Nebelbucht gibt es keinen Zoll. Das ist die Bedingung für die Übergabe der versteckten Perlen.']
 ],
 people:[
 [29,'Mats','Matrose','Sein Bruder wartet mit dem letzten Zug am Möwenkai. Die reguläre Route geht daran vorbei.','Als es sechs schlug, habe ich meinen Posten übernommen.'],
 [30,'Viola','Schmuckhändlerin','Ihre Reisekiste ist als leer angemeldet. Für neue Perlen hat sie ihr ganzes Geschäft verpfändet.','Mit dem Kapitän habe ich kein Wort gesprochen.'],
 [31,'Holm','Kapitän','Für einen heimlichen Zwischenstopp wurde ihm eine beträchtliche Prämie angeboten.','Ich war kurz im Salon. Danach habe ich den Lotsen auf der Brücke abgelöst.'],
 [32,'Ada','Reporterin','Für ein Foto vom verbotenen Umschlagplatz würde ihre Zeitung ein Sonderhonorar zahlen.','Ich weiß, wo die Schmuggler anlegen. Heute war ich allerdings an Land.']
 ],
 ending:'Das Geschäft im letzten Licht',
 resolution:[
 'Viola hatte ihre letzte Sicherheit verpfändet, um eine Partie Perlen zu kaufen. Auf dem Papier reiste sie mit leerer Truhe. Im nächsten Hafen sollte der Zoll erstmals auch leere Gepäckstücke öffnen. Ein Käufer war bereit, die Ware vorher in einer einsamen Bucht zu übernehmen.',
 'Viola ahmte die Unterschrift der Direktorin nach und prägte Anker, Welle und Stern ins Papier. Während sie das Siegel aufdrückte, wartete der Hafenbote draußen vor der Klappe. Um 18.10 Uhr gab sie ihm den Brief für die Brücke. Ihre Aussage war wörtlich wahr. Mit dem Kapitän hatte sie dafür kein Wort wechseln müssen.',
 'Zu dieser Minute standen beide Seeleute vor den Lotsen und Ada war im Hafenterminal bei der Hafenmeisterin. 321 war die Nummer des einzigen Anlegers ohne Zoll. Viola hatte auf die übliche schnelle Freigabe kurz vor dem Ablegen gesetzt. Doch Holm rief wegen des engen Fahrplans im Büro an. So flog die Fälschung auf, noch bevor die Aurora ablegte. Der Zoll öffnete die Truhe am Kai.'
 ]
},
{
 id:'alps',title:'Schnee über Zimmer 13',age:14,level:2,time:25,
 place:'Berghotel Firn',alt:'Verschneites Berghotel mit Standuhr, Gästebuch, Kamin, Schlüsseln und altem Reisekoffer.',
 teaser:'Vier Zimmerschlüssel, zwei heimliche Tauschgeschäfte und ein Gipfelfoto, das niemand sehen soll.',
 story:"Im Berghotel Firn soll heute das erste Foto vom Wintergipfel gezeigt werden. Seit Tagen ist der Pass unbefahrbar. Im Festsaal sitzen die Gäste dicht vor der Leinwand. Als der Fotograf nach dem Bildtest zurückkehrt, ist der Halter im Projektor leer. Das einzige Dia der Besteigung ist verschwunden.\n\nNur vier Personen konnten den Projektionsraum betreten. Bergführer Sepp musste die Route verantworten. Mira durfte keine eigenen Aufnahmen veröffentlichen. Nils hatte einer Zeitung ein exklusives Bild angeboten. Dora sollte beim Fest für ihre Leistung am Berg ausgezeichnet werden. Eine dieser vier Personen handelte allein.\n\nDas Hotel hat ihnen die Zimmer 11 bis 14 zugeteilt. Auf diesem Stockwerk gibt es nur diese vier Zimmer. Für die Bilderschau öffnet jeder dieser vier Schlüssel auch den Projektionsraum. Das Schloss zeichnet jeden Eintritt mit einem eigenen Lochmuster auf. Einen weiteren Zugang gibt es nicht.\n\nVor dem Fest bekam jede Person genau einen Schlüssel nach der ursprünglichen Zimmerliste. Bis zum Diebstahl wechselten die Schlüssel nur bei zwei vom Portier beobachteten Tauschvorgängen. Niemand verlieh einen Schlüssel. Entscheidend ist also, wer welchen Schlüssel bei sich trug, als das Bild verschwand.",
 clues:[
 [39,80,'Gästebuch','Vor jedem Tausch galt die ursprüngliche Zimmerliste. Sepps Nummer war genau um eins größer als Miras. Dora hatte eine gerade Nummer. Nils und Dora hatten keine direkt aufeinanderfolgenden Nummern.'],
 [61,80,'Schlüssel','Das Schloss stanzt beim Eintritt Löcher in zwei Reihen. Oben zählt jedes Loch fünf, unten jedes Loch eins. Zwischen dem letzten Bildtest und dem Verschwinden gab es genau einen Eintritt. Zwei Löcher oben, drei unten.'],
 [33,55,'Koffer','Beim Koffertragen sah der Portier den ersten Tausch. Die Personen mit der höchsten und der niedrigsten Schlüsselnummer tauschten miteinander. Danach ging der Portier zum Kamin.'],
 [15,43,'Kamin','Hier sah der Portier unmittelbar vor dem Diebstahl den zweiten Tausch. Sepp tauschte seinen aktuellen Schlüssel mit Dora. Es ging um ein Zimmer mit besserer Aussicht.'],
 [77,34,'Skier','In der Bindung steckt ein kleiner Papierabzug vom vermissten Dia. Am höchsten Punkt steht nur Mira. Ihr Fuß setzt gerade die allererste Spur in den unberührten Gipfelschnee. Weiter unten winkt Dora bei der Hütte. Der Bildrand zeigt Datum und Uhrzeit der angeblichen Erstbesteigung.'],
 [15,76,'Hotelglocke','Unter der Glocke steckt der druckfertige Text der Festrede. „Dora erhält heute den Ehrenpreis als erste Frau auf dem Wintergipfel. Das Foto wird ihren Triumph belegen.“'],
 [94,21,'Standuhr','Das Pendel steht still. Der Uhrmacher hat das Werk vor einer Woche abgeholt. Für die Reihenfolge der beiden Schlüsselwechsel ist die Uhr unbrauchbar.'],
 [85,73,'Teeservice','An einem Glas ist dunkler Lippenstift. Der Kellner sah, wie Mira lange vor dem Bildtest daraus trank. Das Glas blieb stehen. Nur die Kanne wurde eben neu gefüllt.']
 ],
 hint:'Probiere nacheinander jede gerade Nummer für Dora. Welche Nachbarn bleiben für Mira und Sepp? Schreibe dann die Namen unter die vier Schlüsselnummern und vertausche sie zweimal.',
 questions:[
 ['Wer hatte anfangs den beim Diebstahl benutzten Schlüssel?',['Dora','Sepp','Nils','Mira'],1,'Zwei Fünfer und drei Einer ergeben 13. Hätte Dora die 12, müsste Nils die 14 haben. Dann blieben 11 und 13, die nicht aufeinanderfolgen. Mit Dora in 14 bleibt nur Nils 11, Mira 12 und Sepp 13.'],
 ['Wer hat das Dia gestohlen?',['Mira','Sepp','Nils','Dora'],3,'Nils und Dora tauschten 11 und 14. Danach hatte Dora die 11 und gab sie Sepp für seine 13. Beim einzigen Eintritt gehörte der benutzte Schlüssel also Dora.'],
 ['Was sollte die Projektion nicht verraten?',['Mira war vor Dora am Gipfel','Sepp war gar nicht dabei','Nils hatte die Kamera verkauft'],0,'Der Papierabzug zeigt Mira am Gipfel und Dora noch an der Hütte. Die Festrede schreibt die erste Besteigung Dora zu.']
 ],
 people:[
 [33,'Sepp','Bergführer','Er hat den Aufstieg trotz Sturmwarnung genehmigt. Fotos vom Wetter könnten ihn die Lizenz kosten.','Ich wollte nur ein Zimmer, aus dem ich den Hang sehen kann.'],
 [34,'Mira','Kletterin','Vor der Tour hatte sie unterschrieben, keine eigenen Gipfelfotos zu veröffentlichen. Nun droht eine Vertragsstrafe.','Ich muss nichts beweisen. Schaut euch doch den Film an.'],
 [35,'Nils','Fotograf','Für die Zeitung ist das Bild mehr wert, wenn es vorher nie öffentlich zu sehen war.','Den ersten Schlüssel habe ich schon beim Koffertragen abgegeben.'],
 [36,'Dora','Expeditionsleiterin','An ihrem Ehrenpreis hängt ein Werbevertrag für die nächste Saison.','Als ich oben war, sah ich Mira nirgendwo.']
 ],
 ending:'Die Frau unterhalb des Gipfels',
 resolution:[
 'Mira erreichte den Wintergipfel zuerst. Dora stand zu diesem Zeitpunkt noch vor der Hütte. Nils hielt beide im selben Bild fest. Erst unten erfuhr Dora, dass ausgerechnet dieses Foto zu ihrer Ehrung gezeigt werden sollte. Mit der Geschichte vom eigenen Triumph drohte auch ihr Werbevertrag zu platzen.',
 'Die Zimmer waren ursprünglich in der Reihenfolge Nils, Mira, Sepp und Dora vergeben worden. Beim Gepäcktransport tauschte Dora die 14 gegen Nils’ 11. Später überließ sie Sepp das Zimmer mit Aussicht. Mit seiner 13 ging sie in den Projektionsraum und zog das Dia aus dem Halter.',
 'Der Lochstreifen hielt die Nummer fest. Sepp hatte diesen Schlüssel bereits abgegeben, Nils hatte die 14 und Mira behielt durchgehend die 12. Dora hatte die Projektion verhindert. Doch Nils hatte bei den Skiern den winzigen Probedruck vergessen. Als das Licht im Saal wieder anging, bekam Mira den ersten Applaus.'
 ]
},
{
 id:'radio',title:'Mord auf Sendung',age:16,level:3,time:35,
 place:'Studio 4 · Radio Meridian',alt:'Nächtliches Rundfunkstudio mit Mikrofon, Mischpult, Telefon, Kopfhörern und Schallplatte.',
 teaser:'Der Senderchef stirbt während der Liveshow. Vier Stimmen liefern vier Alibis. Eines davon ist falsch.',
 story:"Das rote Licht über der Studiotür springt um 22 Uhr an. Radio Meridian feiert sein Jubiläum. Vier Stimmen, vier Hörstücke, achtzehn Minuten ohne Unterbrechung. Während im Saal noch applaudiert wird, findet eine Mitarbeiterin den Senderchef im Tonarchiv. Er wurde mit dem schweren Jubiläumspokal erschlagen.\n\nSängerin Luz, Sprecher Otto, Tontechniker Theo und Produzentin Ellen haben je einen eigenen Beitrag vorbereitet. Wer an der Reihe ist, geht allein in die Regie. Die anderen drei sitzen im Saal und sind dort lückenlos auf der Kameraaufnahme zu sehen. Bei jedem Wechsel kehrt die vorige Person pünktlich zurück. Außerhalb dieser vier Zeitfenster waren alle vier gemeinsam im Bild.\n\nDie Stimme jeder Person ist während ihres gesamten Stücks zu hören. Trotzdem hat eine von ihnen den Chef in ihrem eigenen Zeitfenster getötet. Sie hatte keine Hilfe. Das Archiv ist nur durch die Regie erreichbar.\n\nDie ursprüngliche Reihenfolge wurde vor der Sendung geändert. Denkt daran, dass die Person im Archiv auch rechtzeitig zur Übergabe zurück sein musste.",
 clues:[
 [12,69,'Telefon','Die Vermittlerin telefonierte mit dem Chef. Beim Abschied hörte sie einen Schlag und die Leitung war tot. Sie dachte, der Hörer sei auf die Gabel geknallt. Erst später ordnet die Spurensicherung das Geräusch auf dem Mitschnitt dem tödlichen Schlag zu. Das Zeitsignal markiert exakt 22.10 Uhr. Alle Uhren gehen gleich.'],
 [77,29,'Studiotür','Von der Regie braucht man selbst im Laufschritt mindestens zwei volle Minuten zum Archiv und ebenso lange zurück. Auf den Bildern der Saalkamera sind alle Übergaben pünktlich. Die Regie ist der einzige Zugang zum Archiv.'],
 [88,65,'Schallplatte','Die Aufkleber aller vier Stücke sind noch da. „Wind“ dauert vier Minuten, „Glas“ drei, „Flut“ sechs und „Nacht“ fünf. Die Stücke liefen ohne Pause und ohne Überlappung.'],
 [43,80,'Sendeplan','Auf dem Plan steht bei Otto „Wind oder Nacht“. Eine der beiden Zuordnungen stimmt. Sicher ist nur, dass „Nacht“ irgendwann nach „Wind“ lief. „Glas“ eröffnete die Sendung nicht. „Flut“ kam direkt nach „Glas“.'],
 [65,76,'Kopfhörer','Der bestätigte Ablauf der Saalkamera nennt die Namen nur in Paaren. Ellen trat vor Theo auf, Luz unmittelbar nach Theo. Otto war früher dran als Luz.'],
 [68,52,'Mischpult','Bei „Flut“ blieb der Mikrofonkanal stumm. Die komplette Stimme kam dort von einer vorab besprochenen Platte.'],
 [47,53,'Mikrofon','Am Mikrofon klebt roter Lippenstift. Luz hat vor der Sendung mit diesem Mikrofon geprobt. Das Atelierfoto der Probe zeigt die Spur schon um 19 Uhr.'],
 [22,42,'Schreibtischlampe','Unter der Lampe liegt ein unterschriebener Prüfbericht. Theo hat Honorare für erfundene Musiker auf sein eigenes Konto überwiesen. Der Chef hatte für 22.20 Uhr die Übergabe der Originalbelege im Archiv an die Polizei vereinbart.']
 ],
 hint:'Schreibe alle möglichen Programmfolgen mit ihren Zeitgrenzen auf. Streiche jede, bei der man nicht spätestens um 22.08 Uhr losgehen und frühestens um 22.12 Uhr zurück sein kann. Setze dann das Paar Theo und Luz ein.',
 questions:[
 ['Wie lief das Programm ab 22 Uhr?',['Wind · Nacht · Glas · Flut','Wind · Glas · Flut · Nacht','Glas · Flut · Wind · Nacht','Nacht · Wind · Glas · Flut'],1,'Glas und Flut bleiben zusammen. Wind kommt vor Nacht, Glas darf nicht beginnen. Nur mit dem Paar in der Mitte reicht die Zeit für beide Wege. Flut läuft von 22.07 bis 22.13 Uhr.'],
 ['Wer war für das Stück zur Tatzeit zuständig?',['Otto','Luz','Theo','Ellen'],2,'Theo und Luz folgen direkt aufeinander. Ellen muss vor Theo kommen, Otto vor Luz. Deshalb bleiben dem Paar nur die letzten beiden Plätze. Theo betreut das dritte Stück, Flut.'],
 ['Wie gelang das scheinbar lückenlose Alibi?',['Das Zeitsignal war verschoben','Jemand imitierte die Stimme live','Die Kamera zeigte eine Wiederholung','Die Stimme kam von einer Platte'],3,'Das Mikrofon war bei Flut stumm. Die Aufnahme lief sechs Minuten, genug Zeit für beide Wege und den Schlag im Archiv.']
 ],
 people:[
 [37,'Luz','Jazzsängerin','Der Senderchef wollte ihr altes Bühnenaufnahmen abkaufen und gegen ihren Willen neu vertonen.','Als ich in die Regie ging, war Theo gerade fertig.'],
 [38,'Otto','Sprecher','Seine Stimme soll aus dem Abendprogramm verschwinden. Er hat den Chef vor Publikum bedroht.','Meine Stimme erkennt man auch auf einer schlechten Platte.'],
 [39,'Theo','Tontechniker','Er verwaltet die Honorare der Studiomusiker. Am Morgen musste er dem Chef sämtliche Belege bringen.','Jedes Wort meines Stücks ist auf dem Mitschnitt. Wann hätte ich weggehen sollen?'],
 [40,'Ellen','Produzentin','Der Chef hatte ihr die Rechte an der Jubiläumsreihe entzogen. Sie wollte die Sendung platzen lassen.','Die Uhr war richtig. Aber hör genau hin, bevor du einer Stimme glaubst.']
 ],
 ending:'Sechs Minuten ohne Mikrofon',
 resolution:[
 'Der Senderchef hatte Theos Abrechnungen geprüft. Mehrere Musiker, die angeblich jede Woche im Studio spielten, existierten nur auf dem Papier. Um 22.20 Uhr wollte der Chef die Belege übergeben. Theo hatte seinen Beitrag vorsorglich auf Platte gesprochen.',
 'Otto begann um 22 Uhr mit „Wind“. Ellen übernahm um 22.04 Uhr mit „Glas“. Um 22.07 Uhr legte Theo „Flut“ auf und verließ die Regie. Er erreichte das Archiv kurz vor 22.10 Uhr. Während der Chef auflegte, erschlug ihn Theo mit dem Pokal. Er riss den Umschlag mit den Originalbelegen an sich und lief zurück. Den unterschriebenen Prüfbericht hatte der Chef bereits in der Regie hinterlegt. Um 22.13 Uhr übergab er wieder vor laufender Kamera an Luz, die „Nacht“ spielte.',
 'Die andere denkbare Reihenfolge hätte „Glas“ von 22.09 bis 22.12 Uhr platziert. Eine Minute bis zum Schlag reichte für den Hinweg nicht. In der wirklichen Reihenfolge waren Ellen und Otto vor dem Paar Theo und Luz an der Reihe. Otto konnte nur das erste Stück gehören. Alle drei anderen waren beim Schlag im Bild. Ausgerechnet die so deutliche Stimme im Radio führte zur stummen Mikrofonspur und damit zu Theos Trick.'
 ]
},
...premieres
]
