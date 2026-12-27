import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import desktop from '../assets/video/cocktail-world-master-v2-scroll.mp4';
import mobile from '../assets/video/delivery/cocktail-world-mobile-960.mp4';
import poster from '../assets/images/intro-poster.webp';
import n from '../assets/images/reduced-motion/negroni.webp';
import d from '../assets/images/reduced-motion/dirty-martini.webp';
import m from '../assets/images/reduced-motion/margarita.webp';
import t from '../assets/images/reduced-motion/mai-tai.webp';
import h from '../assets/images/reduced-motion/manhattan.webp';
import e from '../assets/images/reduced-motion/espresso-martini.webp';
import o from '../assets/images/reduced-motion/old-fashioned.webp';
import f from '../assets/images/reduced-motion/french-75.webp';
import './concepts.css';
import { cocktailContent } from './cocktailContent';
import { timeAtProgress } from './scrollTimeline';
import { chapterProgress } from './archiveModel';
import { selectExperienceVideo } from './phase1';
gsap.registerPlugin(ScrollTrigger);
const chapters=[['Negroni',11.5,18,n],['Dirty Martini',22.75,28,d],['Margarita',29.5,33.5,m],['Mai Tai',35.5,39.75,t],['Manhattan',46.5,52.5,h],['Espresso Martini',54.5,58.25,e],['Old Fashioned',60.5,65,o],['French 75',67,72,f]];
const variants={a:'Editorial composition',b:'Typography in motion',c:'Cinematic editorial'};
function Dialog({close,reset}) {
  const button=useRef();
  useEffect(()=>{
    button.current?.focus();
    const handle=e=>{
      if(e.key==='Escape')close();
      if(e.key==='Tab'){
        const nodes=[...document.querySelectorAll('.concept-dialog button')];
        const first=nodes[0],last=nodes[nodes.length-1];
        if(e.shiftKey && document.activeElement===first){e.preventDefault();last.focus()}
        else if(!e.shiftKey && document.activeElement===last){e.preventDefault();first.focus()}
      }
    };
    window.addEventListener('keydown',handle);return()=>window.removeEventListener('keydown',handle);
  },[close]);
  return <div className="concept-dialog"><section role="dialog" aria-modal="true" aria-labelledby="privacy-heading"><p>THE SIP / INFORMATION</p><h2 id="privacy-heading">Privacy & storage</h2><p>The age acknowledgement and notice dismissal are kept in session storage for this browser session. No optional analytics or advertising cookies are used by this application. Hosting services may process technical request data.</p><p>Clear these choices to return to the age acknowledgement.</p><div className="privacy-controls"><button onClick={reset}>CLEAR SESSION CHOICES</button><button ref={button} onClick={close}>CLOSE ↗</button></div></section></div>;
}

