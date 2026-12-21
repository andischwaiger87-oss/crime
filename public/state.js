export function fresh(){
  return {seen:[], answers:[], notes:'', finished:false}
}
export function score(file, game){
  const correct = file.questions.filter((q,i)=>isRight(q,game.answers[i])).length
  const cost = Math.max(0,game.seen.length-6)
  return { correct, cost, points:Math.max(0,[0,4,7,10][correct]-cost) }
}
export function load(){
  const blank = {games:{}, bookmarks:[], best:{}, sound:false}
  try {
    const data=JSON.parse(localStorage.getItem('casewright-v1') ?? localStorage.getItem('crime-v1') ?? localStorage.getItem('tatspur-v1'))
    if(data?.games && data.best && Array.isArray(data.bookmarks)) return data
  } catch { /* Storage may be disabled. */ }
  return blank
}
export function save(state){
  try { localStorage.setItem('casewright-v1', JSON.stringify(state)) }
  catch { document.querySelector('#status').textContent='Speichern nicht möglich. Dein Fortschritt bleibt nur bis zum Neuladen erhalten.' }
}

// A timeline answer is stored as individual choices, including partial drafts.
export function describe(q,answer){
  if(!q[4])return q[1][answer]
  const order=answer.slice(0,4).join(' · ')
  return q[4].culprit ? answer[4]+' – '+order : order
}
export function isRight(q,answer){
  return answer!=null && describe(q,answer)===q[1][q[2]]
}
