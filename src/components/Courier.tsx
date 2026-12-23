import {useEffect,useRef,useState} from 'react'
import {ArrowUpRight,RefreshCw} from 'lucide-react'
import {systems,System} from '../data/archive'

const jobs=[
 ['Find an internship','140+ feeds','SnipeIt matches listings to my experience.'],
 ['Replay a payment','1 job only','VALTIX ignores the duplicate notification.'],
 ['Check a parcel','Lid open','A reed switch tells Smart Parcel the box was opened.']
]

export function Courier({open}:{open:(s:System)=>void}){
 const [visits,tap]=useState(0)
 const [index,change]=useState(0)
 const [sleep,rest]=useState(false)
 const face=useRef<SVGGElement>(null)
 const art=useRef<SVGSVGElement>(null)
 useEffect(()=>{
  const reduce=matchMedia('(prefers-reduced-motion: reduce)')
  let timer:number
  const wake=(event?:Event)=>{
   clearTimeout(timer)
   rest(false)
   if(reduce.matches)return
   if(event instanceof PointerEvent && art.current){
    const r=art.current.getBoundingClientRect()
    const x=event.clientX-r.left-r.width*.47,y=event.clientY-r.top-r.height*.38
    art.current.style.setProperty('--drift',Math.max(-9,Math.min(9,x/36))+'px')
    const k=Math.max(90,Math.hypot(x,y))
    face.current?.setAttribute('transform','translate('+x/k*12+' '+y/k*9+')')
   }
   timer=window.setTimeout(()=>rest(true),14000)
  }
  wake()
  const events=['pointermove','pointerdown','keydown','scroll']
  events.forEach(type=>window.addEventListener(type,wake,{passive:true}))
  return ()=>{clearTimeout(timer);events.forEach(type=>window.removeEventListener(type,wake))}
 },[])
 function next(){tap(v=>v+1);change(i=>(i+1)%jobs.length)}
 return <figure className={sleep?"courier resting":"courier"}>
 <div className="speech" aria-live="polite" key={visits}>{sleep?'Zzz…':visits>0&&visits%5===0?'Psst… press / and type byte.':visits===0?'Hi, I’m Byte! Tap me.':['Found a match!','Just one job. Promise.','Someone opened it!'][index]}</div>
 <button className="bot" onClick={next} aria-label="Give the robot another task">
 <svg ref={art} viewBox="0 0 560 470" aria-hidden="true" fill="#fff9e9" stroke="#151d31" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
 <defs>
 <pattern id="mesh" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" stroke="none" fill="#151d31"/></pattern>
 </defs>
 <circle cx="277" cy="222" r="201" fill="#ffd76b" stroke="none"/>
 <path d="M36 265Q-17 360 272 264T510 120" strokeWidth="2" strokeDasharray="5 9" fill="none"/>
 <ellipse cx="283" cy="438" rx="123" ry="12" fill="url(#mesh)" stroke="none"/>
 <path d="M63 101l9 25 24 8-24 8-9 25-8-25-24-8 24-8ZM474 36l6 17 17 6-17 6-6 17-6-17-17-6 17-6Z" fill="#fff" strokeWidth="3"/>
 <g className={sleep?'asleep':'flying'}>
 <g transform="rotate(-8 270 222)">
 <path d="M171 280Q72 267 80 202" fill="none" strokeWidth="34"/>
 <path d="M171 280Q72 267 80 202" fill="none" stroke="#8694aa" strokeWidth="23" strokeDasharray="4 8"/>
 <g transform="translate(82 195) rotate(-25)">
 <rect x="-29" y="-12" width="57" height="29" rx="10" fill="#ff582f"/>
 <path d="M-16 -12Q-50 -40 -23 -67L-14 -50V-38L0 -30 14 -38V-50L23 -67Q50 -40 16 -12Z"/>
 </g>
 <rect x="213" y="331" width="104" height="36" rx="15" fill="#778398"/>
 <path d="M231 372l16 28 16-28 11 43 21-43" fill="#ff582f" strokeWidth="3"/>
 <rect x="158" y="222" width="213" height="126" rx="47" fill="#e33c19"/>
 <rect x="158" y="224" width="185" height="120" rx="43" fill="#ff6036"/>
 <path d="M202 305h55m-55 11h36" strokeWidth="6"/>
 <circle cx="305" cy="306" r="13" fill="#ffd76b"/>
 <path d="M354 287Q418 307 409 252" fill="none" strokeWidth="32"/>
 <path d="M354 287Q418 307 409 252" fill="none" stroke="#8594ad" strokeWidth="21" strokeDasharray="5 8"/>
 <path d="M302 94Q302 42 362 42" fill="none"/>
 <circle cx="366" cy="42" r="16" fill="#ff5830"/>
 <rect x="110" y="81" width="308" height="190" rx="69" fill="#c2ccd7"/>
 <rect x="110" y="81" width="276" height="190" rx="69"/>
 <rect x="365" y="139" width="58" height="81" rx="24" fill="#ff5932"/>
 <path d="M385 162v34m14-34v34"/>
 <rect x="131" y="115" width="216" height="123" rx="53" fill="#151d31"/>
 {sleep?<path d="M165 181q20 16 40 0m56 0q20 16 40 0" stroke="#93efca" fill="none"/>:<g ref={face} fill="#a4f9d4" stroke="none">
 <g className="lids"><rect x="176" y="144" width="29" height="58" rx="14"/><rect x="267" y="144" width="29" height="58" rx="14"/></g>
 </g>}
 <path d={index===2?"M222 208q14 -17 28 0":"M222 201q14 12 28 0"} stroke="#a4f9d4" fill="none" strokeWidth="4"/>
 <path d="M183 100h34" strokeWidth="3"/>
 </g>
 <g transform="translate(346 259) rotate(9)">
 <path d="M0 0h172v122l-14-8-14 8-14-8-14 8-14-8-14 8-14-8-14 8-14-8-14 8-14-8-18 8Z" strokeWidth="3.5"/>
 <g key={index} className="print" fill="#151d31" stroke="none" textAnchor="middle">
 <text x="86" y="35" fontSize="13">JOB / 00{index+1}</text>
 <text x="86" y="66" fontSize="21" fontWeight="bold">{jobs[index][1]}</text>
 {Array.from({length:30},(_,i)=><rect key={i} x={25+i*4} y="81" width={i%3+1} height="15"/>)}
 </g>
 <rect x="49" y="-15" width="64" height="31" rx="14" fill="#ff6036"/>
 <path d="M71 -12V13M92 -12V13" strokeWidth="3"/>
 </g>
 </g>
 {sleep&&<text x="420" y="114" stroke="none" fill="#151d31" fontSize="26">z Z</text>}
 </svg></button>
 <figcaption><div aria-live="polite"><b>{jobs[index][0]}</b><span>{jobs[index][2]}</span></div>
 <div><button onClick={next}><RefreshCw size={15}/> Next task</button>
 <button onClick={()=>open(systems[index])}>{systems[index].name} <ArrowUpRight size={16}/></button></div></figcaption>
 </figure>
}
