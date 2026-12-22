import {test} from 'node:test'
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {mkdtemp,readFile,rm} from 'node:fs/promises'
import {cases} from '../public/cases.js'
import {files} from '../public/dossiers.js'

test('Blind export contains every clue and no resolution or answer explanation',async t=>{
 const dir=await mkdtemp('./test-review-')
 t.after(()=>rm(dir,{recursive:true,force:true}))
 const stem=dir+'/test'
 execFileSync(process.execPath,['scripts/review.js',stem])
 const a=await readFile(stem+'-A-Blindpruefung.txt','utf8')
 const b=await readFile(stem+'-B-Referenz.txt','utf8')
 for(const c of cases){
  assert.ok(a.includes(c.story))
  for(const [x,y,name,body] of c.clues)assert.ok(a.includes(name+' ('+x+' %, '+y+' %) — '+body))
  for(const [q,options,key,why] of c.questions){
   assert.ok(a.includes(q)&&!a.includes(why))
   assert.ok(b.includes(options[key]+'\n'+why))
  }
  for(const paragraph of files[c.id].story)assert.ok(!a.includes(paragraph)&&b.includes(paragraph))
 }
})
