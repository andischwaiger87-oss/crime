import {musicControls,selectMusic} from './music.js'
import {imageTools,closeImage} from './viewer.js'
import {player,listen,silence} from './player.js'
import {rules} from './narration.js'
import {fullscreenButton,toggleFullscreen,leaveFullscreen} from './fullscreen.js'
import {cases,levels} from './cases.js'
import {icon} from './icons.js'
import {fresh,load,save,score,isRight,describe} from './state.js'
import {files} from './dossiers.js'
const $=q=>document.querySelector(q)
const main=$('main'), dialog=$('dialog'), state=load()
const lookup=id=>cases.find(c=>c.id===id)
const num=i=>String(i).padStart(2,'0')
const caseNo=c=>num(cases.indexOf(c)+1)
const featured=['villa','salzburg','fort','market','area']
let slide=0, age='', level='', page='', file, game, tab='scene', audio
const hear=part=>player(file.id+'-'+part)
function chime(done=false){
  if(!state.sound || !window.AudioContext) return
  audio ||= new AudioContext()
  audio.resume()
  ;(done?[392,494,587,784]:[523,659]).forEach((freq,i)=>{
    const o=audio.createOscillator(), gain=audio.createGain(), t=audio.currentTime+i*.095
    o.frequency.value=freq
    gain.gain.setValueAtTime(.055,t)
    gain.gain.exponentialRampToValueAtTime(.0001,t+.4)
    o.connect(gain).connect(audio.destination)
    o.start(t); o.stop(t+.42)
  })
}
function round(action,name,label,attr='',solid=false){
  return `<button class="round" data-act="${action}" aria-label="${label}" title="${label}" ${attr}>${icon(name,20,solid)}</button>`
}
function header(){
  $('header').innerHTML=`<div class="wrap bar">
    <a class="brand" href="#archiv"><img src="seal.webp" width="44" height="44" alt="">Casewright</a>
    <nav aria-label="Hauptmenü">${[['archiv','folder','Fallarchiv'],['merkliste','save','Merkliste'],['bilanz','trophy','Statistik']].map(([href,i,label])=>
    `<a href="#${href}" ${page===href?'aria-current="page"':''}>${icon(i)}${label}</a>`).join('')}</nav>
    <div class="tools"><button data-act="help">${icon('book')}Spielregeln</button><i></i>
    ${round('sound',state.sound?'sound':'mute',`Toneffekte ${state.sound?'ausschalten':'einschalten'}`,`aria-pressed="${state.sound}"`)}</div></div>`
}
function bookmark(c){
  let active=state.bookmarks.includes(c.id)
  return round('bookmark','save',active?'Von Merkliste entfernen':'Fall merken',`data-id="${c.id}" aria-pressed="${active}"`,active)
}
function difficulty(c){
  return `<span class="difficulty d${c.level}"><span class="bars">${[0,1,2,3].map(i=>`<i style="height:${6+i*3}px;opacity:${c.level>=i?1:.32}"></i>`).join('')}</span>${levels[c.level]}</span>`
}
function meta(c,full=true){
  return `<div class="meta">${full?difficulty(c):''}<span>${icon('clock',17)}${c.time} Min.</span><span>${icon('age',18)}Ab ${c.age} Jahren</span></div>`
}
function progress(c){
  const g=state.games[c.id]
  if(!g)return 'Fall starten'
  return g.finished?'Zur Auswertung':'Weiterspielen'
}
function hero(){
  const c=lookup(featured[slide])
  return `<section class="hero ${c.id}" aria-label="Empfohlene Fälle">
    <img class="cover" src="art/${c.id}-cover.webp" alt="" fetchpriority="high">
    <div class="intro" aria-live="polite">
      <div class="kicker">${icon('star',17,true)} Empfohlener Fall</div>
      <h1>${c.title}</h1>
      ${meta(c)}
      <p>${c.teaser}</p>
      <div class="actions"><a class="primary" href="#fall/${c.id}">${progress(c)} ${icon('arrow',21)}</a>${bookmark(c)}</div>
    </div>
    <div class="carousel">${round('prev','prev','Vorherige Empfehlung')}
      <span>${featured.map((id,i)=>`<button data-act="slide" data-i="${i}" aria-label="${lookup(id).title}" aria-pressed="${i===slide}"></button>`).join('')}</span>
      ${round('next','next','Nächste Empfehlung')}</div>
    </section>`
}
function card(c){
  const g=state.games[c.id]
  return `<article class="card">
    <div class="art"><img src="art/${c.id}-cover.webp" alt="" loading="lazy">${difficulty(c)}</div>
    ${bookmark(c)}
    <div class="info"><h3><a href="#fall/${c.id}">${c.title}</a></h3>${meta(c,false)}
    ${g?`<small>${g.finished?`${icon('check',16)} Abgeschlossen · ${score(c,g).points}/10 Punkte`:`In Arbeit · ${g.seen.length} von 8 Hinweisen`}</small>`:''}</div>
  </article>`
}
function filter(key,label,items,value,symbol){
 return `<label class="filter">${icon(symbol,18)}<select aria-label="${label}" data-filter="${key}"><option value="">${label}</option>${items.map(([v,t])=>`<option value="${v}" ${value===String(v)?'selected':''}>${t}</option>`).join('')}</select>${icon('down',17)}</label>`
}
function refreshList(){
  $('.shelf').outerHTML=list()
  if($('.hero')){
    $('.hero').hidden=Boolean(age||level)
    if($('.heading').getBoundingClientRect().top<0) $('.heading').scrollIntoView()
  }
}
function list(){
 const saved=page==='merkliste'
 const all=cases.filter(c=>!saved||state.bookmarks.includes(c.id))
 const matches=all.filter(c=>(!age||c.age<=Number(age))&&(level===''||c.level===Number(level)))
 return `<section class="shelf"><div class="row heading">
   <h2>${saved?'Merkliste':'Alle Fälle'} <span class="count">${matches.length}</span></h2>
   <div class="filters">
   ${filter('age','Alle Altersstufen',[8,10,12,14,16].map(x=>[x,`Für ${x}-Jährige`]),age,'age')}
   ${filter('level','Schwierigkeit',levels.map((x,i)=>[i,x]),level,'filter')}
   </div></div>
   ${matches.length?`<div class="grid">${matches.map(card).join('')}</div>`:
    `<div class="empty">${icon(all.length?'search':'save',30)}<h3>${all.length?'Keine passenden Fälle':'Noch keine Fälle gemerkt'}</h3>
    ${all.length?'<button class="secondary" data-act="clear">Filter zurücksetzen</button>':'<p>Speichere interessante Fälle über das Lesezeichen.</p><a class="secondary" href="#archiv">Zum Fallarchiv</a>'}</div>`}</section>`
}
function stats(){
 const completed=cases.filter(c=>c.id in state.best)
 const total=completed.reduce((sum,c)=>sum+state.best[c.id],0)
 return `<section class="shelf stats"><h1>Deine Statistik</h1>
 <div class="summary">${icon('trophy',40)}<div><b>${completed.length} von ${cases.length}</b> Fällen abgeschlossen</div><div><b>${total} von ${cases.length*10}</b> Bestpunkten</div></div>
 ${cases.map(c=>`<a class="stat" href="#fall/${c.id}"><img src="art/${c.id}-cover.webp" alt=""><div><h3>${c.title}</h3><small>${progress(c)}</small></div><b>${c.id in state.best?state.best[c.id]+' / 10':'–'}</b>${icon('next')}</a>`).join('')}
 <p>Die beste Wertung pro Fall zählt. Deine Daten bleiben in diesem Browser.</p></section>`
}
function render(){
  closeImage()
  silence()
  dialog.close()
  const [route,id]=location.hash.slice(1).split('/')
  file=route==='fall'?lookup(id):null
  page=file?'fall':['merkliste','bilanz'].includes(route)?route:'archiv'
  selectMusic(file?.id)
  if(!file)leaveFullscreen()
  age=level='';tab='scene'
  header()
  main.className='wrap'
  document.title=(file?.title||({archiv:'Fallarchiv',merkliste:'Merkliste',bilanz:'Statistik'})[page])+' · Casewright'
  if(file){
    game=state.games[id] ||= fresh()
    save(state)
    board()
  } else main.innerHTML=page==='bilanz'?stats():(page==='archiv'?hero():'')+list()
  window.scrollTo(0,0)
}


