import {test} from 'node:test'
import assert from 'node:assert/strict'
import {existsSync} from 'node:fs'
import {cases} from '../public/cases.js'
import {files} from '../public/dossiers.js'
import {score,fresh} from '../public/state.js'

const find=id=>cases.find(c=>c.id===id)
const answer=(id,i)=>{
 const [,options,key]=find(id).questions[i]
 return options[key]
}
test('Eleven playable cases, complete assets, distinct portraits and solutions',()=>{
 assert.equal(new Set(cases.map(c=>c.id)).size,11)
 assert.equal(new Set(cases.flatMap(c=>files[c.id].people.map(p=>p[0]))).size,38)
 for(const c of cases){
  assert.equal(c.questions.length,3)
  assert.equal(c.clues.length,8)
  assert.ok(files[c.id].people.length>=3)
  assert.equal(files[c.id].story.length,3)
  for(const [x,y,name,body] of c.clues) assert.ok(x>4&&x<96&&y>5&&y<95&&name&&body)
  for(const [question,options,key,why] of c.questions)assert.ok(question&&options[key]&&why)
  for(const suffix of ['','-cover'])assert.ok(existsSync('public/art/'+c.id+suffix+'.webp'))
 }
})
test('All answer counts and clue deductions',()=>{
 for(const c of cases)for(let right=0;right<=3;right++)for(let n=0;n<=8;n++){
  const g=fresh()
  g.seen=Array.from({length:n},(_,i)=>i)
  g.answers=c.questions.map(([,options,key,,timeline],i)=>{
    if(!timeline)return i<right?key:(key+1)%options.length
    if(i>=right)return []
    const [names,order]=options[key].split(' – ')
    return order?[...order.split(' · '),names]:names.split(' · ')
  })
  assert.equal(score(c,g).points,Math.max(0,[0,4,7,10][right]-Math.max(0,n-6)))
 }
})
test('Bakery: opportunity during the quarter-hour',()=>{
 const possible=[['Mia',30],['Ben',16],['Opa Theo',1]].filter(([,minute])=>minute<15)
 assert.deepEqual(possible.map(([name])=>name),[answer('bakery',0)])
})
test('Lighthouse: sender and swap',()=>{
 const stations=['Hafen','Leuchtturm','Mole']
 const plan=['Nele','Jule','Tom']
 ;[plan[1],plan[2]]=[plan[2],plan[1]]
 const sender=['.-.','-..','-.-'].indexOf('-..')
 assert.ok(answer('light',0).endsWith(stations[sender]))
 assert.equal(answer('light',1),plan[sender])
})
test('Train and villa: convert to the witness clock before comparing intervals',()=>{
 const matching=(t,windows)=>windows.filter(([,a,b])=>t>=a&&t<b).map(([name])=>name)
 const seats=permutations([12,21,33]).filter(([ida,ruth,leo])=>ida===12&&leo===ruth+12)
 assert.deepEqual(seats,[[12,21,33]])
 const visitors=Object.fromEntries(seats[0].map((n,i)=>[n,['Ida','Ruth','Leo'][i]]))
 assert.deepEqual(matching(22-7-3,[[visitors[21],10,14],[visitors[12],3,8],[visitors[33],16,23]]),[answer('train',1)])
 assert.deepEqual(matching(14-4,[['Vera',7,12],['Livia',3,8],['Bruno',13,18]]),[answer('villa',0)])
})
test('Opera: exactly one truthful witness and one culprit',()=>{
 const names=['Pia','Oskar','Eva']
 const rows=names.map(n=>[n,names.filter((_,i)=>[n!=='Pia',n!=='Oskar',n==='Pia'][i])])
 assert.deepEqual(rows.filter(([,trueNames])=>trueNames.length===1),[[answer('opera',0),[answer('opera',1)]]])
 assert.equal([4,1,3].map(n=>' UGTHOLE'[n]).join(''),answer('opera',2))
})
test('Museum: match the increase, then assign the lightest crate',()=>{
 const crates=[['Rot',2000,2000],['Blau',2100,2100],['Gelb',1800,1980]]
 const matching=crates.filter(([,a,b])=>b-a===180)
 assert.equal(matching.length,1)
 assert.equal(matching[0][0],answer('museum',0))
 assert.equal(matching[0][1],Math.min(...crates.map(c=>c[1])))
 assert.equal(answer('museum',1),'Ida')
})
function permutations(xs){
 if(!xs.length)return [[]]
 return xs.flatMap(x=>permutations(xs.filter(y=>y!==x)).map(rest=>[x,...rest]))
}
test('Observatory: exactly one solution among 576 combinations',()=>{
 const possibilities=[]
 const timeMinutes=22*60+20-((20*60+10)-(19*60+55))
 const shift=Math.floor(timeMinutes/60)-21
 for(const subjects of permutations(['Sternhaufen','Mond','Komet','Galaxie'])){
  for(const names of permutations(['Alma','Berta','Ciro','Erik'])){
   const k=subjects.indexOf('Komet'), g=subjects.indexOf('Galaxie')
   if(k!==shift || g!==k+1)continue
   if(names.indexOf('Ciro')!==subjects.indexOf('Sternhaufen')+1)continue
   if(names.indexOf('Alma')<=g || names.indexOf('Berta')+2!==names.indexOf('Erik'))continue
   possibilities.push([subjects.join(' · '),names[k],names[23-21]+' – '+names.join(' · ')])
  }
 }
 assert.deepEqual(possibilities,[[0,1,2].map(i=>answer('stars',i))])
})

