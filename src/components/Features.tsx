import {Buddy} from './Workshop'
import {motion,useReducedMotion} from 'framer-motion'
import {useState} from 'react'
import {ArrowUpRight,Package,PackageOpen,RotateCcw,Check,FileText} from 'lucide-react'
import {System,systems} from '../data/archive'

function Match(){
 const [role,select]=useState(0)
 const paths=[['Backend','FastAPI','PostgreSQL','Webhooks'],['ML','Scikit-Learn','Model evaluation','Pandas'],['Embedded','STM32','Bluetooth','Kotlin']]
 return <>
 <div className="switches">{paths.map(([name],i)=><button key={name} aria-pressed={role===i} onClick={()=>select(i)}>{name}</button>)}</div>
 <div className="sheet" key={role} aria-live="polite">
 <FileText size={26}/> <strong>{paths[role][0]} intern</strong>
 <div>Relevant work / {systems[[0,5,2][role]].name}</div>
 {paths[role].slice(1).map(v=><span key={v}><Check size={15}/> {v}</span>)}
 </div></>
}

function Retry(){
 const [count,send]=useState(0)
 return <>
 <div className="receipt" aria-live="polite">
 <span>PAYMENT EVENT / 0042</span>
 <div>Deliveries <b>{count}</b></div>
 <div>Recovery jobs <b>{Math.min(count,1)}</b></div>
 <div>Duplicates ignored <b>{Math.max(0,count-1)}</b></div>
 <strong>{count>1?'Duplicate blocked':count?'Queued once':'Awaiting webhook'}</strong>
 </div>
 <div className="switches"><button onClick={()=>send(n=>n+1)}>{count?'Replay same event':'Send decline'}</button><button onClick={()=>send(0)} aria-label="Reset webhook demo"><RotateCcw size={16}/></button></div></>
}

function Parcel(){
 const [event,record]=useState(0)
 const Icon=event===3?PackageOpen:Package
 return <>
 <div className="monitor" aria-live="polite">
 <Icon key={event} className={'package e'+event} size={94} strokeWidth={1.1}/>
 <svg viewBox="0 0 280 50" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="2" d={['M0 30H280','M0 30H90L99 38 110 3 119 47 128 21 138 35 145 30H280','M0 30H75L150 11H280','M0 35H124V10H280'][event]}/></svg>
 {['Sealed · stable','Impact detected by IMU','Orientation changed','Lid open · reed switch'][event]}</div>
 <div className="switches">{['Reset','Drop','Tilt','Open'].map((label,i)=><button key={label} aria-pressed={i===event} onClick={()=>record(i)}>{label}</button>)}</div></>
}

const features=[
 {name:'Finding my own internship',story:'I built SnipeIt to search 140+ job boards and feeds. The tricky part was adapting my résumé to each role while keeping every claim grounded in work I’d actually done.',hint:'Pick a role to see which experience fits.',Demo:Match},
 {name:'One decline, two notifications',story:'If a payment gateway repeats a message, should the customer face another recovery attempt? In VALTIX, I kept the language model out of payment decisions and made duplicate events safe to replay.',hint:'Send a decline, then replay it.',Demo:Retry},
 {name:'What happened in transit?',story:'A tracking number tells me where a parcel went. I wanted to know if someone opened it or dropped it. I paired an STM32 board with an Android phone to put those events on a map.',hint:'Try a sensor event.',Demo:Parcel}
]
export function Features({open}:{open:(p:System)=>void}){
 const reduced=useReducedMotion()
 return <>{features.map(({name,story,hint,Demo},i)=><motion.article initial={reduced?false:{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.12}} transition={{duration:.45}} className={'feature f'+i} key={name}>
 <div><small>0{i+1} / {systems[i].name}</small><h3>{name}</h3><p>{story}</p>
 <div className="projectLinks"><button className="studyLink" onClick={()=>open(systems[i])}>Inside {systems[i].name} <ArrowUpRight size={18}/></button><a target="_blank" rel="noopener noreferrer" href={systems[i].url}>Source ↗</a></div></div>
 <div className="bench"><Buddy job={i}/><small>Simulation &nbsp; / &nbsp; {hint}</small><Demo/></div>
 </motion.article>)}<h3 className="more">More projects</h3></>
}
