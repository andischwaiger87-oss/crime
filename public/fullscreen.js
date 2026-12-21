import {icon} from './icons.js'

const root=document.documentElement
const enabled=()=>root.classList.contains('immersive')
const native=()=>document.fullscreenElement||document.webkitFullscreenElement
function buttonBody(){
 const name=enabled()?'Beenden':'Vollbild'
 return icon(enabled()?'shrink':'expand',18)+'<span>'+name+'</span>'
}
export function fullscreenButton(){
 return '<button data-act="fullscreen" aria-pressed="'+enabled()+'" aria-label="'+(enabled()?'Vollbild beenden':'Vollbild')+'">'+buttonBody()+'</button>'
}
function setMode(on){
 root.classList.toggle('immersive',on)
 const b=document.querySelector('[data-act=fullscreen]')
 if(b){
  b.innerHTML=buttonBody()
  b.setAttribute('aria-pressed',String(on))
  b.setAttribute('aria-label',on?'Vollbild beenden':'Vollbild')
 }
}
export async function leaveFullscreen(){
 setMode(false)
 if(native())try{await (document.exitFullscreen||document.webkitExitFullscreen).call(document)}catch{}
}
export async function toggleFullscreen(){
 if(enabled())return leaveFullscreen()
 setMode(true)
 const request=root.requestFullscreen||root.webkitRequestFullscreen
 // Unsupported browsers keep the menu-free layout.
 if(request)try{await request.call(root)}catch{}
}
for(const event of ['fullscreenchange','webkitfullscreenchange']){
 document.addEventListener(event,()=>{if(!document.querySelector('.viewer[open]'))setMode(Boolean(native()))})
}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&enabled()&&!native()&&!document.querySelector('dialog[open]'))leaveFullscreen()
})
