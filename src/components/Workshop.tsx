import {useState} from 'react'
import {ArrowUpRight,Braces,Server,BrainCircuit,Cloud,Cpu,Mail,Package,Wrench,Briefcase,FileSearch,Receipt,Container} from 'lucide-react'
import {systems,System} from '../data/archive'
import {profileData} from '../data/profile'
import {motion,useReducedMotion} from 'framer-motion'

type Open={open:(project:System)=>void}
const payloads=[FileSearch,Receipt,Package,Container,Wrench,Briefcase,Mail]
export function Buddy({job,wave=false}:{job:number,wave?:boolean}){
 const Item=payloads[job]
 return <svg className={'buddy '+(wave?'waving':'')} viewBox="0 0 154 114" aria-hidden="true" fill="#fffaf0" stroke="#151d31" strokeWidth="3.5" strokeLinecap="round">
 <path d="M70 28Q69 8 93 9" fill="none"/><circle cx="94" cy="9" r="6" fill="#ff613c"/>
 <g className="arm"><path d="M45 83Q15 93 15 58" strokeWidth="10" fill="none"/><path d="M5 46v9q10 14 20 0v-9" fill="none" strokeWidth="7"/></g>
 <rect x="39" y="65" width="61" height="40" rx="17" fill="#ff633a"/>
 <rect x="25" y="22" width="89" height="57" rx="23"/>
 <rect x="35" y="32" width="65" height="37" rx="16" fill="#151d31"/>
 <path d="M53 44v12m28-12v12" stroke="#a4f9d4" strokeWidth="8"/>
 <path d="M56 90h18"/>
 <g className={job===4?'repair':''}><rect x="91" y="56" width="52" height="46" rx="7" fill="#ffd76b" transform="rotate(8 117 79)"/><Item x="102" y="64" width="30" height="30" strokeWidth="2" color="#151d31"/></g>
 </svg>
}

const drawers=[
 {name:'Programming',Icon:Braces,tools:['Python','TypeScript','JavaScript','React','LocalStorage','Tries','KMP','Rabin-Karp']},
 {name:'Backend',Icon:Server,tools:['FastAPI','PostgreSQL','Node.js','Express','MongoDB','Webhooks','Gmail OAuth2','JSON-RPC']},
 {name:'AI & ML',Icon:BrainCircuit,tools:['Machine learning','LLMs','MCP','Scikit-Learn','Pandas','NumPy']},
 {name:'Infrastructure',Icon:Cloud,tools:['Docker','CI/CD','Firebase']},
 {name:'Embedded',Icon:Cpu,tools:['STM32','Bluetooth','Kotlin']}
]
export function Toolbox({open}:Open){
 const [active,set]=useState(1)
 const [skill,pick]=useState('FastAPI')
 const drawer=drawers[active]
 return <div className="toolshop">
 <div className="drawers">{drawers.map(({name,Icon},i)=><button key={name} aria-pressed={active===i} onClick={()=>{set(i);pick(drawers[i].tools[0])}}><Icon size={26}/>{name}<span>0{i+1}</span></button>)}</div>
 <div className="tray" key={active}>
 <small>{drawer.name} / choose a tool</small>
 <div className="actions">{drawer.tools.map(t=><button key={t} aria-pressed={skill===t} onClick={()=>pick(t)}>{t}</button>)}</div>
 <div aria-live="polite"><small>Where I used {skill}</small>
 {systems.filter(s=>s.stack.includes(skill)).map(s=><button className="evidence" key={s.name} onClick={()=>open(s)}>{s.name}<ArrowUpRight size={19}/></button>)}</div>
 </div></div>
}
export function Personal(){
 return <article className="personal">
 <figure><img src={profileData.portraitUrl} alt="Narasimha Tanmai Kumar"/><figcaption>Coimbatore · Class of 2028</figcaption></figure>
 <div><small>Field notes / Amrita</small><h3>Away from the terminal</h3>
 <p>I’m Narasimha, a computer science student in Coimbatore. I like the moment a program has to deal with something I can hold in my hands.</p>
 <p>Take a parcel. The tracking page might say “delivered”, but it can’t tell me if the box was opened along the way. That question got me working with a tiny switch, a motion sensor and an Android phone.</p>
 <h4>What if the phone walks away?</h4>
 <p>The Bluetooth connection can drop. I built the gateway to reconnect, but reconnecting alone can’t recover missing readings. The next thing I want to try is saving those events on the device.</p>
 <span className="scribble">Still learning how to make things fail gracefully.</span></div>
 </article>
}

export function Headline(){
 const reduced=useReducedMotion()
 let count=0
 function letters(text:string){return Array.from(text).map(c=>{
 const id=count++
 return <motion.span key={id} initial={reduced?false:{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:id*.014,duration:.23}}>{c===' '?'\u00a0':c}</motion.span>
 })}
 return <h1 className="headline" aria-label="I build things. Sometimes they think."><span aria-hidden>{letters('I build things.')}<br/>{letters('Sometimes')}<br/>{letters('they ')}<em>{letters('think')}<svg viewBox="0 0 240 24"><path d="M3 19Q92 -2 235 8Q141 6 54 21"/></svg></em><b>.</b></span></h1>
}
