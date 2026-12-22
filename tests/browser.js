import {chromium} from 'playwright'
import {cases} from '../public/cases.js'
import {strict as assert} from 'node:assert'
import {mkdir} from 'node:fs/promises'

const browser=await chromium.launch({channel:process.env.CHROME_CHANNEL||undefined})
const url=process.env.TEST_ORIGIN||'http://127.0.0.1:8020/'
const errors=[]
await mkdir('test-results',{recursive:true})
try {
 for(const width of [1440,390,320,768,1024]){
  const page=await browser.newPage({viewport:{width,height:900}})
  page.setDefaultTimeout(5000)
  page.on('pageerror',e=>errors.push(e.message))
  page.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
  const click=selector=>page.locator(selector).click()
  const checkWidth=async()=>{
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),'Overflow at '+width+' '+page.url())
  }
  await page.addInitScript(()=>{
    if(!localStorage.getItem('casewright-v1'))localStorage.setItem('crime-v1',JSON.stringify({games:{},best:{},sound:true,bookmarks:[]}))
  })
  await page.goto(url)
  await page.locator('.intro').waitFor()
  assert.equal(await page.locator('.intro h1').innerText(),'Die Villa im Nebel')
  assert.equal(await page.locator('.intro .primary').getAttribute('href'),'#fall/villa')
  await page.evaluate(()=>document.fonts.ready)
  await checkWidth()
  await page.screenshot({path:'test-results/archive-'+width+'.png'})
  await click('.carousel [data-act=next]')
  await click('.carousel [data-act=prev]')
  await click('.hero [data-act=bookmark]')
  await click('nav a[href="#merkliste"]')
  await page.locator('nav [aria-current][href="#merkliste"]').waitFor()
  assert.equal(await page.locator('.card').count(),1)
  await click('nav a[href="#archiv"]')
  await page.locator('.hero').waitFor()
  await page.selectOption('[data-filter=age]','10')
  assert.equal(await page.locator('.card').count(),4)
  await page.selectOption('[data-filter=level]','3')
  await click('[data-act=clear]')
  await click('.carousel [data-act=next]')
  assert.equal(await page.locator('.intro .primary').getAttribute('href'),'#fall/salzburg')
  await click('.intro .primary')
  await page.locator('.scene img').waitFor()
  await page.evaluate(()=>document.querySelector('.scene img').decode())
  await checkWidth()
  await page.screenshot({path:'test-results/salzburg-'+width+'.png',fullPage:true})
  assert.equal(await page.locator('.brand').innerText(),'Casewright')
  assert.equal(await page.locator('.brief p').count(),4)
  assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('casewright-v1')).sound),true)
  const screen='[data-act=fullscreen]'
  await click(screen)
  await page.locator('html.immersive').waitFor()
  await checkWidth()
  assert.equal(await page.locator('header').isVisible(),false)
  await page.screenshot({path:'test-results/fullscreen-'+width+'.png'})
  await click(screen)
  await page.locator('header').waitFor()
  await click('.pictureTools [data-view=markers]')
  assert.equal(await page.locator('.pin:visible').count(),0)
  await click('.pictureTools [data-view=open]')
  await page.locator('.viewer[open]').waitFor()
  await click('.dock [data-view=markers]')
  assert.equal(await page.locator('.viewer .pin:visible').count(),8)
  await click('.dock [data-view=in]')
  assert.equal(await page.innerText('[data-view=fit]'),'145 %')
  await click('[data-view=fit]')
  await click('.viewer .pin[data-i="3"]')
  await click('[data-act=reveal]')
  await click('dialog .secondary')
  await page.locator('.viewer .pin.seen').waitFor()
  await click('.dock [data-view=close]')
  await page.locator('.evidence .scene').waitFor()
  await click('.faces')
  const portrait=page.locator('details:first-child summary .face')
  const compact=await portrait.boundingBox()
  await click('details:first-child summary')
  assert.ok((await portrait.boundingBox()).width>=compact.width*2.5)
  await checkWidth()
  await page.locator('.people details:first-child').screenshot({path:'test-results/portrait-'+width+'.png'})
  await click('details:first-child summary')
  assert.equal((await portrait.boundingBox()).width,compact.width)
  await click('.crumbs [data-act=notes]')
  await page.fill('textarea','Eine Notiz')
  await page.keyboard.press('Escape')
  await page.reload()
  await click('.crumbs [data-act=notes]')
  assert.equal(await page.inputValue('textarea'),'Eine Notiz')
  await page.keyboard.press('Escape')
  await click('[data-act=reset]')
  await click('[data-act=restart]')
  for(const c of width===390?cases:cases.filter(c=>c.id==='villa')){
   await page.goto(url+'#fall/'+c.id)
   await page.getByRole('heading',{name:c.title,exact:true}).waitFor()
   await checkWidth()
   const count=width===390?8:1
   for(let i=0;i<count;i++){
    await click('.pin[data-i="'+i+'"]')
    await click('[data-act=reveal]')
    await click('dialog .secondary')
   }
   await click('.clues button:first-child')
   await click('dialog .secondary')
   assert.equal(await page.locator('.seen').count(),count)
   await click('aside [data-act=solve]')
   for(const [i,q] of c.questions.entries()){
    if(q[4]){
     const [first,rest]=q[1][q[2]].split(' – ')
     const values=rest?[...rest.split(' · '),first]:first.split(' · ')
     for(const [j,value] of values.entries())await page.selectOption('select[name=q'+i+'][data-slot="'+j+'"]',value)
    }else await page.check('input[name=q'+i+'][value="'+q[2]+'"]')
   }
   await click('form > button.primary')
   assert.equal(await page.innerText('.summary strong'),(count===8?'8':'10')+' / 10')
   await checkWidth()
   await click('[data-act=reset]')
   await click('[data-act=restart]')
   assert.equal(await page.locator('.seen').count(),0)
  }
  if(width===390||width===1440){
    await page.route('**/audio/catalog.json',route=>route.fulfill({json:{'garden-scene':{sha256:'abc123'}}}))
    await page.addInitScript(()=>{
      window.Audio=class{
        constructor(src){window.testTrack=src}
        play(){this.onplaying();return Promise.resolve()}
        pause(){}
        load(){}
        removeAttribute(){}
      }
    })
    await page.goto(url+'?audio#fall/garden')
    await page.waitForLoadState('networkidle')
    const reader='[data-track="garden-scene"]'
    await click(reader)
    assert.equal(await page.locator(reader).innerText(),'Pause')
    assert.match(await page.evaluate(()=>window.testTrack),/garden-scene.mp3/)
    await click(reader)
    assert.equal(await page.locator(reader).innerText(),'Fortsetzen')
    await click(reader)
    await click('.reading [data-act=stop]')
    assert.equal(await page.locator(reader).innerText(),'Anhören')
    await click('[data-act=fullscreen]')
    await click('.crumbs a')
    await page.locator('header').waitFor()
  }
  await page.close()
  console.log('Passed width',width)
 }
 // Exercise actual MP3 decoding with a late catalog, then a deliberately absent track.
 const media=await browser.newPage({viewport:{width:390,height:844},hasTouch:true})
 media.setDefaultTimeout(10000)
 media.on('pageerror',e=>errors.push(e.message))
 let release
 const hold=new Promise(resolve=>{release=resolve})
 await media.route('**/audio/catalog.json',async route=>{
  const response=await route.fetch()
  const catalog=await response.json()
  delete catalog['ship-scene']
  await hold
  await route.fulfill({response,json:catalog})
 })
 await media.addInitScript(()=>{
  // Inspect the actual music stream and gain without mocking the browser mixer.
  const link=AudioContext.prototype.createMediaElementSource
  AudioContext.prototype.createMediaElementSource=function(audio){
    const node=link.call(this,audio)
    const connect=node.connect.bind(node)
    node.connect=dest=>{window.musicGain=dest.gain;return connect(dest)}
    window.musicTrack=audio
    return node
  }
  const NativeAudio=window.Audio
  window.Audio=function(src){return window.recording=new NativeAudio(src)}
  Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{
    getVoices:()=>[],resume(){},pause(){},cancel(){},speak(msg){window.spoken=msg.text}
  }})
 })
 await media.goto(url+'#fall/garden',{waitUntil:'domcontentloaded'})
 const garden=media.locator('[data-track="garden-scene"]')
 await garden.tap()
 assert.equal(await garden.innerText(),'Abbrechen')
 release()
 await media.waitForFunction(()=>window.recording?.currentTime>0.1)
 assert.equal(await media.innerText('.reading small'),'ElevenLabs')
 assert.equal(await media.evaluate(()=>window.spoken),undefined)
 await media.waitForFunction(()=>window.musicTrack?.currentTime>0.1&&window.musicGain?.value>0&&window.musicGain.value<.06)
 assert.ok(await media.evaluate(()=>musicTrack.loop&&musicTrack.src.endsWith('/music/garden.mp3')))
 await garden.tap()
 assert.equal(await media.evaluate(()=>window.recording.paused),true)
 await media.waitForFunction(()=>musicGain.value>.27)
 await media.locator('.reading [data-act=stop]').tap()
 await media.goto(url+'#fall/ship')
 await media.locator('[data-track="ship-scene"]').tap()
 await media.waitForFunction(()=>window.spoken?.includes('Aurora'))
 assert.equal(await media.innerText('.reading small'),'Gerätestimme')
 await media.waitForFunction(()=>musicTrack.src.endsWith('/music/ship.mp3')&&musicTrack.currentTime>.2&&musicGain.value>0&&musicGain.value<.06)
 await media.locator('.reading [data-act=stop]').tap()
 const volume=media.locator('.soundtrack input')
 await volume.fill('42')
 await media.waitForFunction(()=>musicGain.value>.41)
 await media.evaluate(()=>{musicTrack.currentTime=musicTrack.duration-.35})
 await media.waitForFunction(()=>musicTrack.currentTime<2&&!musicTrack.paused)
 await media.locator('.soundtrack [data-music]').tap()
 await media.waitForFunction(()=>musicTrack.paused)
 await media.reload()
 assert.equal(await volume.inputValue(),'0')
 await media.locator('.soundtrack [data-music]').tap()
 assert.equal(await volume.inputValue(),'42')
 await media.waitForFunction(()=>window.musicTrack?.currentTime>.1)
 await media.locator('.crumbs a').tap()
 await media.waitForFunction(()=>musicTrack.paused&&!musicTrack.hasAttribute('src'))
 console.log('Passed case music looping, speech ducking, mute, persistence and cleanup')
 await media.close()
 console.log('Passed real MP3 playback and simulated speech fallback')
 const phone=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true})
 phone.setDefaultTimeout(5000)
 phone.on('pageerror',e=>errors.push(e.message))
 await phone.addInitScript(()=>{for(const name of ['requestFullscreen','webkitRequestFullscreen'])Object.defineProperty(Element.prototype,name,{configurable:true,value:undefined})})
 await phone.goto(url+'#fall/area')
 await phone.locator('#scene img').evaluate(img=>img.decode())
 await phone.locator('.pictureTools [data-view=open]').tap()
 for(const [width,height] of [[844,390],[667,375],[568,320],[390,844]]){
   await phone.setViewportSize({width,height})
   await phone.waitForFunction(()=>document.querySelector('[data-view=fit]').innerText==='100 %')
   const music=phone.locator('.dock [data-music]')
   await music.tap()
   assert.equal(await music.getAttribute('aria-pressed'),'false')
   await music.tap()
   await phone.locator('.dock [data-view=markers]').tap()
   assert.equal(await phone.locator('.pin:visible').count(),0)
   await phone.locator('.dock [data-view=markers]').tap()
   const bounds=await phone.locator('.stage img').boundingBox()
   assert.ok(bounds.width<=width+1&&bounds.height<=height+1)
   await phone.screenshot({path:'test-results/image-'+width+'.png'})
   await phone.locator('.pin[data-i="0"]').tap()
   await phone.locator('.evidenceModal .round').tap()
   await phone.locator('[data-view=in]').tap()
 }
 const cdp=await phone.context().newCDPSession(phone)
 const touch=async(type,...xs)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:xs.map((x,id)=>({x,y:350,id}))})
 await phone.locator('[data-view=fit]').tap()
 await touch('touchStart',165,225)
 await touch('touchMove',90,300)
 await touch('touchEnd')
 await phone.waitForFunction(()=>parseInt(document.querySelector('[data-view=fit]').innerText)>200)
 const before=await phone.locator('.stage img').boundingBox()
 await touch('touchStart',190)
 await touch('touchMove',150)
 await touch('touchMove',100)
 await touch('touchEnd')
 const after=await phone.locator('.stage img').boundingBox()
 assert.ok(after.x<before.x,'Drag the zoomed scene')
 assert.equal(await phone.locator('.evidenceModal[open]').count(),0)
 await phone.locator('[data-view=close]').tap()
 await phone.locator('.evidence #scene').waitFor()
 await phone.close()
 console.log('Passed portrait and landscape touch controls')
 assert.deepEqual(errors,[])
} finally { await browser.close() }
