import {musicButton} from './music.js'
import {icon} from './icons.js'

const root=document.documentElement
const viewer=document.createElement('dialog')
viewer.className='viewer'
viewer.setAttribute('aria-label','Tatort im Vollbild')
document.body.append(viewer)
const native=()=>document.fullscreenElement||document.webkitFullscreenElement
let stage,scene,position,zoomLabel,restoreFocus,startedNative=false,scale=1,x=0,y=0,w=0,h=0
let visible=true
const points=new Map()
const clamp=(v,min,max)=>Math.min(max,Math.max(min,v))
function control(action,symbol,label,short=''){
 return '<button type="button" data-view="'+action+'" aria-label="'+label+'" title="'+label+'">'+icon(symbol,20)+(short?'<span>'+short+'</span>':'')+'</button>'
}
function markers(){
 return control('markers',visible?'eyeOff':'eye',visible?'Nummern ausblenden':'Nummern einblenden',visible?'Nummern aus':'Nummern ein')
}
export function imageTools(){
 return '<div class="pictureTools">'+markers()+control('open','expand','Tatort im Vollbild öffnen','Bildvollbild')+'</div>'
}
function toggle(){
 visible=!visible
 root.classList.toggle('noPins',!visible)
 for(const b of document.querySelectorAll('[data-view=markers]')){
  const focused=b===document.activeElement,box=b.parentElement
  b.outerHTML=markers()
  if(focused)box.querySelector('[data-view=markers]').focus({preventScroll:true})
 }
}
function draw(){
 const boundX=Math.max(0,(w*scale-stage.clientWidth)/2)
 const boundY=Math.max(0,(h*scale-stage.clientHeight)/2)
 x=clamp(x,-boundX,boundX)
 y=clamp(y,-boundY,boundY)
 Object.assign(scene.style,{width:w*scale+'px',height:h*scale+'px',transform:'translate(-50%,-50%) translate('+x+'px,'+y+'px)'})
 zoomLabel.textContent=Math.round(scale*100)+' %'
 for(const [key,limit] of [['out',1],['in',5]])viewer.querySelector('[data-view='+key+']').disabled=scale===limit
}
function fit(){
 if(!viewer.open)return
 const img=scene.querySelector('img')
 const ratio=img.naturalWidth/img.naturalHeight||16/9
 w=Math.min(stage.clientWidth,stage.clientHeight*ratio)
 h=w/ratio
 x=y=0;scale=1
 draw()
}
function zoom(value,cx=0,cy=0){
 const next=clamp(value,1,5)
 x=cx+(x-cx)*next/scale
 y=cy+(y-cy)*next/scale
 scale=next
 draw()
}
function local(e){
 const rect=stage.getBoundingClientRect()
 return [e.clientX-rect.x-rect.width/2,e.clientY-rect.y-rect.height/2]
}
function gesture(){
 const [[a,b],[c,d]=[a,b]]=[...points.values()]
 return [(a+c)/2,(b+d)/2,Math.hypot(a-c,b-d)]
}
function gestures(){
 let moved=false
 stage.onpointerdown=e=>{
  if(e.button!==0||points.size>=2)return
  if(!points.size)moved=false
  points.set(e.pointerId,local(e))
  if(points.size>1)moved=true
  e.target.setPointerCapture(e.pointerId)
 }
 stage.onpointermove=e=>{
  if(!points.has(e.pointerId))return
  const [a,b,d]=gesture()
  const p=local(e)
  const [lastX,lastY]=points.get(e.pointerId)
  if(!moved&&Math.hypot(p[0]-lastX,p[1]-lastY)<5)return
  moved=true
  points.set(e.pointerId,p)
  const [c,f,length]=gesture()
  if(d>0)zoom(scale*length/d,a,b)
  x+=c-a;y+=f-b
  draw()
 }
 stage.onlostpointercapture=stage.onpointercancel=stage.onpointerup=e=>points.delete(e.pointerId)
 stage.addEventListener('click',e=>{if(moved&&e.detail){e.preventDefault();e.stopPropagation()}},true)
 stage.ondblclick=e=>{if(!e.target.closest('.pin'))zoom(scale>1?1:2.25,...local(e))}
 stage.onwheel=e=>{e.preventDefault();zoom(scale*Math.exp(-e.deltaY*.002),...local(e))}
}
const resize=new ResizeObserver(fit)
function openImage(trigger){
 if(viewer.open)return
 scene=document.querySelector('#scene')
 if(!scene)return
 restoreFocus=trigger.closest('button')||document.querySelector('[data-view=open]')
 position=document.createComment('Tatort')
 scene.before(position)
 viewer.innerHTML='<div class="stage"></div><div class="dock">'+markers()+
 control('out','minus','Verkleinern')+'<button data-view="fit" title="Ganzes Bild" aria-label="Ganzes Bild"></button>'+
 control('in','plus','Vergrößern')+musicButton()+control('close','close','Bild schließen')+'</div>'
 stage=viewer.querySelector('.stage')
 zoomLabel=viewer.querySelector('[data-view=fit]')
 stage.append(scene)
 gestures()
 viewer.showModal()
 fit()
 resize.observe(stage)
 const img=scene.querySelector('img')
 if(!img.complete)img.addEventListener('load',fit,{once:true})
 const request=root.requestFullscreen||root.webkitRequestFullscreen
 if(!native()&&request){
  startedNative=true
  try{Promise.resolve(request.call(root)).catch(()=>{startedNative=false})}catch{startedNative=false}
 }
}
export function closeImage(){
 if(!viewer.open)return
 resize.disconnect()
 points.clear()
 scene.removeAttribute('style')
 position.replaceWith(scene)
 viewer.close()
 viewer.replaceChildren()
 restoreFocus?.focus({preventScroll:true})
 if(startedNative&&native()){
  try{Promise.resolve((document.exitFullscreen||document.webkitExitFullscreen).call(document)).catch(()=>{})}catch{}
 }
 startedNative=false
}
viewer.oncancel=e=>{e.preventDefault();closeImage()}
for(const event of ['fullscreenchange','webkitfullscreenchange']){
 document.addEventListener(event,()=>{if(startedNative&&!native())closeImage()})
}
viewer.onkeydown=e=>{
 if(e.key==='+'||e.key==='=')zoom(scale*1.35)
 if(e.key==='-')zoom(scale/1.35)
 if(e.key==='0')fit()
 if(e.key.toLowerCase()==='n')toggle()
 if(!e.key.startsWith('Arrow'))return
 e.preventDefault()
 x+=({ArrowRight:-55,ArrowLeft:55}[e.key]||0)
 y+=({ArrowDown:-55,ArrowUp:55}[e.key]||0)
 draw()
}
document.addEventListener('click',e=>{
 const target=e.target.closest('[data-view],#scene img')
 if(!target)return
 switch(target.dataset.view){
  case 'markers':toggle();break
  case 'open':case undefined:openImage(target);break
  case 'close':closeImage();break
  case 'in':zoom(scale*1.45);break
  case 'out':zoom(scale/1.45);break
  case 'fit':fit();break
 }
})
