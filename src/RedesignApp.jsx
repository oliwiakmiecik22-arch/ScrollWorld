import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import desktop from "../assets/video/cocktail-world-master-v2-scroll.mp4";
import mobile from "../assets/video/delivery/cocktail-world-mobile-960.mp4";
import poster from "../assets/images/intro-poster.webp";
import logo from "../assets/brand/the-sip.svg";
import negroni from "../assets/images/reduced-motion/negroni.webp";
import dirty from "../assets/images/reduced-motion/dirty-martini.webp";
import margarita from "../assets/images/reduced-motion/margarita.webp";
import maiTai from "../assets/images/reduced-motion/mai-tai.webp";
import manhattan from "../assets/images/reduced-motion/manhattan.webp";
import espresso from "../assets/images/reduced-motion/espresso-martini.webp";
import oldFashioned from "../assets/images/reduced-motion/old-fashioned.webp";
import french75 from "../assets/images/reduced-motion/french-75.webp";
import { selectExperienceVideo } from "./phase1";

gsap.registerPlugin(ScrollTrigger);
const KEY = "the-sip-age-confirmed";
// The reveal and end markers are retained from the approved master timeline in App.jsx.
export const chapters = [
  { title: "Negroni", emotion: "Temptation", start: 11.5, end: 18, image: negroni },
  { title: "Dirty Martini", emotion: "Provocation", start: 22.75, end: 28, image: dirty },
  { title: "Margarita", emotion: "Desire", start: 29.5, end: 33.5, image: margarita },
  { title: "Mai Tai", emotion: "Excess", start: 35.5, end: 39.75, image: maiTai },
  { title: "Manhattan", emotion: "Power", start: 46.5, end: 52.5, image: manhattan },
  { title: "Espresso Martini", emotion: "Obsession", start: 54.5, end: 58.25, image: espresso },
  { title: "Old Fashioned", emotion: "Authority", start: 60.5, end: 65, image: oldFashioned },
  { title: "French 75", emotion: "Spark", start: 67, end: 72, image: french75 },
];
function storedAge() { try { return sessionStorage.getItem(KEY) === "yes"; } catch { return false; } }
function useReducedMotion() {
  const [reduced, setReduced] = useState(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
  useEffect(() => { const m = matchMedia("(prefers-reduced-motion: reduce)"); const update = () => setReduced(m.matches); m.addEventListener("change", update); return () => m.removeEventListener("change", update); }, []);
  return reduced;
}
function Info({ close }) {
  const ref = useRef(null);
  useEffect(() => { const previous = document.activeElement; ref.current?.focus(); const key = e => { if (e.key === "Escape") close(); if (e.key === "Tab") { e.preventDefault(); ref.current?.focus(); } }; window.addEventListener("keydown", key); return () => { window.removeEventListener("keydown", key); previous?.focus(); }; }, [close]);
  return <div className="info-backdrop"><section className="info" role="dialog" aria-modal="true" aria-labelledby="info-title"><p className="eyebrow">THE SIP / INFORMATION</p><h2 id="info-title">A little<br />transparency.</h2><p>This experience stores your age acknowledgement in session storage until the browser session ends. It does not use optional analytics or advertising cookies in the application.</p><p>Your hosting provider may process technical request data. The site owner should confirm the operator and hosting practices before publication.</p><button ref={ref} onClick={close}>CLOSE <span>↗</span></button></section></div>;
}
function Ending({ replay, openInfo }) { return <footer className="return"><p className="eyebrow">THE SIP / THE RETURN</p><h2>UNTIL<br /><em>THE NEXT</em><br />SIP.</h2><div className="return-bottom"><button className="replay" onClick={replay}>ENTER AGAIN <span>↗</span></button><div><p>An experimental cocktail journey.</p><p>Enjoy responsibly. For visitors of legal drinking age.</p><button className="text-button" onClick={openInfo}>Privacy & storage ↗</button></div></div></footer>; }
function Film({ openInfo, onFailure }) {
  const world = useRef(null), video = useRef(null), titleRefs = useRef([]), intro = useRef(null), target = useRef(0), raf = useRef(null);
  const [status, setStatus] = useState("Loading the journey…");
  const [source] = useState(() => selectExperienceVideo({ viewportWidth: innerWidth, saveData: navigator.connection?.saveData, deviceMemory: navigator.deviceMemory }, { desktop, mobile }));
  useEffect(() => {
    const v = video.current; let last = 0; let disposed = false;
    const seek = now => { raf.current = null; if (disposed || v.readyState < 2) return; const t = Math.min(80.958333, Math.max(0, target.current)); if (!v.seeking && now - last >= 40 && Math.abs(v.currentTime - t) > 1 / 48) { v.currentTime = t; last = now; } if (v.seeking || Math.abs(v.currentTime - t) > 1 / 48) raf.current = requestAnimationFrame(seek); };
    const schedule = () => { if (raf.current === null) raf.current = requestAnimationFrame(seek); };
    const ready = () => { setStatus(""); schedule(); };
    v.addEventListener("loadeddata", ready); v.addEventListener("seeked", schedule);
    const trigger = ScrollTrigger.create({ trigger: world.current, start: "top top", end: "bottom bottom", onUpdate: self => {
      const time = self.progress * 81; target.current = time; v.dataset.masterTime = time.toFixed(3); schedule();
      const opening = Math.max(0, Math.min(1, (8 - time) / 3)); intro.current.style.opacity = opening; intro.current.style.transform = `translateY(${-20 * (1 - opening)}px)`;
      titleRefs.current.forEach((el, i) => { const c = chapters[i]; const opacity = Math.max(0, Math.min(1, (time - c.start) / .7, (c.end - time) / .8)); el.style.opacity = opacity; el.style.transform = `translateY(${(1 - opacity) * 18}px)`; });
    }});
    if (v.readyState >= 2) ready();
    return () => { disposed = true; trigger.kill(); if (raf.current !== null) cancelAnimationFrame(raf.current); v.removeEventListener("loadeddata", ready); v.removeEventListener("seeked", schedule); };
  }, []);
  return <><main><div className="film-runway" ref={world}><div className="film-stage"><video ref={video} src={source} poster={poster} preload="metadata" muted playsInline aria-hidden="true" onError={onFailure} onWaiting={() => setStatus("Preparing the next frame…")} onCanPlay={() => setStatus("")} /><div className="film-shade" /><div className="entrance" ref={intro}><p className="eyebrow">AN EXPERIENCE BY THE SIP</p><h1>THE<br /><em>SIP.</em></h1><p className="entrance-note">EIGHT WORLDS.<br />ONE WAY THROUGH.</p><p className="scroll-cue">SCROLL TO BEGIN <span>↓</span></p></div>{chapters.map((c, i) => <div key={c.title} ref={el => titleRefs.current[i] = el} className={`film-title title-${i + 1}`} aria-hidden="true"><p>{String(i + 1).padStart(2, "0")} / 08 <span>{c.emotion}</span></p><h2>{c.title}</h2></div>)}{status && <p className="media-status" role="status">{status}</p>}</div></div><div className="sr-only"><h2>The eight worlds</h2><ol>{chapters.map(c => <li key={c.title}>{c.title} — {c.emotion}</li>)}</ol></div><Ending replay={() => window.scrollTo({ top: 0, behavior: "auto" })} openInfo={openInfo} /></main></>;
}
function StillJourney({ openInfo, failed }) { return <main className="still-journey"><div className="still-intro" style={{backgroundImage:`url(${poster})`}}><p className="eyebrow">THE SIP / THE JOURNEY</p><h1>THE<br /><em>SIP.</em></h1><p>{failed ? "The film could not be played. Explore the journey in still images." : "A quieter journey through eight worlds."}</p><p>SCROLL TO BEGIN ↓</p></div>{chapters.map((c,i) => <section className={`still-chapter title-${i+1}`} key={c.title} style={{backgroundImage:`url(${c.image})`}}><div><p className="eyebrow">{String(i+1).padStart(2,"0")} / 08 &nbsp; {c.emotion}</p><h2>{c.title}</h2></div></section>)}<Ending replay={() => window.scrollTo({top:0,behavior:"auto"})} openInfo={openInfo} /></main>; }
export function App() {
  const [age, setAge] = useState(() => storedAge() ? "yes" : "ask"); const [info, setInfo] = useState(false); const [failed, setFailed] = useState(false); const reduced = useReducedMotion(); const gateHeading = useRef(null);
  useEffect(() => { if (age !== "yes") gateHeading.current?.focus(); }, [age]);
  const closeInfo = () => setInfo(false);
  if (age !== "yes") return <main className="gate" style={{backgroundImage:`url(${poster})`}}><img src={logo} alt="The Sip" /><section><p className="eyebrow">BEFORE THE FIRST SIP</p><h1 ref={gateHeading} tabIndex="-1">{age === "ask" ? <>ARE YOU<br /><em>OF LEGAL</em><br />AGE?</> : <>NOT THIS<br /><em>TIME.</em></>}</h1><p>{age === "ask" ? "This journey is for visitors of legal drinking age in their country. Please confirm your age." : "This experience is restricted to visitors of legal drinking age in their country."}</p><div className="gate-actions">{age === "ask" ? <><button onClick={() => { try { sessionStorage.setItem(KEY,"yes"); } catch {} setAge("yes"); }}>YES, I AM</button><button onClick={() => setAge("no")}>NO, I AM NOT</button></> : <button onClick={() => setAge("ask")}>RETURN TO AGE CHECK</button>}</div></section></main>;
  return <><button className="info-trigger" inert={info ? "" : undefined} onClick={() => setInfo(true)} aria-label="Privacy and storage information">INFO <span>↗</span></button><div inert={info ? "" : undefined}>{reduced || failed ? <StillJourney openInfo={() => setInfo(true)} failed={failed} /> : <Film openInfo={() => setInfo(true)} onFailure={() => setFailed(true)} />}</div>{info && <Info close={closeInfo} />}</>;
}