function StorageNotice({close}) {
  return <div className="storage-backdrop"><section className="storage-notice" role="region" aria-label="Privacy and browser storage"><p className="storage-label">PRIVACY &amp; COOKIES</p><p>We use session storage to remember your age confirmation and this notice for this browser session. We do not use optional analytics or advertising cookies.</p><button type="button" onClick={close}>GOT IT</button></section></div>;
}
function End({open,select,reduced=false,replay}) {
  const transition=useRef(null), busy=useRef(false);
  useEffect(()=>()=>{transition.current?.remove()},[]);
  const enterWorld=(index,button)=>{
    if(busy.current)return;
    if(reduced || window.matchMedia('(prefers-reduced-motion: reduce)').matches){select(index);return}
    const media=button.querySelector('.archive-media');
    if(!media){select(index);return}
    busy.current=true;
    const rect=media.getBoundingClientRect();
    const overlay=document.createElement('div');overlay.className='archive-transition';overlay.setAttribute('aria-hidden','true');
    const image=document.createElement('img');image.src=chapters[index][3];image.alt='';overlay.appendChild(image);document.body.appendChild(overlay);
    gsap.set(overlay,{left:rect.left,top:rect.top,width:rect.width,height:rect.height});
    let committed=false;
    const remove=()=>{if(transition.current?.node!==overlay)return;clearTimeout(transition.current.timeout);transition.current.tween?.kill();window.removeEventListener('wheel',interrupt);window.removeEventListener('touchstart',interrupt);window.removeEventListener('keydown',interrupt);overlay.remove();transition.current=null;busy.current=false};
    const interrupt=e=>{if(e.type==='keydown' && !['ArrowUp','ArrowDown','PageUp','PageDown','Home','End',' '].includes(e.key))return;remove()};
    window.addEventListener('wheel',interrupt,{passive:true});window.addEventListener('touchstart',interrupt,{passive:true});window.addEventListener('keydown',interrupt);
    const navigate=async()=>{
      if(committed)return;committed=true;
      clearTimeout(transition.current?.timeout);
      try{await select(index)}finally{
        if(!overlay.isConnected){busy.current=false;return}
        transition.current.tween=gsap.to(overlay,{opacity:0,duration:.3,ease:'power2.out',onComplete:remove});
        transition.current.timeout=setTimeout(remove,700);
      }
    };
    const tween=gsap.to(overlay,{left:0,top:0,width:window.innerWidth,height:window.innerHeight,duration:.72,ease:'power3.inOut',onComplete:navigate});
    transition.current={node:overlay,tween,remove,timeout:setTimeout(()=>{tween.kill();gsap.set(overlay,{left:0,top:0,width:window.innerWidth,height:window.innerHeight});navigate()},1200)};
  };
  return <footer className="concept-end">
    <div className="end-top"><p>THE SIP / SCROLLWORLD</p><p>THE END / 08</p></div>
    <div className="archive-heading"><p>EXPLORE AGAIN</p><h2>EIGHT<br/>WORLDS<span>.</span></h2></div>
    <div className="archive-grid" aria-label="Explore the cocktail worlds">
      {chapters.map(([name,,,image],index)=><button className="archive-item" key={name} onClick={e=>enterWorld(index,e.currentTarget)} aria-label={`Return to ${name}`}>
        <span className="archive-media"><img src={image} alt="" loading="lazy" /></span>
        <span className="archive-caption"><span className="archive-number">{String(index+1).padStart(2,'0')}</span><strong>{name}</strong><span className="archive-arrow" aria-hidden="true">↗</span></span>
      </button>)}
    </div>
    <div className="end-row"><div className="end-brand"><strong>THE SIP<span>.</span></strong><p>An experimental cocktail experience.<br/>Enjoy responsibly. Legal drinking age only.</p></div><div className="end-actions"><button className="replay-action" onClick={replay || (()=>window.scrollTo({top:0,behavior:'auto'}))}><span>REPLAY THE JOURNEY</span><span aria-hidden="true">↗</span></button><button className="privacy-action" onClick={open}>PRIVACY &amp; STORAGE <span aria-hidden="true">↗</span></button></div></div>
  </footer>;
}

