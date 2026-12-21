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
    if(!localStorage.getItem('crime-v1'))localStorage.setItem('tatspur-v1',JSON.stringify({games:{},best:{},sound:true,bookmarks:[]}))
  })
  await page.goto(url)
  await page.locator('.intro').waitFor()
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
  await click('.intro .primary')
  await page.locator('.scene img').waitFor()
  await page.evaluate(()=>document.querySelector('.scene img').decode())
  await checkWidth()
  await page.screenshot({path:'test-results/villa-'+width+'.png',fullPage:true})
  assert.equal(await page.locator('.brand').innerText(),'Crime')
  assert.equal(await page.locator('.brief p').count(),4)
  assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('crime-v1')).sound),true)
  const screen='[data-act=fullscreen]'
  await click(screen)
  await page.locator('html.immersive').waitFor()
  await checkWidth()
  assert.equal(await page.locator('header').isVisible(),false)
  await page.screenshot({path:'test-results/fullscreen-'+width+'.png'})
  await click(screen)
  await page.locator('header').waitFor()
  await click('.faces')
  await click('details:first-child summary')
  await checkWidth()
  await click('.crumbs [data-act=notes]')
  await page.fill('textarea','Eine Notiz')
  await page.keyboard.press('Escape')
  await page.reload()
  await click('.crumbs [data-act=notes]')
  assert.equal(await page.inputValue('textarea'),'Eine Notiz')
  await page.keyboard.press('Escape')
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
 assert.deepEqual(errors,[])
} finally { await browser.close() }
