import {test} from 'node:test'
import {strict as assert} from 'node:assert'
import {mkdtemp,rm,writeFile} from 'node:fs/promises'
import {scripts} from '../public/narration.js'
import {plan,generate} from '../scripts/audio.js'

test('Narration covers every section without giving away timeline answers',()=>{
 assert.equal(Object.keys(scripts).length,227)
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
