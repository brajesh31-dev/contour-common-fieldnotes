export function match(entries,season='',kind='',query=''){const q=String(query).slice(0,120).trim().toLowerCase();return entries.filter(e=>(!season||e.season===season)&&(!kind||e.kind===kind)&&(!q||[e.title,e.intro,e.season,e.kind].join(' ').toLowerCase().includes(q)))}
export function normalize(value,ids){return [...new Set(Array.isArray(value)?value:[])].filter(x=>typeof x==='string'&&ids.includes(x))}
export function toggle(value,id,ids){const list=normalize(value,ids);return !ids.includes(id)?list:list.includes(id)?list.filter(x=>x!==id):[...list,id]}