function face(n){
  const sheet=n>=41?3:2
  if(sheet===3)n-=16
  if(n>=25){
   n-=25
   return `<span class="face second sheet${sheet}" style="background-position:${n%4*100/3}% ${Math.floor(n/4)*100/3}%"></span>`
  }
  return `<span class="face" style="background-position:${n%5*25}% ${Math.floor(n/5)*25}%"></span>`
}
function zoom(x,y){
  return `background-image:url(art/${file.id}.webp);background-position:${Math.max(0,Math.min(100,(x-12.5)/.75))}% ${Math.max(0,Math.min(100,(y-12.5)/.75))}%`
}
function sectionHead(){
  return `<div class="row crumbs"><a href="#archiv">${icon('back',18)} Fallarchiv</a>
    <div>${fullscreenButton()}<button data-act="notes" aria-label="Notizen">${icon('notes',18)}<span>Notizen</span></button>${bookmark(file)}</div></div>
    <div class="label">Fall ${caseNo(file)} · ${file.place}</div><div class="caseTitle"><h1>${file.title}</h1>${musicControls()}</div>`
}
function board(){
  silence()
  if(game.finished){result();return}
  const {id,story,clues,alt}=file
  main.innerHTML=`<section class="board">${sectionHead()}
    <div class="investigation"><div class="evidence">
      ${imageTools()}<div class="scene" id="scene">
        <img src="art/${id}.webp" alt="${alt}">
        ${clues.map(([x,y,name],i)=>`<button aria-label="${name}${game.seen.includes(i)?', untersucht':''}" title="${name}" class="pin ${game.seen.includes(i)?'seen':''}" style="top:${y}%;left:${x}%" data-act="clue" data-i="${i}">${game.seen.includes(i)?icon('check',16):i+1}</button>`).join('')}
      </div>
      <div class="row evidencehead"><h2>Hinweise <span class="count">${game.seen.length} / 8</span></h2>
      <button data-act="hint">${icon('bulb',18)} Tipp</button></div>
      <p class="muted">${game.seen.length<6?'Sechs Hinweise sind frei. Jeder weitere kostet einen Punkt.':game.seen.length===6?'Jeder neue Hinweis kostet jetzt einen Punkt.':'Punktabzug für zusätzliche Hinweise: −'+(game.seen.length-6)} Erneutes Lesen ist frei.</p>
      ${hear('map')}<div class="clues">${clues.map(([x,y,name],i)=>`<button data-act="clue" data-i="${i}" class="${game.seen.includes(i)?'read':''}">
        <span class="crop" style="${zoom(x,y)}"><b>${game.seen.includes(i)?icon('check',15):i+1}</b></span>${name}</button>`).join('')}</div>
    </div>
    <aside><div class="tabs">${[['scene','Fallakte'],['people','Personen'],['quiz','Fragen']].map(([t,l])=>`<button data-act="tab" data-tab="${t}" aria-pressed="${t===tab}">${l}</button>`).join('')}</div>
      <div class="panel">${tab==='scene'?`<div class="reading">${hear('scene')}<a href="#scene" data-act="jump">Zum Tatort ${icon('down',16)}</a></div>
        <div class="brief">${story.split('\n\n').map(p=>`<p>${p}</p>`).join('')}</div>
        <button class="faces" data-act="tab" data-tab="people"><span>${files[id].people.map(([n])=>face(n)).join('')}</span>${files[id].people.length} Verdächtige ${icon('next',16)}</button>`:
        tab==='people'?`<div class="people">${files[id].people.map(([n,name,role,background,quote],i)=>`<details><summary>${face(n)}<span>${name}<small>${role}</small></span>${icon('down',16)}</summary>${hear('person'+i)}<p>${background}</p><blockquote>„${quote}“</blockquote></details>`).join('')}</div>`:
        `${hear('questions')}<ol>${file.questions.map(([q])=>`<li>${q}</li>`).join('')}</ol>`}</div>
      <button class="primary wide" data-act="solve">Fall lösen ${icon('arrow')}</button>
    </aside></div>
    <div class="mobileEnd"><button class="secondary" data-act="notes">${icon("notes",18)} Notizen</button><button class="primary" data-act="solve">Fall lösen ${icon("arrow",18)}</button></div>
    <button class="restart" data-act="reset">${icon('reset',16)} Neu beginnen</button>
    </section>`
}
function modal(title,body,cls=''){
  silence()
  dialog.className=cls
  dialog.innerHTML=`<div class="modalbody">${round('close','close','Schließen')}<h2 id="modalHeading">${title}</h2>${body}</div>`
  if(!dialog.open)dialog.showModal()
  dialog.scrollTop=0
}
function showClue(i){
 const [x,y,title,body]=file.clues[i]
 if(!game.seen.includes(i)){
   modal(title,`<div class="detail" style="${zoom(x,y)}"></div>
   <p>${game.seen.length<6?`Du hast noch ${6-game.seen.length} freie Hinweise.`:'Dieser zusätzliche Hinweis kostet einen Punkt.'}</p>
   <button class="primary wide" data-act="reveal" data-i="${i}">${icon('search')} Hinweis aufdecken</button>`,'evidenceModal')
 }else modal(title,`<div class="detail" style="${zoom(x,y)}"></div>${hear('clue'+i)}<p>${body}</p><button class="secondary wide" data-act="close">Zurück zum Fall</button>`,'evidenceModal')
}
function fields([q,options,,,timeline],i){
 const draft=game.answers[i]
 let inputs
 if(timeline){
   const times=['21 Uhr','22 Uhr','23 Uhr','0 Uhr']
   if(timeline.culprit)times.push('Fälschung durch')
   inputs=times.map((label,j)=>`<label class="slot">${label}
    <select name="q${i}" data-slot="${j}" aria-label="${q} – ${label}" required>
     <option value="">Auswählen</option>
     ${timeline.items.map(item=>`<option ${draft?.[j]===item?'selected':''}>${item}</option>`).join('')}
    </select></label>`).join('')
 } else {
  inputs=options.map((opt,j)=>`<label><input type="radio" name="q${i}" value="${j}" required ${draft===j?'checked':''}>${opt}</label>`).join('')
 }
 return `<fieldset><legend>${i+1}. ${q}</legend>${hear('quiz'+i)}${inputs}</fieldset>`
}
function validateTimeline(fieldset){
   const slots=[...fieldset.querySelectorAll('select')].slice(0,4)
   for(const slot of slots){
     const conflict=slot.value && slots.some(other=>other!==slot&&other.value===slot.value)
     slot.setCustomValidity(conflict?'Jeder Eintrag darf nur einmal im Zeitplan stehen.':'')
   }
}
function solve(){
  modal('Deine Lösung',`<p>Du kannst deine Auswahl bis zur Abgabe ändern. Danach erfährst du den gesamten Hergang.</p>
    <form>${file.questions.map(fields).join('')}
    <button class="primary wide">Lösung abgeben ${icon('arrow')}</button></form>`,'quiz')
  dialog.querySelectorAll('fieldset').forEach(validateTimeline)
}
function result(){
 const {correct,cost,points}=score(file,game), d=files[file.id]
 main.innerHTML=`<section class="board outcome">${sectionHead()}
 <div class="summary">${icon('trophy',42)}<div><h2>${correct===3?'Fall gelöst!':'Fall abgeschlossen'}</h2>${correct} von 3 Antworten richtig · ${game.seen.length} Hinweise · ${cost} ${cost===1?'Punkt':'Punkte'} Abzug</div><strong>${points} / 10</strong></div>
 <div class="resolution">
 <article><img src="art/${file.id}.webp" alt="${file.alt}"><div class="label">Die Auflösung</div><h2>${d.ending}</h2>${hear('ending')}${d.story.map(p=>`<p>${p}</p>`).join('')}</article>
 <div><h2>Deine Antworten</h2>${hear('answers')}${file.questions.map(([q,options,key,why],i)=>`<div class="answer"><h3>${q}</h3>
 ${!isRight(file.questions[i],game.answers[i])?`<b class="wrong">${icon('close',17)}${describe(file.questions[i],game.answers[i])}</b>`:''}
 <b>${icon('check',18)}${options[key]}</b><p>${why}</p></div>`).join('')}
 <a class="primary wide" href="#archiv">Weitere Fälle ${icon('arrow')}</a>
 <button class="restart" data-act="reset">${icon('reset',16)} Noch einmal spielen</button></div></div></section>`
}
function help(){
 modal('Spielregeln',`${player('rules')}${rules.map(([name,body])=>`<h3>${name}</h3><p>${body}</p>`).join('')}
 <h3>Fallarchiv</h3>${player('archive')}<button class="primary wide" data-act="close">Verstanden</button>`)
}
dialog.addEventListener('close',()=>{if(!dialog.open)silence()})
document.addEventListener('click',e=>{
 // Start inside the link gesture to satisfy mobile autoplay policies.
 const link=e.target.closest('a[href^="#fall/"]')
 if(link&&!e.defaultPrevented&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){
   const next=lookup(link.hash.slice(6))
   if(next)selectMusic(next.id,true)
 }
 const button=e.target.closest('[data-act]')
 if(!button)return
 const {act,id,i,tab:nextTab}=button.dataset
 switch(act){
 case 'listen':listen(button);break
 case 'stop':silence();break
 case 'fullscreen':toggleFullscreen();break
 case 'jump':e.preventDefault();$('.scene').scrollIntoView({block:'start'});$('.pictureTools [data-view=open]').focus({preventScroll:true});break
 case 'bookmark':{
   state.bookmarks=state.bookmarks.includes(id)?state.bookmarks.filter(v=>v!==id):[...state.bookmarks,id]
   save(state)
   if(page==='merkliste') $('.shelf').outerHTML=list()
   else {
    document.querySelectorAll('[data-id="'+id+'"]').forEach(b=>b.outerHTML=bookmark(lookup(id)))
    if(!e.detail)document.querySelector('[data-id="'+id+'"]')?.focus({preventScroll:true})
   }
   break
 }
 case 'sound':state.sound=!state.sound;save(state);header();chime();break
 case 'help':help();break
 case 'close':dialog.close();break
 case 'clear':level=age='';refreshList();break
 case 'slide':case 'prev':case 'next':
    slide=act==='slide'?+i:(slide+(act==='next'?1:-1)+featured.length)%featured.length
    $('.hero').outerHTML=hero()
    if(!e.detail)$(act==='slide'?'.carousel [aria-pressed=true]':'.carousel [data-act='+act+']').focus()
    break
 case 'notes':
    modal('Deine Notizen','<textarea aria-label="Notizen" rows="9" placeholder="Zeiten, Motive, Widersprüche …"></textarea><p class="muted">Wird beim Schreiben gespeichert.</p><button data-act="close" class="primary wide">Fertig</button>')
    $('textarea').value=game.notes
    $('textarea').focus();break
 case 'tab':
    tab=nextTab; board()
    $('.tabs [data-tab='+tab+']').focus({preventScroll:true})
    if(innerWidth<901)$('aside').scrollIntoView({block:'start'})
    break
 case 'hint':modal('Ein kleiner Tipp',`${hear('hint')}<p>${file.hint}</p>`);break
 case 'clue':showClue(+i);break
 case 'reveal':
    if(!game.seen.includes(+i))game.seen.push(+i)
    save(state);chime()
    document.querySelectorAll('[data-act=clue][data-i="'+i+'"]').forEach(b=>{
      if(b.classList.contains('pin')){b.innerHTML=icon('check',16);b.classList.add('seen');b.setAttribute('aria-label',b.title+', untersucht')}
      else {b.classList.add('read');b.querySelector('b').innerHTML=icon('check',15)}
    })
    $('.evidencehead .count').textContent=game.seen.length+' / 8'
    if(game.seen.length>=6)$('.evidence .muted').textContent=(game.seen.length===6?'Jeder neue Hinweis kostet jetzt einen Punkt.':'Punktabzug für zusätzliche Hinweise: −'+(game.seen.length-6))+' Erneutes Lesen ist frei.'
    showClue(+i);dialog.querySelector('[data-act=close]').focus();break
 case 'solve':solve();break
 case 'reset':modal('Fall neu beginnen?',`<p>Notizen und Fortschritt dieses Falls werden gelöscht. Deine Bestwertung bleibt erhalten.</p><div class="actions"><button data-act="close" class="secondary">Abbrechen</button><button data-act="restart" class="primary">Neu starten</button></div>`);break
 case 'restart':state.games[file.id]=fresh();save(state);render();break
 }
})
document.addEventListener('change',({target})=>{
 if(target.dataset.filter){
    if(target.dataset.filter==='age')age=target.value
    else level=target.value
    refreshList()
    $('[data-filter='+target.dataset.filter+']').focus({preventScroll:true})
 }else if(target.hasAttribute('data-slot')){
   const i=+target.name.slice(1)
   game.answers[i] ||= []
   game.answers[i][+target.dataset.slot]=target.value
   save(state)
   validateTimeline(target.closest('fieldset'))
 }else if(target.type==='radio'){game.answers[+target.name.slice(1)]=+target.value;save(state)}
})
dialog.addEventListener('input',e=>{if(e.target.matches('textarea')){game.notes=e.target.value;save(state)}})
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()})
dialog.addEventListener('submit',e=>{
 e.preventDefault()
 game.finished=true
 state.best[file.id]=Math.max(state.best[file.id]||0,score(file,game).points)
 save(state);dialog.close();chime(true);result();window.scrollTo(0,0)
})
window.addEventListener('hashchange',render)
render()
