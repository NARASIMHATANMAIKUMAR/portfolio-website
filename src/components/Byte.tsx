import {useEffect,useRef,useState} from 'react'
import {Moon,Sun,Terminal,X,ArrowUpRight} from 'lucide-react'
import {profileData as p} from '../data/profile'
import {systems,System} from '../data/archive'
import dashboard from '../data/parcel.html?raw'

export function Settings(){
 const [night,set]=useState(()=>{
  try{return localStorage.getItem('ntk-theme')==='night'}catch{return false}
 })
 const [visible,toggle]=useState(false)
 useEffect(()=>{const show=()=>toggle(true);window.addEventListener('byte-terminal',show);return ()=>window.removeEventListener('byte-terminal',show)},[])
 const [answer,say]=useState('Type a command or pick one below.')
 const shell=useRef<HTMLDialogElement>(null)
 const input=useRef<HTMLInputElement>(null)
 useEffect(()=>{
  document.documentElement.classList.toggle('night',night)
  try{localStorage.setItem('ntk-theme',night?'night':'day')}catch{}
 },[night])
 useEffect(()=>{
  function shortcut(e:KeyboardEvent){
   if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!document.querySelector('dialog[open]')&&!(e.target as HTMLElement).closest('input,textarea,[contenteditable]')){
    e.preventDefault();toggle(true)
   }
  }
  window.addEventListener('keydown',shortcut)
  return ()=>window.removeEventListener('keydown',shortcut)
 },[])
 useEffect(()=>{
  if(visible){shell.current?.showModal();input.current?.focus()}
  else shell.current?.close()
 },[visible])
 const links:Record<string,string>={about:'#c3',projects:'#c1',skills:'#c4',contact:'#c5',resume:'/resume.pdf'}
 function run(value:string){
  const key=value.toLowerCase().trim()
  if(input.current)input.current.value=''
  if(key==='theme'){set(!night);say(night?'Morning, Narasimha!':'Night shift activated.');return}
  if(key==='byte'){say('Beep! You found my secret command. My favourite snack is a byte-sized cookie.');return}
  if(!Object.hasOwnProperty.call(links,key)){say('Try projects, about, skills, resume, contact or theme.');return}
  toggle(false)
  if(key==='resume'){const a=document.createElement('a');a.href=links[key];a.download='resume.pdf';document.body.append(a);a.click();a.remove()}
  else requestAnimationFrame(()=>document.querySelector(links[key])?.scrollIntoView())
 }
 return <div className="settings">
 <button aria-label="Night mode" aria-pressed={night} title="Switch theme" onClick={()=>set(!night)}>{night?<Sun size={19}/>:<Moon size={19}/>}</button>
 <button className="shellButton" aria-label="Open Byte terminal" title="Byte terminal (/)" onClick={()=>toggle(true)}><Terminal size={19}/></button>
 <dialog ref={shell} className="shell" aria-label="Byte terminal" onCancel={()=>toggle(false)} onClick={e=>{if(e.target===shell.current)toggle(false)}}>
 <article><button className="close" aria-label="Close terminal" onClick={()=>toggle(false)}><X/></button>
 <strong>byte@narasimha.dev ~</strong><p role="status">{answer}</p>
 <form onSubmit={e=>{e.preventDefault();run(input.current?.value||'')}}><label>$ <input ref={input} aria-label="Portfolio command" placeholder="projects" autoComplete="off"/></label></form>
 <div className="actions">{[...Object.keys(links),'theme'].map(k=><button key={k} onClick={()=>run(k)}>{k}</button>)}</div>
 </article></dialog></div>
}

