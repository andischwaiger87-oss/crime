import {cases,levels} from './cases.js'
import {files} from './dossiers.js'

export const rules = [
 ['Fall aussuchen','Spiele allein oder gemeinsam an einem Gerät. Der Altersfilter zeigt alle Fälle bis zum gewählten Alter. Die Zeitangabe ist eine Orientierung, es gibt kein Zeitlimit.'],
 ['Ermitteln','Lies die Fallakte, vergleiche die Personen und sieh dir die drei Fragen an. Wähle eine Nummer im Bild oder eine Karte darunter. Erst „Hinweis aufdecken“ zählt. Bereits gelesene Hinweise, Notizen und Tipps sind kostenlos.'],
 ['Vollbild und Ton','Mit „Vollbild“ blendest du das Hauptmenü aus. Über „Bildvollbild“ oder direkt über das Bild kannst du den Tatort vergrößern. Du kannst die Nummern ausblenden, mit zwei Fingern zoomen und den Ausschnitt verschieben. Über „Anhören“ kannst du die Texte abspielen, pausieren und fortsetzen. Die Toneffekte lassen sich unabhängig davon ein- und ausschalten.'],
 ['Fall lösen','Wähle zu jeder Frage eine Antwort und gib deine Lösung ab. Danach erfährst du den vollständigen Hergang und die Begründungen.'],
 ['Wertung','Eine richtige Antwort bringt 4 Punkte, zwei bringen 7 und drei bringen 10. Für den siebten und achten Hinweis wird je ein Punkt abgezogen. Die Wertung fällt nie unter null. Fortschritt, Bestwerte und Notizen werden nur in diesem Browser gespeichert.']
]

// One source for the generator and the optional device voice.
// The timeline options contain the solution, so read only the unsorted items.
export const scripts = {
 rules: 'Casewright. Spielregeln. '+rules.map(([heading,p])=>heading+'. '+p).join(' '),
 archive: 'Das Fallarchiv. '+cases.map(c=>[c.title,levels[c.level],'Ab '+c.age+' Jahren',c.time+' Minuten',c.teaser].join('. ')).join(' ')
}
for(const c of cases){
 const d=files[c.id]
 const add=(part,text)=>{scripts[c.id+'-'+part]=text}
 add('scene',c.title+'. '+c.place+'. '+c.story)
 add('hint','Ein kleiner Tipp. '+c.hint)
 add('map',c.alt+' '+c.clues.map((a,i)=>'Spur '+(i+1)+'. '+a[2]+'.').join(' '))
 c.clues.forEach(([, ,name,p],i)=>add('clue'+i,name+'. '+p))
 d.people.forEach(([,name,role,p,quote],i)=>add('person'+i,name+', '+role+'. '+p+' „'+quote+'“'))
 add('questions',c.questions.map(([q],i)=>'Frage '+(i+1)+'. '+q).join(' '))
 c.questions.forEach(([q,options,,,timeline],i)=>{
  const choices=timeline
   ? 'Ordne die Schichten um 21, 22, 23 und 0 Uhr zu. '+(timeline.culprit?'Nenne außerdem die Person, die gefälscht hat. ':'')+timeline.items.join('. ')
   : options.join('. ')
  add('quiz'+i,'Frage '+(i+1)+'. '+q+' '+choices+'.')
 })
 add('ending',d.ending+'. '+d.story.join(' '))
 add('answers',c.questions.map(([q,options,key,why])=>q+' '+options[key].replaceAll(' · ', ', ')+'. '+why).join(' '))
}
