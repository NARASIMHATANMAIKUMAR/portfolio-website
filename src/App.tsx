import {Settings,Now,Evidence,useMotionDetails} from './components/Byte'
import {Buddy,Headline,Toolbox,Personal} from './components/Workshop'
import {Flow} from './components/Flow'

import {Features} from './components/Features'
import {useEffect,useRef,useState} from 'react'
import {ArrowUpRight,ArrowDown,Download,Menu,X,Asterisk,Copy,Mail} from 'lucide-react'
import {chapters,systems,years,roles,logs,System} from './data/archive'
import {profileData as p} from './data/profile'
import {skillsData} from './data/skills'
import {Courier} from './components/Courier'

const external={target:'_blank',rel:'noopener noreferrer'}
const number=(i:number)=>String(i+1).padStart(2,'0')
const phone='+91-8919885933'
function Email(){
 return <a className="emailMe" href={'mailto:'+p.email}><Mail size={17}/> Email me</a>
}
function Resumes(){
 return <div className="actions">{roles.map(role=><a key={role} download href={'/Narasimha_Tanmai_Kumar_'+role.replace(' ','_')+'_Intern.pdf'}>{role} <Download size={15}/></a>)}</div>
}
function Study({project:s,close}:{project:System,close:()=>void}){
 const dialog=useRef<HTMLDialogElement>(null)
 useEffect(()=>{const el=dialog.current!;el.showModal();return ()=>el.close()},[])
 return <dialog ref={dialog} aria-labelledby="title" onCancel={close} onClick={e=>{if(e.target===dialog.current)close()}}>
 <article><button className="close" aria-label="Close case study" onClick={close}><X/></button>
 <small>Case study / {number(systems.indexOf(s))}</small><h2 id="title">{s.name}</h2>
 <p>{s.problem}</p><a {...external} href={s.url}>{s.label} <ArrowUpRight/></a>
 <Evidence s={s}/><Flow s={s}/>
 {['Architecture & trade-offs','Verification & limitations','Next experiment'].map((v,i)=><div key={v}><small>{v}</small><p>{[s.decision,s.check,s.next][i]}</p></div>)}
 <small>{s.stack.join(' / ')}</small></article></dialog>
}
export default function App(){
 useMotionDetails()
 const [menu,show]=useState(false),[current,mark]=useState(0)
 const [selected,open]=useState<System>(),[year,change]=useState(2)
 const [waving,wave]=useState(false)
 const [message,notify]=useState('')
 useEffect(()=>{
  const track=()=>mark(chapters.reduce((n,_,i)=>document.getElementById('c'+i)!.getBoundingClientRect().top<innerHeight*.45?i:n,0))
  track();window.addEventListener('scroll',track,{passive:true})
  return ()=>window.removeEventListener('scroll',track)
 },[])
 const title=(i:number)=><><small>{number(i)} &nbsp; / &nbsp; {['','The builds','Behind the code','My story','Toolbox'][i]}</small><h2>{['','Selected work','Engineering notes','Timeline','Skills in practice'][i]}</h2></>
 return <div onClick={e=>{if((e.target as Element).closest('.emailMe')){wave(true);setTimeout(()=>wave(false),1800)}}}>
 {waving&&<div className="farewell"><Buddy job={6} wave/>Talk soon!</div>}
 <header><a className="brand" href="#c0" onClick={()=>show(false)}><Asterisk size={39} strokeWidth={3.8}/> narasimha.dev</a>
 <nav className={menu?'expanded':''}>{chapters.slice(1).map((v,i)=><a key={v} onClick={()=>show(false)} className={current===i+1?'lit':''} href={'#c'+(i+1)}>{['Work','Notes','Timeline','Skills','Contact'][i]}</a>)}</nav>
 <Settings/><Email/><button className="mobile" aria-label="Menu" aria-expanded={menu} onClick={()=>show(!menu)}>{menu?<X/>:<Menu/>}</button></header>
 <main>
 <section id="c0">
 <div className="intro">
 <div className="hello"><img src={p.portraitUrl} alt=""/><div><strong>Hey, I’m Narasimha.</strong><div className="status"><span/> Open to internships</div></div></div>
 <Headline/>
 <div className="focusLine">Python Backend · AI Engineering · Autonomous Systems</div>
 <p>I built SnipeIt to help me find internships and Smart Parcel to tell me when a package gets dropped.</p>
 <div className="actions"><a className="primary" href="#c1">View projects <ArrowDown size={18}/></a><a download href="/resume.pdf">Résumé <Download size={17}/></a></div>
 </div>
 <Courier open={open}/>
 <footer><span>Coimbatore, India</span><span>Computer Science · Amrita University</span><a href={p.github} {...external}>GitHub ↗</a><a href={p.linkedin} {...external}>LinkedIn ↗</a></footer>
 </section>
 <Now/>
 <section id="c1">{title(1)}
 <Features open={open}/>
 {systems.map((s,i)=>i<3?null:<div className="row" key={s.name}><small>{number(i)}</small><button onClick={()=>open(s)}>{s.name}<ArrowUpRight/></button><div>{s.problem}<small>{s.stack.slice(0,4).join(' · ')}</small></div><a {...external} href={s.url}>{s.label} ↗</a></div>)}</section>
 <section id="c2"><div className="sectionTitle"><div>{title(2)}</div><Buddy job={4}/></div>{logs.map(([i,q,a])=><details key={q}><summary>{q}</summary><p>{a} {systems[i].decision}</p><p>{systems[i].check}</p><button onClick={()=>open(systems[i])}>Inspect {systems[i].name} ↗</button></details>)}</section>
 <section id="c3">{title(3)}<Personal/><div id="about" className="rail">{years.map(([v],i)=><div key={v}><button aria-pressed={year===i} onClick={()=>change(i)}>{v}</button></div>)}</div>
 <article key={year} aria-live="polite"><h3>{years[year][1]}</h3><p>{years[year][2]}</p></article></section>
 <section id="c4"><div className="sectionTitle"><div>{title(4)}</div><Buddy job={5}/></div><Toolbox open={open}/>
 <details><summary>Full skills inventory</summary>{skillsData.map(g=><div key={g.id}><h3>{g.name}</h3>{g.skills.map(v=><p key={v.name}>{v.name} · {v.level}</p>)}</div>)}</details></section>
 <section id="c5"><small>06 / Contact</small><h2>What are you building<b>?</b></h2><p>Hiring an intern, working on a side project, or curious how something here works? I’d love to hear from you.</p><Email/>
 <div className="split"><div><h3>Bammidi Narasimha Tanmai Kumar</h3><p>{p.education} · 2024–2028<br/>{p.institution}</p>
 <p>Digital – Certified Intelligent Data Center – O&M<br/>IITM Pravartak, SWAYAM Plus & Vertiv · Sep–Oct 2026</p>
 <Resumes/>
 {[p.email,phone].map((v,i)=><div className="contact" key={v}><a href={(i?'tel:':'mailto:')+v}>{v}</a><button aria-label={'Copy '+v} onClick={async()=>{try{await navigator.clipboard.writeText(v);notify('Copied '+v)}catch{notify('Select and copy '+v)}}}><Copy size={16}/></button></div>)}
 <div role="status">{message}</div><div className="actions">{[p.github,p.githubAccount2,p.linkedin].map((url,i)=><a key={url} {...external} href={url}>{['GitHub','GitHub II','LinkedIn'][i]} ↗</a>)}</div></div>
 <Buddy job={6} wave={waving}/></div>
 <footer>Narasimha Tanmai Kumar · Coimbatore<button onClick={()=>window.dispatchEvent(new Event('byte-terminal'))}>/ Byte terminal</button><a href="#c0">Back to top ↑</a></footer></section>
 </main>{selected&&<Study project={selected} close={()=>open(undefined)}/>}</div>
}

