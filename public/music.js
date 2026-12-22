import {icon} from './icons.js'

const key='casewright-music-v1'
let volume=28, muted=false
try {
  const saved=JSON.parse(localStorage.getItem(key))
  if(Number.isInteger(saved?.volume)&&saved.volume>0&&saved.volume<=100)volume=saved.volume
  muted=saved?.muted===true
} catch { /* Private browsing may disable storage. */ }

let context, current, caseId, narrating=false, blocked=false, failed=false
const level=()=>volume/100*(narrating ? .18 : 1)
function persist(){
  try {localStorage.setItem(key,JSON.stringify({volume,muted}))} catch {}
}

function attributes(){
  const on=!muted&&!blocked&&!failed
  const label=failed?'Musik erneut laden':blocked?'Musik starten':on?'Musik ausschalten':'Musik einschalten'
  const body=icon(on?'music':'musicOff',19)+'<span>'+(failed?'Erneut versuchen':blocked?'Musik starten':on?'Musik':'Musik aus')+'</span>'
  return {on,label,body}
}
export function musicButton(){
  const {on,label,body}=attributes()
  return `<button type="button" data-music aria-label="${label}" title="${label}" aria-pressed="${on}">${body}</button>`
}
export function musicControls(){
  return `<div class="soundtrack" role="group" aria-label="Hintergrundmusik">${musicButton()}
    <input type="range" min="0" max="100" value="${muted?0:volume}" aria-label="Musiklautstärke">
    <output>${muted?0:volume} %</output></div>`
}
function refresh(){
  const {on,label,body}=attributes()
  for(const button of document.querySelectorAll('[data-music]')){
    button.setAttribute('aria-pressed',String(on))
    button.setAttribute('aria-label',label)
    button.title=label
    button.innerHTML=body
  }
  const slider=document.querySelector('.soundtrack input')
  if(slider){
    slider.value=muted?0:volume
    slider.nextElementSibling.value=slider.value+' %'
  }
}

// Stream only the active case. A gain node also allows volume control on iOS.
function fade(track,value,seconds){
  if(!track)return
  if(track.gain){
    const param=track.gain.gain, t=context.currentTime
    param.cancelScheduledValues(t)
    param.setValueAtTime(param.value,t)
    param.linearRampToValueAtTime(value,t+seconds)
  }else{
    cancelAnimationFrame(track.frame)
    const start=performance.now(), from=track.audio.volume
    function step(now){
      const p=Math.min(1,Math.max(0,(now-start)/(seconds*1000)))
      track.audio.volume=from+(value-from)*p
      if(p<1)track.frame=requestAnimationFrame(step)
    }
    track.frame=requestAnimationFrame(step)
  }
}
function retire(track){
  if(!track)return
  clearTimeout(track.timer)
  track.audio.onplaying=track.audio.onerror=null
  fade(track,0,.45)
  setTimeout(()=>{
    cancelAnimationFrame(track.frame)
    track.audio.pause()
    track.audio.removeAttribute('src')
    track.audio.load()
    track.source?.disconnect()
    track.gain?.disconnect()
  },480)
}
function makeTrack(){
  const audio=document.createElement('audio')
  audio.loop=true
  audio.preload='none'
  audio.src='music/'+caseId+'.mp3'
  const track={audio}
  try {
    context ||= new AudioContext()
    const gain=context.createGain()
    gain.gain.value=0
    gain.connect(context.destination)
    track.source=context.createMediaElementSource(audio)
    track.source.connect(gain)
    track.gain=gain
  } catch {audio.volume=0}
  audio.onplaying=()=>{if(current===track&&!muted)fade(track,level(),.85)}
  audio.onerror=()=>unavailable(track,true)
  return track
}
function unavailable(track,error){
  if(current!==track||muted)return
  current=null
  retire(track)
  blocked=!error
  failed=error
  refresh()
}
function start(){
  if(!caseId||muted||document.hidden)return
  const track=current ||= makeTrack()
  clearTimeout(track.timer)
  if(track.gain&&context.state!=='running'){
    context.resume().catch(()=>unavailable(track,false))
  }
  if(track.audio.paused){
    track.audio.play().catch(e=>{
      if(e.name!=='AbortError')unavailable(track,e.name!=='NotAllowedError')
    })
  }else fade(track,level(),.18)
}
export function selectMusic(id,gesture=false){
  if(caseId===id&&!(gesture&&blocked))return
  retire(current)
  current=null
  caseId=id
  failed=false
  blocked=!!id&&!gesture&&!muted&&!navigator.userActivation?.isActive
  if(!blocked)start()
}
export function setNarrating(playing){
  narrating=playing
  if(!muted)fade(current,level(),playing ? .12 : .65)
}
function change(value){
  muted=value===0
  if(!muted)volume=value
  blocked=failed=false
  persist()
  refresh()
  if(!muted)start()
  else if(current){
    clearTimeout(current.timer)
    const track=current
    fade(track,0,.1)
    track.timer=setTimeout(()=>track.audio.pause(),130)
  }
}
document.addEventListener('click',e=>{
  if(e.target.closest('[data-music]'))change(muted||blocked||failed?volume:0)
  else if(blocked&&!e.target.closest('a, .soundtrack')){blocked=false;refresh();start()}
})
document.addEventListener('input',e=>{
  if(e.target.matches('.soundtrack input'))change(+e.target.value)
})
function pause(){current?.audio.pause()}
window.addEventListener('pagehide',pause)
window.addEventListener('pageshow',()=>{if(current)start()})
document.addEventListener('visibilitychange',()=>{
  if(document.hidden)pause()
  else if(!blocked&&!failed)start()
})