test('Garden and ship: distinct marks and verified alibis',()=>{
 const stars=['Emil','Lotte'], small=['Finn','Lotte']
 assert.deepEqual(small.filter(n=>stars.includes(n)),[answer('garden',0)])
 const targets={132:'Salzpier',321:'Nebelbucht',312:'Möwenkai'}
 const code=['Anker','Welle','Stern'].map(s=>['','Stern','Welle','Anker'].indexOf(s)).join('')
 assert.equal(targets[code],answer('ship',0))
 const minute=2*5
 const away={Mats:[0,12],Holm:[9,30],Ada:[8,13]}
 const possible=find('ship').questions[1][1].filter(n=>!away[n]||minute<away[n][0]||minute>away[n][1])
 assert.deepEqual(possible,[answer('ship',1)])
})
test('Alps: room constraints and both witnessed exchanges',()=>{
 const valid=permutations([11,12,13,14]).filter(([s,m,n,d])=>s===m+1&&d%2===0&&Math.abs(d-n)>1)
 assert.equal(valid.length,1)
 const keys=valid[0],who=['Sepp','Mira','Nils','Dora']
 const trace=2*5+3
 assert.equal(who[keys.indexOf(trace)],answer('alps',0))
 const swap=(i,j)=>{[keys[i],keys[j]]=[keys[j],keys[i]]}
 swap(keys.indexOf(11),keys.indexOf(14))
 swap(0,3)
 assert.equal(who[keys.indexOf(trace)],answer('alps',1))
})
test('Radio: enumerate durations, walking time and camera constraints',()=>{
 const durations={Wind:4,Glas:3,Flut:6,Nacht:5}
 const valid=[]
 for(const tracks of permutations(Object.keys(durations))){
  const i=x=>tracks.indexOf(x)
  if(i('Nacht')<i('Wind')||i('Glas')===0||i('Flut')!==i('Glas')+1)continue
  let t=0
  const crime=tracks.find(song=>{const start=t;t+=durations[song];return start<=8&&t>=12})
  if(!crime)continue
  for(const people of permutations(['Theo','Luz','Otto','Ellen'])){
   const j=x=>people.indexOf(x)
   if(!['Wind','Nacht'].includes(tracks[j('Otto')])||j('Ellen')>j('Theo')||j('Luz')!==j('Theo')+1||j('Otto')>j('Luz'))continue
   valid.push([tracks.join(' · '),people[i(crime)],crime])
  }
 }
 assert.deepEqual(valid,[[answer('radio',0),answer('radio',1),'Flut']])
})
test('Every case has a substantial four-paragraph opening',()=>{
 for(const c of cases){
  assert.ok(c.story.split(/\s+/).length>=140)
  assert.equal(c.story.split('\n\n').length,4)
 }
})
