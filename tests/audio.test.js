import {test} from 'node:test'
import {strict as assert} from 'node:assert'
import {mkdtemp,rm,writeFile} from 'node:fs/promises'
import {scripts,spokenText} from '../public/narration.js'
import {plan,generate} from '../scripts/audio.js'

test('Narration covers every section without giving away timeline answers',()=>{
 assert.equal(Object.keys(scripts).length,311)
 assert.ok(Object.values(scripts).every(t=>t.length>8&&!t.includes('undefined')&&t.length<4000))
 assert.ok(!scripts['stars-quiz2'].includes('Berta · Ciro'))
 assert.ok(scripts['stars-quiz2'].includes('Aus')||scripts['stars-quiz2'].includes('Ordne'))
})
test('Local generator validates MP3, resumes and never puts credentials in manifest',async t=>{
 const dir=await mkdtemp('./test-audio-')
 t.after(()=>rm(dir,{recursive:true,force:true}))
 const batch=()=>plan(dir,'garden-scene')
 const key='dummy-secret'
 const initial=await batch()
 assert.equal(initial.jobs.length,1)
 await assert.rejects(generate(initial,key,async()=>new Response('error',{status:401})),/401/)
 await assert.rejects(generate(initial,key,async()=>new Response('<html>')),/MP3/)
 await generate(initial,key,async(url,opt)=>{
  assert.ok(url.includes('/text-to-speech/x4B5EcWcjHf76b1XEVT1?'))
  assert.equal(opt.headers['xi-api-key'],key)
  assert.equal(JSON.parse(opt.body).text,scripts['garden-scene'])
  return new Response('ID3'+'x'.repeat(2100))
 })
 const after=await batch()
 assert.equal(after.jobs.length,0)
 assert.ok(!JSON.stringify(after.catalog).includes(key))
 await writeFile(initial.jobs[0].path,'bad')
 assert.equal((await batch()).jobs.length,1)
})

test('Speak German list markers without confusing dates, times, amounts or positions',()=>{
 assert.equal(spokenText('1. A. 2. B.\n3. C.\n4. D.'),'Erstens. A. Zweitens. B.\nDrittens. C.\nViertens. D.')
 assert.equal(spokenText('2. 3. 4.'),'Zweitens. Drittens. Viertens.')
 const info='2. Mai. 3. Oktober. Um 18.02 Uhr. 1.080 Bilder. 2.100 Gramm. Zimmer 13.'
 assert.equal(spokenText(info),info)
 assert.equal(spokenText('Gehe zu Platz 3.'),'Gehe zu Platz drei.')
 for(const [id,text] of Object.entries(scripts)){
  assert.doesNotMatch(text,/\b(Spur|Frage) \d+\./)
  assert.doesNotMatch(text,/(?<![\d.])\d\.(?!\d)/)
  if(id.endsWith('-questions'))assert.match(text,/^Erstens\. .+ Zweitens\. .+ Drittens\. /)
  if(id.endsWith('-map'))assert.match(text,/Erstens\. .+ Viertens\. .+ Achtens\. /)
  if(id.endsWith('-quiz1'))assert.match(text,/^Zweitens\. /)
 }
})

test('Published recordings match their text and catalog without requiring a complete set',async()=>{
 const {jobs,catalog}=await plan()
 const pending=new Set(jobs.map(j=>j.id))
 for(const id of Object.keys(catalog)){
  assert.ok(Object.hasOwn(scripts,id),'Unknown track '+id)
  assert.ok(!pending.has(id),'Missing, damaged or outdated recording '+id)
 }
 // Require every unchanged track from the first session, even if a future
 // recording replaces an outdated one and the total catalog size increases.
 const replaced={
  light:['clue0','clue2','ending'],
  train:['scene','clue0','clue4','person1','ending'],
  villa:['clue0','person1','ending','answers'],
  opera:['scene','hint','clue2','clue5','clue7','ending'],
  museum:['scene','clue1','clue7'],
  stars:['clue0','clue6','ending'],
  garden:['clue0','clue1','clue2','clue3','ending']
 }
 const unchanged=Object.keys(scripts).filter(id=>{
  const [name,part]=id.split('-')
  return id==='rules'||name==='bakery'||(Object.hasOwn(replaced,name)&&!replaced[name].includes(part))
 })
 assert.equal(unchanged.length,134)
 for(const id of unchanged)assert.ok(catalog[id],'Missing recording '+id)
})
