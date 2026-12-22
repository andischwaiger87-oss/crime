import {collection} from './collection.js'
// Portrait index, name, role, background and testimony. The last two
// strings in each file are shown only after a verdict has been submitted.
export const files={
 ...Object.fromEntries(collection.map(c=>[c.id,{people:c.people,ending:c.ending,story:c.resolution}])),
 bakery:{
  people:[
   [0,'Mia','Rosas Nichte','Sie hat ihrer besten Freundin das erste Stück versprochen.','Ich habe nur die Erdbeeren ausgesucht. Fragt am Markt nach!'],
   [1,'Ben','Lieferhelfer','Er soll für eine Hochzeit eine Torte abholen. Die beiden Bestellungen sehen fast gleich aus.','Ich habe heute nur den Brotkorb getragen. Da hatte die Uhr schon geschlagen.'],
   [2,'Opa Theo','Bäcker im Ruhestand','Er hält nichts von der neuen Kuchentheke am sonnigen Fenster. Gestern ist dort schon ein Eis geschmolzen.','Bei dem Wetter muss man auf Sahne gut aufpassen.']
  ],
  ending:'Der Stern auf der Tortenplatte',
  story:[
   'Kurz nach drei fiel die Sonne auf die Erdbeertorte. Theo wollte die Sahne retten. Im Kühlschrank war kein Platz mehr. Also hob er die Torte samt Pappscheibe in die rosa Schachtel und stellte sie auf den schattigen Stuhl. Dabei riss ein Stück vom blauen Stern ab.',
   'Theo schrieb schnell ins Rezeptbuch, wo Rosa beim Backen immer nachsieht. Doch Rosa schaute um Viertel nach drei zuerst durchs Fenster und schlug Alarm. Zu diesem Zeitpunkt half Mia noch am Obststand. Ben war mit seinem Vater unterwegs. Keines der beiden Kinder konnte die Torte fortgetragen haben.',
   'Als ihr den Deckel hebt, erkennt Rosa den eingerissenen Stern sofort. Theo kommt mit einem Sonnenschirm zurück, gerade rechtzeitig für das erste Stück.'
  ]
 },
 light:{
  people:[
   [3,'Nele','Hafenmeisterin','Der Händler der grünen Tanne ist ihr Bruder. Eine Strafe könnte den Familienbetrieb ruinieren.','Ich habe den Kutter heute selbst im Dock gesehen. Er konnte unmöglich draußen sein.'],
   [4,'Tom','Funkwart','Er hat hohe Spielschulden. Zeugen sahen ihn gestern mit einem Händler verhandeln.','Schaut auf den alten Dienstplan. Da steht mein Name an der Mole.'],
   [5,'Jule','Bootsbauerin','Sie braucht dringend Ersatzteile aus Übersee. Der Zoll hat ihre letzte Lieferung beschlagnahmt.','Ich habe die Schicht getauscht. Die Aufsicht weiß Bescheid.']
  ],
  ending:'Sechs Minuten für die Tanne',
  story:[
   'Ein Händler suchte eine freie Einfahrt für seine unverzollten Waren. Tom ließ sich gegen die Hälfte des Gewinns darauf ein. Das Geld hätte seine Schulden getilgt. Vom Turm aus konnte er beide Buchten einsehen und den richtigen Moment abpassen. Er tauschte mit Jule. Dass die Aufsicht den Tausch schon bestätigt hatte, erfuhr er erst später.',
   'Um 18 Uhr gab er sich als Besatzung der Möwe aus. Er kannte den Kutter von seiner üblichen Abendfahrt. Dass der Kutter inzwischen im Dock lag, wusste er nicht. Die Retter liefen aus, noch bevor die Hafenmeisterin die Meldung prüfen konnte. Zwei Minuten später fuhren sie zur Westklippe. Um 18.06 Uhr nutzte die grüne Tanne die Lücke im Osten.',
   'Tom verwies auf den alten Plan. Er rechnete damit, dass die kurze Kennung im Sturm unterging. Die neue Aufzeichnung verrät aber den Turm. Jule saß nach dem bestätigten Tausch allein an der Mole, Nele im Hafen. Beide hätten eine andere Kennung hinterlassen. Die Abmachung im Ölzeug erklärt, warum das falsche Signal ausgerechnet nach Westen führte.'
  ]
 },
 train:{
  people:[
   [6,'Ida Winter','Agentin','Kern wollte ihren Vertrag kündigen. Er hatte verdächtige Posten in seinen Abrechnungen entdeckt.','Er war wütend. Aber als ich ging, wollte er gerade eine Probe aufnehmen.'],
   [7,'Leo Brand','Geiger','Er verlor die Solopartie an Kern. Gerüchte über ein gekauftes Vorspiel könnten ihn endgültig aus dem Orchester drängen.','Er saß mit geschlossenen Augen da. Ich dachte, er schläft. Ich habe ein paar Minuten gewartet. Als er auf mein Rütteln nicht reagierte, rief ich den Schaffner.'],
   [8,'Ruth Seidel','Kritikerin','Mehrere Musiker berichten, sie verlange Geld für gute Besprechungen. Kern hatte die Belege gesammelt.','Wir sprachen über die Zeitung. Er lebte, als ich ging.']
  ],
  ending:'Das Siegel der drei Berge',
  story:[
   'Kern wollte am nächsten Morgen offenlegen, dass Ruth Musiker für gute Kritiken zahlen ließ. Auch Ida fürchtete Ärger wegen der Abrechnungen. Sie verließ das Abteil aber nach Bahnhofszeit schon um 18.11 Uhr.',
   'Die Kellnerin liefert den Schlüssel zu den nummerierten Besuchen. Ida saß auf Platz 12, Ruth auf 21 und Leo zwölf Plätze höher auf 33. Um 18.13 Uhr trat also Ruth ein. Sie versuchte, Kern von der Veröffentlichung abzubringen. Der laufende Probenrekorder fing ihre letzten Worte vor dem Schlag ein. Um 18.15 Uhr traf sie Kern mit dem bronzenen Stempel an der Brust. Das Bergwappen prägte sich in seine Taschenuhr. Um 18.17 Uhr ging Ruth.',
   'Die Drohung in Leos Handschrift war echt. Leo trat erst um 18.19 Uhr ein und hielt Kern für eingeschlafen. Nach sieben Minuten rief er den Schaffner. Dessen Uhr zeigte da 18.23 Uhr, die Bahnhofsuhr 18.26 Uhr. Ruths Behauptung, Kern habe beim Abschied gelebt, scheitert an der Zeitrechnung. Die scheinbar späte Aufnahme um 18.22 Uhr lag auf der Uhr des Schaffners zehn Minuten früher und damit mitten in ihrem Besuch.'
  ]
 },
 villa:{
  people:[
   [9,'Livia Falk','Nichte der Baronin','Sie betrachtet das Erbstück als ihr Eigentum. Beim Abendessen erfuhr sie, dass es versteigert werden soll.','Ich wollte meine Tante umstimmen. Als ich ging, war die Scheibe noch ganz.'],
   [10,'Bruno Kern','Kunsthändler','Er hat einem Kunden genau dieses Collier angeboten, obwohl ihm die Baronin den Verkauf untersagte.','Das Etui war leer, die Scheibe kaputt. Ich bat meinen Bruder am Telefon, den Käufer zu vertrösten. Ich hatte Angst, man würde mir den Diebstahl anhängen. Deshalb schwieg ich.'],
   [11,'Vera Lind','Gesellschafterin','Sie schuldet einem Geldgeber 4.000 Kronen. Morgen läuft die Frist ab. Auch sie kannte den Wert des Schmuckstücks.','Ich hörte Schritte auf der Terrasse. Bestimmt kam jemand aus dem Garten.']
  ],
  ending:'Der Rückweg',
  story:[
   'Vor dem Ball versprach Vera einem Pfandhaus ein Collier, das ihr nicht gehörte. Sie brauchte bis zum nächsten Tag 4.000 Kronen. Als die Baronin nach der Präsentation das Etui zurückließ, bot sich Vera die Gelegenheit. Um 21.07 Uhr betrat sie den Westflügel.',
   'Livia wollte das Erbstück in der Familie halten. Als sie um 21.08 Uhr ging, lag es noch im Etui. Zwei Minuten später nahm Vera das Collier. Die Druckplatte vermerkte 21.14 Uhr nach der vorgehenden Standuhr. Vera wollte den Schmuck im Garten verstecken, bevor sie wieder an der Wache vorbei musste. Mit trockenen Schuhen ging sie hinaus. Gleich hinter der Hecke versperrte ihr das sonst offene Gitter den Weg. Sie kehrte um. Erst jetzt hinterließen ihre regennassen Sohlen eine Spur ins Zimmer.',
   'Auf dem Teppich bemerkte Vera die nasse Spur. Im Ballsaal setzte der nächste Tanz ein. Die Musik würde das Klirren übertönen. Wenn die Wache zuerst im Garten suchte, könnte sie das Collier noch aus dem Haus schaffen. Vom Zimmer aus schlug sie ein Loch in die Scheibe des geschlossenen Türflügels. Es sollte aussehen, als hätte jemand von draußen den Griff durch das Loch erreicht. Den anderen Flügel ließ sie offen. Bis zur Wache an der Flurtür waren es nur ein paar Schritte. Um 21.12 Uhr passierte sie den Posten mit dem Collier in der Tasche. Bruno kam erst eine Minute später zum Telefonieren. Er schlug keinen Alarm. Jeder hätte ihn gefragt, warum er schon einen Käufer für das Collier hatte. Mit ihrer Aussage lenkte Vera den Verdacht auf einen Fremden im Garten. Doch der Schlag kam von innen, und das Gitter war zu. Die Schritte auf der Terrasse waren ihre eigenen.'
  ]
 },
 opera:{
  people:[
   [12,'Pia Bell','Sopranistin','Die letzte Arie liegt über ihrer sicheren Stimmlage. Sie bat zweimal um eine Kürzung.','Meine Aussage steht auf der Rückseite meines Porträts.'],
   [13,'Oskar Rot','Regisseur','Das neue Finale ersetzt seine eigene Inszenierung. Bei einem Abbruch müsste das Haus auf seine alte Fassung zurückgreifen.','Meine Aussage liegt beim Zylinder.'],
   [14,'Eva Dorn','Tänzerin','Im neuen Schluss fällt ihr großes Solo weg. Die Presse hat sich für heute angekündigt.','Meine Aussage findet ihr bei der Maske.']
  ],
  ending:'Eine Premiere mit falschem Schluss',
  story:[
   'Mit dem neuen Finale verlor Oskar den Teil des Abends, der seinen Namen getragen hätte. Kurz vor dem ersten Auftritt nahm er die goldene Schere, schnitt die letzten Seiten heraus und schob sie in ein Kostümpaket im Fach HUT. Ohne spielbares Finale hätte die Oper seine alte Fassung gebraucht.',
   'Oskar wollte die Noten nach der Premiere zurücklegen und alles wie eine Verwechslung aussehen lassen. Für die Abholung des Pakets aus dem Lager brauchte er einen Schein mit dem Fachcode. Er nahm ihn mit und übersah den Durchdruck auf der Partitur. Die Zahlen führten über Harfe, Umhang und Trommel wieder zu den Noten.',
   'Der rote Bandrest stammte von Evas Rosen. Sie hatte die Schere schon vor der Generalprobe benutzt. Pia und Eva hätten beide von der Kürzung profitiert. Ihre Aussagen über Pia schließen einander aber aus. Damit ist die einzige wahre Aussage bereits vergeben und Oskars Leugnen muss falsch sein. Da er allein handelte, war Pia ehrlich und Eva lag mit ihrem Vorwurf daneben. Die Inspizientin bringt die Seiten in den Graben. Der Vorhang kann aufgehen.'
  ]
 },
 museum:{
  people:[
   [15,'Sami Noor','Kunststudent','Er will gegen den Verkauf des Steins protestieren. Gestern rief er dazu auf, das Stück verschwinden zu lassen.','In meiner Kiste sind nur Sachen für die Galerie.'],
   [16,'Ida Blau','Restauratorin','Ein Sammler in Übersee hat ihr für den echten Stein genug Geld für ein eigenes Atelier geboten.','Meine Kiste war leicht. Ich musste unterwegs nur das Polster richten.'],
   [17,'Luis Berger','Spediteur','Seine Firma braucht Geld. Er ist der Einzige, der den Lieferweg aller drei Wagen auswendig kennt.','Mein Paket war von Anfang an das schwerste. Wiegt es ruhig nach.']
  ],
  ending:'Ein Stein auf Reisen',
  story:[
   'Ein Sammler in Übersee bot Ida die Aussicht auf ein eigenes Atelier. Nachdem alle drei Kisten gewogen waren, nahm sie den Diamanten samt Fassung aus der Vitrine. Beim vermeintlichen Richten des Polsters schob sie ihn in ihre gelbe Kiste. Diese war für den Hafen bestimmt.',
   'Luis hatte zwar die schwerste Fracht, doch seine blaue Kiste wog beide Male 2.100 Gramm. Samis Protestplakat am Fenster sah verdächtig aus. Die Splitter waren aber altes Fensterglas und seine rote Kiste blieb unverändert. Nur Gelb wurde um genau 180 Gramm schwerer. Der Schlüsselzettel weist die anfangs leichteste Kiste Ida zu. Die Kamera schließt einen Tausch durch die anderen aus.',
   'Am Tor öffnet ihr den Wagen zum Hafen. Unter dem Polster funkelt der Stein noch in seiner goldenen Fassung.'
  ]
 },
 stars:{
  people:[
   [18,'Alma Stern','Direktorin','Der nächste Fund könnte die Schließung ihrer Sternwarte verhindern. Ihr Name steht auf dem Antrag für neue Fördergelder.','Ich war erst nach der Aufnahme der Galaxie an der Reihe.'],
   [19,'Berta Yu','Doktorandin','Für ihre Bewerbung fehlt ihr eine eigene Entdeckung. Sie führte die Schlüsselliste.','Erik war zwei Schichten nach mir dran.'],
   [20,'Ciro Vidal','Gastforscher','Sein Stipendium läuft aus. Die Prämie für den Fund würde ein weiteres Jahr Forschung bezahlen.','Ich löste die Person mit dem Sternhaufen ab.'],
   [21,'Erik Frost','Assistent','Nach drei vergeblichen Jahren versprach er der Akademie einen Erfolg. Sonst verliert er seine Stelle.','Der Eintrag im Journal sollte genügen. Die Walze zeigt ohnehin eine andere Zeit.']
  ],
  ending:'Fünf Minuten nach zehn',
  story:[
   'Berta begann um 21 Uhr mit dem Sternhaufen. Um 22 Uhr übernahm Ciro. Fünf Minuten später musste er die Nachführung korrigieren. Die voreilende Messwalze schrieb diesen entscheidenden Ausschlag um 22.20 Uhr auf. Auf Ciros Platte war der Komet.',
   'Erik übernahm um 23 Uhr und fotografierte die Spiralgalaxie. Alma schloss die Nacht um 0 Uhr mit dem Mond ab. Erik erkannte Ciros Fund beim Entwickeln der Platten. Aus Angst um seine Stelle änderte er im Journal die Zeit des Kometen auf 23 Uhr. Ein Klecks verdeckte den konkurrierenden Eintrag der Galaxie. Erik schickte der Akademie nur einen Ausschnitt der Seite. Er hoffte, seine Stelle zu sichern, bevor jemand die Messwalze prüfte.',
   'Auch ohne Namen im Journal ist die Zuordnung eindeutig. Die Galaxie folgt auf den Kometen. Nach dem Sternhaufen muss noch Ciros Schicht liegen, also scheidet Mitternacht für den Sternhaufen aus. Damit steht Ciro um 22 Uhr fest. Nur 21 und 23 Uhr erlauben noch den Abstand von zwei Stunden zwischen Berta und Erik. Alma bleibt Mitternacht. Der falsche Eintrag begünstigt allein Erik, die Entdeckung gehört Ciro.'
  ]
 }
}
