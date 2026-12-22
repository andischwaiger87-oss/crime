import {setNarrating} from './music.js'
import {scripts} from './narration.js'
import {icon} from './icons.js'

let active
// Even the very first click should use the recording if the catalog is still loading.
const controller=new AbortController()
const timeout=setTimeout(()=>controller.abort(),6000)
const catalogReady=fetch('audio/catalog.json',{cache:'no-cache',signal:controller.signal})
 .then(r=>r.ok?r.json():{})
 .catch(()=>({}))
 .finally(()=>clearTimeout(timeout))
const label=state=>({
 idle:['play','Anhören'],playing:['pause','Pause'],paused:['play','Fortsetzen'],loading:['close','Abbrechen']
})[state]
function caption(state){
 const [symbol,name]=label(state)
 return icon(symbol,16,true)+name
}
export function player(id){
 return '<div class="reader"><button type="button" class="listen" data-act="listen" data-track="'+id+'">'+caption('idle')+'</button>'+
 '<button type="button" data-act="stop" aria-label="Wiedergabe stoppen" title="Stoppen" hidden>'+icon('stop',15,true)+'</button><small role="status"></small></div>'
}
function update(a,state,message=''){
 if(active!==a)return
 a.state=state
 setNarrating(state==='playing'||state==='loading')
 a.button.innerHTML=caption(state)
 a.button.nextElementSibling.hidden=!['paused','playing'].includes(state)
 a.button.parentElement.querySelector('small').textContent=message
}
export function silence(message=''){
 const a=active
 if(!a)return
 update(a,'idle',message)
 active=null
 if(a.audio){
  a.audio.pause()
  a.audio.removeAttribute('src')
  a.audio.load()
 }
 if(a.speech)window.speechSynthesis.cancel()
}
function device(a){
 if(active!==a)return
 if(!window.speechSynthesis||!window.SpeechSynthesisUtterance){
  silence('Hier ist noch keine Aufnahme verfügbar.');return
 }
 const synth=window.speechSynthesis
 // Keep utterances short. Some devices stop long passages after a few sentences.
 const chunks=!Intl.Segmenter?[scripts[a.id]]:Array.from(new Intl.Segmenter('de',{granularity:'sentence'}).segment(scripts[a.id]),s=>s.segment)
 a.source='Gerätestimme'
 function next(){
  if(active!==a)return
  if(!chunks.length){silence();return}
  const msg=a.speech=new SpeechSynthesisUtterance(chunks.shift())
  msg.lang='de-DE'
  const voice=synth.getVoices().find(v=>v.localService && /^de/i.test(v.lang))
  if(voice)msg.voice=voice
  msg.onend=next
  msg.onerror=()=>{if(active===a)silence('Gerätestimme nicht verfügbar.')}
  synth.speak(msg)
 }
 update(a,'playing',a.source)
 synth.resume()
 next()
}
export async function listen(button){
 if(active?.button===button){
  const a=active
  if(a.state==='loading'){silence();return}
  const pause=a.state==='playing'
  update(a,pause?'paused':'playing',a.source)
  if(a.audio){
   if(pause)a.audio.pause()
   else a.audio.play().catch(()=>{if(active===a)silence('Bitte erneut starten.')})
  }else window.speechSynthesis[pause?'pause':'resume']()
  return
 }
 silence()
 const id=button.dataset.track
 const a=active={id,button,source:'ElevenLabs'}
 update(a,'loading','Wird geladen …')
 const catalog=await catalogReady
 if(active!==a)return
 const version=catalog?.[id]?.sha256
 if(!version){device(a);return}
 const audio=a.audio=new Audio('audio/'+id+'.mp3?v='+version.slice(0,12))
 audio.onplaying=()=>update(a,'playing',a.source)
 audio.onended=()=>{if(active===a)silence()}
 const fallback=()=>{
  if(active!==a||a.audio!==audio)return
  a.audio=null
  audio.onplaying=audio.onended=audio.onerror=null
  audio.pause()
  device(a)
 }
 audio.onerror=fallback
 audio.play().catch(fallback)
}
document.addEventListener('toggle',e=>{
 if(e.target.matches('details:not([open])')&&active&&e.target.contains(active.button))silence()
},true)
window.addEventListener('pagehide',()=>silence())
