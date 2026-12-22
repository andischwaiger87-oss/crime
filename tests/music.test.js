import test from 'node:test'
import assert from 'node:assert/strict'
import {readdir,readFile} from 'node:fs/promises'
import {cases} from '../public/cases.js'

test('Each case has its own MP3 with a matching title and track number',async()=>{
  const dir=new URL('../public/music/',import.meta.url)
  assert.deepEqual((await readdir(dir)).filter(n=>n.endsWith('.mp3')).sort(),cases.map(c=>c.id+'.mp3').sort())
  for(const [index,c] of cases.entries()){
    const data=await readFile(new URL(c.id+'.mp3',dir))
    assert.ok(data.length>100000,c.id)
    const tags=data.subarray(0,512)
    assert.equal(tags.toString('ascii',0,3),'ID3')
    assert.ok(tags.includes(c.title),c.id)
    assert.ok(tags.includes((index+1)+'/'+cases.length+'\0'),c.id)
  }
})
