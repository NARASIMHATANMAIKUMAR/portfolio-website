import {useEffect,useState} from 'react'
import {Check,Play,RotateCcw,Package,PackageOpen} from 'lucide-react'
import {System,systems} from '../data/archive'
import {Buddy} from './Workshop'

const cases:Record<string,string[]>={
 VALTIX:['New decline','Duplicate delivery','Policy blocks retry'],
 'Smart Parcel':['Open lid','Drop parcel','Tilt parcel'],
 'ML Evaluation Suite':['Classification','Regression'],
 ZeroOps:['Successful build','Build fails']
}
const results:Record<string,string>={
 'Duplicate delivery':'Already processed. No new recovery job.',
 'Policy blocks retry':'Policy veto. No scoring or retry.',
 'New decline':'Eligible for scoring. Only permitted actions can proceed.',
 'Open lid':'Reed switch open · tamper alert','Drop parcel':'Impact spike · shock alert','Tilt parcel':'Orientation changed · tilt alert',
 Classification:'Compare F1 and ROC-AUC.',Regression:'Compare RMSE.',
 'Build fails':'Build failed. Deployment skipped.', 'Successful build':'Build passed. Proceed to deployment.'
}
export function Flow({s}:{s:System}){
 const index=systems.indexOf(s)
 const options=cases[s.name]||[]
 const [scenario,choose]=useState(options[0]||'')
 const [step,set]=useState(0)
 const [playing,play]=useState(false)
 const stop:Record<string,number>={'Duplicate delivery':0,'Policy blocks retry':1,'Build fails':3}
 const last=stop[scenario]??s.steps.length-1
 const ended=step>=last
 const PackageIcon=scenario==='Open lid'?PackageOpen:Package
 useEffect(()=>{
  if(!playing||ended)return
  const timer=setTimeout(()=>set(n=>n+1),850)
  return ()=>clearTimeout(timer)
 },[playing,step,ended])
 function reset(){play(false);set(0)}
 return <div className={'demo pipeline flow'+index}>
 <small>Interactive simulation · Illustrative only</small>
 <div className="actions">{options.map(v=><button key={v} aria-pressed={scenario===v} onClick={()=>{choose(v);reset()}}>{v}</button>)}</div>
 <div className="pathway"><ol>{s.steps.map((label,i)=>
 <li key={label} aria-current={step===i?'step':undefined} className={i>last?'skipped':i<=step?'done':''}>
 <span>{i<step?<Check size={14}/>:i+1}</span>{label}</li>)}</ol>
 <div className="readout" aria-live="polite">
 {index===2?<PackageIcon key={scenario} className={'package e'+(options.indexOf(scenario)===1?1:options.indexOf(scenario)===2?2:0)} size={62}/>:index<4?<Buddy job={index}/>:null}
 <strong key={step}>{s.steps[step]}</strong>
 {index===0&&<span>{['A Python internship enters the feed.','Compare FastAPI and SQL with the role.','Keep only claims supported by projects.','Fit the selected evidence onto one page.','Watch for recruiter replies in Gmail.'][step]}</span>}
 {(index===2||ended||index===5)&&<span>{results[scenario]}</span>}
 </div></div>
 <div className="actions">
 {!ended&&<><button onClick={()=>play(!playing)}><Play size={15}/>{playing?'Pause':'Run flow'}</button><button onClick={()=>{play(false);set(step+1)}}>Next step →</button></>}
 <button onClick={()=>{choose(options[0]||'');reset()}}><RotateCcw size={15}/> Restart</button>
 </div></div>
}