function CocktailDetails({chapter, view, close, setView}) {
  const closeRef=useRef(null);
  useEffect(()=>{
    const oldOverflow=document.body.style.overflow;
    document.body.style.overflow='hidden';
    closeRef.current?.focus();
    const key=e=>{if(e.key==='Escape')close();if(e.key==='Tab'){const nodes=[...document.querySelectorAll('.detail-sheet button')];if(!nodes.length)return;const first=nodes[0],last=nodes[nodes.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}};
    window.addEventListener('keydown',key);
    return()=>{document.body.style.overflow=oldOverflow;window.removeEventListener('keydown',key)};
  },[close]);
  const history=Array.isArray(chapter.history)?chapter.history:[chapter.history];
  return <div className="detail-backdrop" onClick={event=>{if(event.target===event.currentTarget)close()}}><section className="detail-sheet" role="dialog" aria-modal="true" aria-labelledby="detail-heading"><header><p>{chapter.number} / 08</p><button ref={closeRef} onClick={close} aria-label="Close cocktail details">CLOSE ×</button></header><h2 id="detail-heading">{chapter.title}</h2><div className="detail-tabs" role="group" aria-label="Cocktail information"><button aria-pressed={view==='story'} onClick={()=>setView('story')}>STORY</button><button aria-pressed={view==='recipe'} onClick={()=>setView('recipe')}>RECIPE</button></div>{view==='story'?<div className="detail-body"><p className="detail-label">THE STORY</p>{history.map((p,i)=><p key={i}>{p}</p>)}</div>:<div className="detail-body"><p className="detail-label">THE RECIPE</p><dl>{chapter.ingredients.map(([amount,ingredient])=><div key={ingredient}><dt>{ingredient}</dt><dd>{amount}</dd></div>)}</dl><p>{chapter.preparation}</p>{chapter.serve&&<p>Serve: {chapter.serve}</p>}{chapter.garnish&&<p>Garnish: {chapter.garnish}</p>}</div>}</section></div>;
}

function JourneyMenu({select}) {
  const [isOpen,setOpen]=useState(false);
  useEffect(()=>{if(!isOpen)return;const close=e=>{if(e.key==='Escape')setOpen(false)};window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close)},[isOpen]);
  return <div className="concept-journey"><button className="concept-journey-trigger" type="button" aria-expanded={isOpen} aria-controls="journey-list" onClick={()=>setOpen(!isOpen)}>JOURNEY</button>{isOpen&&<div className="concept-journey-panel" id="journey-list"><p>EXPLORE THE JOURNEY</p>{chapters.map(([name],index)=><button type="button" key={name} onClick={()=>{setOpen(false);select(index)}}><span>{String(index+1).padStart(2,'0')}</span> {name}</button>)}</div>}</div>
}

