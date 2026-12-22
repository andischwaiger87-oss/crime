// A small shared set of line icons, rendered locally.
const paths = {
  music:'M9 17V5l12-2v12M9 9l12-2M9 17a3.5 3 0 1 1-7 0 3.5 3 0 1 1 7 0M21 15a3.5 3 0 1 1-7 0 3.5 3 0 1 1 7 0',
  musicOff:'M3 3l18 18M9 17v-6M11 5l10-2v11M14 8l7-1M9 17a3.5 3 0 1 1-7 0 3.5 3 0 1 1 7 0',
  eye:'M2 12Q12 -3 22 12Q12 27 2 12ZM15 12a3 3 0 1 1-6 0a3 3 0 1 1 6 0',
  eyeOff:'M3 3l18 18M10 5Q17 4 22 12L19 16M5 8L2 12Q8 21 16 18M9 10Q8 15 14 15',
  minus:'M5 12h14',plus:'M5 12h14M12 5v14',
  play:'M6 4l13 8L6 20z',pause:'M6 4h4v16H6z M14 4h4v16h-4z',stop:'M5 5h14v14H5z',
  expand:'M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6',shrink:'M3 9h6V3m6 0v6h6M3 15h6v6m6 0v-6h6',
  grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  folder:'M2 7V5a1 1 0 0 1 1-1h6l3 3h9a1 1 0 0 1 1 1v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2Z M2 10h20',
  save:'M6 3h12a1 1 0 0 1 1 1v17l-7-4.5L5 21V4a1 1 0 0 1 1-1Z',
  book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
  trophy:'M6.5 3h11v5Q17.5 15 12 15T6.5 8ZM6 5H2Q2 12 8 12M18 5h4q0 7-6 7m-4 3v4m-5 2h10m-8 0 2-2h2l2 2',
  mute:'M3 9h4l5-5v16l-5-5H3z M16 10l5 5m0-5-5 5',
  sound:'M3 9h4l5-5v16l-5-5H3z M16 8q4 4 0 8m3-11q7 7 0 14',
  clock:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0 M12 6v6l4 2',
  age:'M15 8a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0 M2 21q0-6 8.5-6t8.5 6 M18 4q6 4 0 8m1 3q4 1 4 6',
  arrow:'M3 12h17m-7-7 7 7-7 7',back:'M21 12H4m7 7-7-7 7-7',prev:'m15 6-6 6 6 6',next:'m9 6 6 6-6 6',down:'m6 9 6 6 6-6',
  close:'m6 6 12 12M6 18 18 6',check:'m4 12 5 5L20 6',
  search:'M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-2 6 6 6',
  notes:'M6 3h14v18H6Zm-3 4h5m-5 5h5m-5 5h5m3-10h5m-5 4h4',
  bulb:'M9 18c0-5-4-4-4-9a7 7 0 0 1 14 0c0 5-4 4-4 9Zm1 3h4',
  star:'m12 2 3 6.5 7 1-5 5 1.2 7L12 18l-6.2 3.5L7 14.5l-5-5 7-1Z',
  reset:'M4 10a8.5 8.5 0 1 1 1.5 7M4 4v6h6',
  filter:'M3 7h3m5 0h10M3 17h10m5 0h3M6 7a2.5 2.5 0 1 1 5 0 2.5 2.5 0 1 1-5 0m7 10a2.5 2.5 0 1 1 5 0 2.5 2.5 0 1 1-5 0'
}
export function icon(name,size=20,fill=false){
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${fill?'currentColor':'none'}" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`
}
