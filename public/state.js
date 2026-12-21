export function fresh(){
  return {seen:[], answers:[], notes:'', finished:false}
}
export function score(file, game){
  const correct = file.questions.filter((q,i)=>game.answers[i]===q[2]).length
  const cost = Math.max(0,game.seen.length-6)
  return { correct, cost, points:Math.max(0,[0,4,7,10][correct]-cost) }
}
export function load(){
  const blank = {games:{}, bookmarks:[], best:{}, sound:false}
  try {
    const data=JSON.parse(localStorage.getItem('tatspur-v1'))
    if(data?.games && data.best && Array.isArray(data.bookmarks)) return data
  } catch { /* Storage may be disabled. */ }
  return blank
}
export function save(state){
  try { localStorage.setItem('tatspur-v1', JSON.stringify(state)) }
  catch { document.querySelector('#status').textContent='Speichern nicht möglich. Dein Fortschritt bleibt nur bis zum Neuladen erhalten.' }
}