function Film({variant,open,fail,openDetails}) {
  const run=useRef(), video=useRef(), stage=useRef(), titles=useRef([]), intro=useRef(), activeRef=useRef(null), scrollTrigger=useRef(null), pendingFocus=useRef(null);
  const [active,setActive]=useState(null);
  const [videoSource]=useState(()=>selectExperienceVideo({viewportWidth:window.innerWidth,saveData:navigator.connection?.saveData===true,deviceMemory:navigator.deviceMemory,effectiveType:navigator.connection?.effectiveType},{desktop,mobile}));
  const [status,setStatus]=useState('Loading film…');
  useEffect(()=>{if(active!==null && pendingFocus.current===active){pendingFocus.current=null;stage.current?.focus({preventScroll:true})}},[active]);
  useEffect(() => {
    const v=video.current, world=run.current; let raf=null, timer=null, last=0, target=0, dead=false, trigger;

    const seek=now=>{
      raf=null;
      if(dead || v.readyState<2 || v.seeking) return;
      const desired=Math.min(80.9583,Math.max(0,target));
      if(Math.abs(v.currentTime-desired)<1/48) return;
      const delay=40-(now-last);
      if(delay>0){timer=setTimeout(()=>{timer=null;schedule()},delay);return}
      v.currentTime=desired; last=now;
    };
    const schedule=()=>{if(!dead && raf===null && timer===null)raf=requestAnimationFrame(seek)};
    const ready=()=>{setStatus('');schedule()};
    const update=self=>{
      const time=timeAtProgress(self.progress);
      target=time;v.dataset.time=time.toFixed(2);schedule();
      const index=chapters.findIndex(([,start,end])=>time>=start && time<end);
      if(index!==activeRef.current){activeRef.current=index;setActive(index<0?null:index)}
      const opacity=Math.max(0,Math.min(1,(9-time)/3));intro.current.style.opacity=opacity;
      stage.current.style.setProperty('--opening',Math.max(0,Math.min(1,(time-3)/9)));
      titles.current.forEach((el,i)=>{const [,start,end]=chapters[i];const alpha=Math.max(0,Math.min(1,(time-start)/.65,(end-time)/.8));el.style.opacity=alpha;el.style.setProperty('--reveal',alpha)});
    };
    v.addEventListener('loadeddata',ready);v.addEventListener('canplay',ready);v.addEventListener('seeked',schedule);
    trigger=ScrollTrigger.create({trigger:world,start:'top top',end:'bottom bottom',invalidateOnRefresh:true,onUpdate:update});scrollTrigger.current=trigger;
    if(v.readyState>=2)ready();
    return()=>{dead=true;trigger.kill();if(raf!==null)cancelAnimationFrame(raf);if(timer!==null)clearTimeout(timer);v.removeEventListener('loadeddata',ready);v.removeEventListener('canplay',ready);v.removeEventListener('seeked',schedule)};
  },[]);
  return <main><JourneyMenu select={index=>{const t=scrollTrigger.current;if(t)window.scrollTo({top:t.start+(t.end-t.start)*chapterProgress(index),behavior:'auto'})}}/><div className="concept-run" ref={run}><div className="concept-stage" ref={stage} tabIndex={-1} role="region" aria-label="Cocktail journey"><div className="concept-frame" style={{backgroundImage:`url(${active === null ? poster : chapters[active][3]})`}}><video ref={video} src={videoSource} poster={poster} preload="metadata" muted playsInline aria-hidden="true" onError={fail} onWaiting={()=>setStatus('Preparing film…')} onCanPlay={()=>setStatus('')}/></div><div className="concept-intro" ref={intro}><h1>{variant==='b'?<>THE<br/>SIP</>:<>THE SIP<span>.</span></>}</h1><div className="intro-foot"><span>SCROLL TO ENTER ↓</span></div></div>{chapters.map(([name],i)=><div className="concept-title" ref={el=>titles.current[i]=el} key={name} aria-hidden="true"><span className="chapter-index">{String(i+1).padStart(2,'0')} / 08</span><h2 style={{"--fit-size": `${Math.min(15, 85 / (name.length * .9))}vw`}}>{name}</h2></div>)}{active!==null && <div className="chapter-actions"><button aria-label={`Read ${chapters[active][0]} story`} onClick={e=>openDetails(active,'story',e.currentTarget)}>HISTORY <span aria-hidden="true">↗</span></button><button aria-label={`Read ${chapters[active][0]} recipe`} onClick={e=>openDetails(active,'recipe',e.currentTarget)}>RECIPE <span aria-hidden="true">↗</span></button></div>}{status&&<p className="concept-status" role="status">{status}</p>}</div></div><div className="visually-hidden"><h2>The eight worlds</h2><ol>{chapters.map(([name])=><li key={name}>{name}</li>)}</ol></div><End open={open} replay={()=>{window.scrollTo({top:0,behavior:'auto'});stage.current?.focus({preventScroll:true})}} select={index=>{const t=scrollTrigger.current,v=video.current;if(!t||!v)return Promise.resolve();const destination=cocktailContent[index].heroPeak;pendingFocus.current=index;return new Promise(resolve=>{let settled=false;let timeout;const finish=()=>{if(settled)return;settled=true;clearTimeout(timeout);v.removeEventListener('seeked',check);v.removeEventListener('error',finish);resolve()};const check=()=>{if(Math.abs(v.currentTime-destination)<.15&&!v.seeking)finish()};v.addEventListener('seeked',check);v.addEventListener('error',finish,{once:true});timeout=setTimeout(finish,1800);window.scrollTo({top:t.start+(t.end-t.start)*chapterProgress(index),behavior:'auto'});requestAnimationFrame(check)})}}/></main>;
}
function Stills({open,failed,openDetails}) {const sections=useRef([]);return <main className="concept-stills"><JourneyMenu select={index=>{sections.current[index]?.scrollIntoView({behavior:'auto'});sections.current[index]?.focus({preventScroll:true})}}/><div className="still-opening" style={{backgroundImage:`url(${poster})`}}><h1>THE SIP.</h1><p>{failed?'The film is unavailable. Continue through still images.':'Scroll through eight worlds.'}</p></div>{chapters.map(([name,,,image],i)=><section className="still-world" tabIndex={-1} ref={el=>sections.current[i]=el} style={{backgroundImage:`url(${image})`}} key={name}><span>{String(i+1).padStart(2,'0')} / 08</span><h2>{name}</h2><div className="still-actions"><button aria-label={`Read ${name} story`} onClick={e=>openDetails(i,'story',e.currentTarget)}>HISTORY <span aria-hidden="true">↗</span></button><button aria-label={`Read ${name} recipe`} onClick={e=>openDetails(i,'recipe',e.currentTarget)}>RECIPE <span aria-hidden="true">↗</span></button></div></section>)}<End open={open} reduced select={index=>{const section=sections.current[index];section?.scrollIntoView({behavior:'auto'});section?.focus({preventScroll:true})}}/></main>}

