import {scripts} from '../public/narration.js'
import {createHash} from 'node:crypto'
import {readFile, writeFile, rename, mkdir} from 'node:fs/promises'
import {createInterface} from 'node:readline/promises'
import {Writable} from 'node:stream'
import {pathToFileURL} from 'node:url'

const voice='x4B5EcWcjHf76b1XEVT1'
const model='eleven_multilingual_v2'
const format='mp3_44100_128'
const hash=data=>createHash('sha256').update(data).digest('hex')
const mp3=bytes=>bytes.length>1000 && (bytes.toString('ascii',0,3)==='ID3' || (bytes[0]===255 && (bytes[1]&224)===224))
async function atomic(path,content){
 await writeFile(path+'.part',content)
 await rename(path+'.part',path)
}
export async function plan(dir='public/audio',selection=''){
 const index=dir+'/catalog.json'
 await mkdir(dir,{recursive:true})
 const catalog=JSON.parse(await readFile(index,'utf8').catch(e=>{if(e.code==='ENOENT')return '{}';throw e}))
 const jobs=[]
 let found=false
 for(const [id,text] of Object.entries(scripts)){
  if(selection && selection!==id && !id.startsWith(selection+'-'))continue
  found=true
  const source=hash(JSON.stringify([voice,model,format,text]))
  const path=dir+'/'+id+'.mp3'
  const meta=catalog[id]
  if(meta?.source===source){
   const file=await readFile(path).catch(e=>{if(e.code!=='ENOENT')throw e})
   if(file && mp3(file) && hash(file)===meta.sha256)continue
  }
  jobs.push({id,text,source,path})
 }
 if(!found)throw Error('Unbekannter Fall oder Abschnitt.')
 return {index,catalog,jobs,chars:jobs.reduce((sum,j)=>sum+j.text.length,0)}
}
export async function generate({index,catalog,jobs},key,send=fetch){
 if(!key)throw Error('Es fehlt ein Schlüssel.')
 for(const [i,{id,text,source,path}] of jobs.entries()){
  const response=await send('https://api.elevenlabs.io/v1/text-to-speech/'+voice+'?output_format='+format,{
    method:'POST',redirect:'error',signal:AbortSignal.timeout(120000),
    headers:{'xi-api-key':key,'Content-Type':'application/json',Accept:'audio/mpeg'},
    body:JSON.stringify({model_id:model,text})
  })
  if(!response.ok)throw Error('ElevenLabs meldet HTTP '+response.status+' für '+id+'. Bitte Berechtigung, Stimme und Guthaben prüfen.')
  const bytes=Buffer.from(await response.arrayBuffer())
  if(!mp3(bytes))throw Error('Ungültige MP3 bei '+id+'.')
  await atomic(path,bytes)
  catalog[id]={source,sha256:hash(bytes)}
  await atomic(index,JSON.stringify(catalog,null,2)+'\n')
  console.log((i+1)+'/'+jobs.length+' · '+id+'.mp3')
 }
}
async function prompt(label,secret=false){
 if(!process.stdin.isTTY)throw Error('Zur Eingabe bitte ein interaktives Terminal öffnen.')
 const output=secret?new Writable({write(chunk,encoding,next){next()}}):process.stdout
 const rl=createInterface({input:process.stdin,output,terminal:true,historySize:0})
 process.stdout.write(label)
 try{return (await rl.question('')).trim()}
 finally{rl.close();if(secret)console.log()}
}
async function main(){
 const args=process.argv.slice(2)
 const selection=args.find(a=>!a.startsWith('--'))||''
 const batch=await plan('public/audio',selection)
 console.log('Casewright · '+voice+' · '+model)
 console.log('Offen: '+batch.jobs.length+' MP3s · '+batch.chars+' Textzeichen.')
 if(!batch.jobs.length)return
 if(args.includes('--check')){process.exitCode=1;return}
 if(!args.includes('--generate'))return
 if(await prompt('Die Erstellung verbraucht ElevenLabs-Credits. Zum Start JA tippen: ')!=='JA')return
 const key=await prompt('ElevenLabs-Schlüssel (verdeckt): ',true)
 await generate(batch,key)
}
if(import.meta.url===pathToFileURL(process.argv[1]).href){
 main().catch(e=>{console.error(e.message);process.exitCode=1})
}