export function Now(){
 const [recent,update]=useState<{name:string,date:string,url:string}>()
 useEffect(()=>{
  const abort=new AbortController()
  fetch('https://api.github.com/users/NARASIMHATANMAIKUMAR/repos?sort=pushed&per_page=10',{signal:abort.signal,credentials:'omit',referrerPolicy:'no-referrer'})
    .then(r=>r.ok?r.json():[]).then(data=>{
     const item=data.find((v:{fork:boolean,pushed_at:string})=>!v.fork&&v.pushed_at)
     if(item&&/^[\w.-]+$/.test(item.name))update({name:item.name,date:new Date(item.pushed_at).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}),url:p.github+'/'+item.name})
    }).catch(()=>{})
  return ()=>abort.abort()
 },[])
 return <aside className="now"><div><small>Currently building</small><h3>This portfolio</h3><p>I’m turning backend decisions into demos you can try in a browser.</p></div>
 <div><small>Learning</small><h3>Reliable event handling</h3><p>How do you replay a failed request without doing the work twice?</p></div>
 <div><small>{recent?'Last public push · '+recent.date:'Public projects'}</small><a {...{target:'_blank',rel:'noopener noreferrer'}} href={recent?.url||p.github+'?tab=repositories'}>{recent?.name||'See activity on GitHub'} <ArrowUpRight size={18}/></a></div></aside>
}

function ParcelPreview(){
 const [frame,set]=useState(0)
 const [playing,play]=useState(false)
 useEffect(()=>{
  if(!playing)return
  const id=setTimeout(()=>{if(frame===2)play(false);else set(frame+1)},2100)
  return ()=>clearTimeout(id)
 },[playing,frame])
 let page=dashboard
 if(frame>=1)page=page.replace('M0 16H200','M0 16H75L80 20 85 2 88 21 93 7 98 16H200').replace('shake-step active low','shake-step').replace('id="shakeStepIntense" class="shake-step"','id="shakeStepIntense" class="shake-step active intense"').replace('id="motionScore" class="metric-value">0','id="motionScore" class="metric-value">92').replace('Peak: 0','Peak: 92').replace('>Stable<','>Impact<')
 if(frame===2)page=page.replace('security-state-text">SECURE','security-state-text alert">OPEN').replace('id="openCount" class="metric-value">0','id="openCount" class="metric-value">1').replace('security-badge secure','security-badge open').replace('>None<','>Just now<')
 return <div className="previewPane"><small>Original dashboard layout · simulated readings</small>
 <div className="parcelFrame"><iframe sandbox="" srcDoc={page} title="Smart Parcel dashboard preview" tabIndex={-1}/></div>
 <div className="actions"><button onClick={()=>{if(frame===2){set(0);play(true)}else play(!playing)}}>{frame===2?'Replay':playing?'Pause':'Play walkthrough'}</button>
 {['Sealed','Impact','Opened'].map((v,i)=><button key={v} aria-pressed={frame===i} onClick={()=>{set(i);play(false)}}>{v}</button>)}</div></div>
}

export function Evidence({s}:{s:System}){
 if(s===systems[2])return <ParcelPreview/>
 if(s===systems[1])return <div className="proof"><small>Repository benchmark · 1,000 transactions</small><strong>+62.5% utility</strong><p>₹877,750 baseline → ₹1,426,800 in the frozen benchmark. This measures utility after churn exposure and action costs, not live revenue.</p><a target="_blank" rel="noopener noreferrer" href={s.url+'#frozen-benchmark-results-1000-transactions'}>Check the numbers ↗</a></div>
 if(s===systems[0])return <div className="proof"><small>Inside the code</small><p>Greenhouse, Lever and Ashby listings pass through a deduplication step before the matcher checks job requirements.</p><a href={s.url+'#architecture-modules'} target="_blank" rel="noopener noreferrer">Browse the modules ↗</a></div>
 return null
}

export function useMotionDetails(){
 useEffect(()=>{
  const media=matchMedia('(prefers-reduced-motion: no-preference) and (pointer:fine)')
  let last:HTMLElement|null=null
  function reset(){last?.style.removeProperty('translate');last=null}
  function move(e:PointerEvent){
   const el=(e.target as HTMLElement).closest<HTMLElement>('.emailMe,.intro .primary,.studyLink')
   if(last!==el)reset()
   if(!media.matches||!el)return
   const r=el.getBoundingClientRect()
   el.style.translate=((e.clientX-r.left-r.width/2)*.055)+'px '+((e.clientY-r.top-r.height/2)*.1)+'px'
   last=el
  }
  document.addEventListener('pointermove',move);window.addEventListener('blur',reset)
  return ()=>{reset();document.removeEventListener('pointermove',move);window.removeEventListener('blur',reset)}
 },[])
}