export function Concepts(){const variant=new URLSearchParams(location.search).get('concept') || 'c';const [age,setAge]=useState(()=>{try{return sessionStorage.getItem('the-sip-age-confirmed')==='yes'}catch{return false}});const [storageNotice,setStorageNotice]=useState(()=>{try{return sessionStorage.getItem('the-sip-storage-notice')!=='seen'}catch{return true}});const [denied,setDenied]=useState(false);const [info,setInfo]=useState(false);const infoOpener=useRef(null);const closeInfo=useCallback(()=>{setInfo(false);requestAnimationFrame(()=>infoOpener.current?.focus({preventScroll:true}))},[]);const [detail,setDetail]=useState(null);const detailOpener=useRef(null);const closeDetail=useCallback(()=>{setDetail(null);requestAnimationFrame(()=>detailOpener.current?.focus({preventScroll:true}))},[]);const [failed,setFailed]=useState(false);const [reduced,setReduced]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches);useEffect(()=>{const m=matchMedia('(prefers-reduced-motion: reduce)'),change=()=>setReduced(m.matches);m.addEventListener('change',change);return()=>m.removeEventListener('change',change)},[]);if(new URLSearchParams(location.search).has('concepts') || !variants[variant])return <main className="comparison"><p>THE SIP / CONCEPT STUDIES</p><h1>THREE<br/>WAYS IN<span>.</span></h1><p>Three working directions for the same continuous film. Choose a study, acknowledge age, then scroll.</p><div>{Object.entries(variants).map(([id,name])=><a href={`?concept=${id}`} key={id}><span>0{id==='a'?1:id==='b'?2:3}</span><strong>{name}</strong><span>VIEW ↗</span></a>)}</div><a className="comparison-old" href="?previous">View the previous redesign ↗</a></main>;return <div className={`concept concept-${variant}`}><div className="preview-switch" hidden={!new URLSearchParams(location.search).has("concept")} inert={age && (info || detail) ? "" : undefined}><a href="?concepts">ALL CONCEPTS</a><span>{variants[variant]} / PREVIEW</span></div>{!age?<main className="concept-gate"><p>THE SIP / AGE ACKNOWLEDGEMENT</p><div><h1>{denied?'NOT THIS TIME.':'ARE YOU OF LEGAL DRINKING AGE?'}</h1><p>{denied?'This experience is for visitors of legal drinking age in their country.':'This experience is for visitors of legal drinking age in their country.'}</p>{denied?<button onClick={()=>setDenied(false)}>RETURN</button>:<><button onClick={()=>{try{sessionStorage.setItem('the-sip-age-confirmed','yes')}catch{}setAge(true)}}>YES, I AM ↗</button><button onClick={()=>setDenied(true)}>NO, I AM NOT</button></>}</div></main>:<><div inert={info || detail ? '' : undefined}>{reduced||failed?<Stills open={e=>{infoOpener.current=e.currentTarget;setInfo(true)}} failed={failed} openDetails={(index,view,opener)=>{detailOpener.current=opener;setDetail({index,view})}}/>:<Film variant={variant} open={e=>{infoOpener.current=e.currentTarget;setInfo(true)}} fail={()=>setFailed(true)} openDetails={(index,view,opener)=>{detailOpener.current=opener;setDetail({index,view})}}/>}</div>{info&&<Dialog close={closeInfo} reset={()=>{try{sessionStorage.removeItem('the-sip-age-confirmed');sessionStorage.removeItem('the-sip-storage-notice')}catch{}setInfo(false);setStorageNotice(true);setAge(false);window.scrollTo({top:0,behavior:'auto'})}}/>} {detail&&<CocktailDetails chapter={cocktailContent[detail.index]} view={detail.view} close={closeDetail} setView={view=>setDetail(current=>({...current,view}))}/>} {storageNotice && <StorageNotice close={()=>{try{sessionStorage.setItem('the-sip-storage-notice','seen')}catch{}setStorageNotice(false)}}/>}</>}</div>}
