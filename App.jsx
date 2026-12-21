import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import SplitType from 'split-type';
import Orb from './Orb.jsx';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  { category:'finance', type:'Finance / Analysis', number:'01', title:'Company Financial Health Explorer', desc:'Explore financial statements and understand company performance.', href:'/company-analysis.html', visual:'bars' },
  { category:'finance', type:'Finance / Planning', number:'02', title:'Monthly Budget Planner', desc:'Organise income, expenses, savings and spending categories.', href:'/budget-planner.html', visual:'rings' },
  { category:'finance', type:'Finance / Calculator', number:'03', title:'Compound Growth Calculator', desc:'Understand the mathematics of compound growth over time.', href:'/compound-growth.html', visual:'curve' },
  { category:'finance', type:'Finance / Business', number:'04', title:'Small Business Break-even Model', desc:'Explore fixed costs, variable costs and break-even points.', href:'/break-even.html', visual:'grid' },
  { category:'finance', type:'Finance / Research', number:'05', title:'Company Comparison Lab', desc:'Compare financial indicators and practise company research.', href:'/company-comparison.html', visual:'columns' },
  { category:'finance', type:'Finance / Learning', number:'06', title:'Finance Basics Field Guide', desc:'A collection of finance concepts and learning notes.', href:'/finance-guide.html', visual:'type' },
  { category:'stock', type:'Markets / Dashboard', number:'07', title:'Stock Market Dashboard', desc:'Explore stock prices, market movements and company information.', href:'/stock-dashboard.html', visual:'chart' },
  { category:'stock', type:'Markets / Indicators', number:'08', title:'Technical Analysis Explorer', desc:'Learn about charts, moving averages, RSI and technical indicators.', href:'/technical-analysis.html', visual:'wave' },
  { category:'stock', type:'Markets / Simulation', number:'09', title:'Portfolio Performance Simulator', desc:'Explore hypothetical portfolios and calculate sample returns.', href:'/portfolio-tracker.html', visual:'orbit' },
  { category:'marketing', type:'Marketing / Analytics', number:'10', title:'Digital Marketing Analytics', desc:'Explore website traffic, engagement and campaign performance.', href:'/digital-marketing.html', visual:'dots' },
  { category:'marketing', type:'Marketing / Strategy', number:'11', title:'Marketing Campaign Planner', desc:'Plan campaign budgets, audiences and marketing objectives.', href:'/marketing-campaign.html', visual:'blocks' }
];

function ProjectVisual({ kind }) {
  return <div className={`project-art art-${kind}`} aria-hidden="true">
    {kind === 'chart' || kind === 'curve' || kind === 'wave' ? <svg viewBox="0 0 420 220"><path d="M12 180 C65 165 73 140 115 150 S175 80 220 105 S290 28 330 62 S380 15 408 22" /><path className="line-soft" d="M12 196 H408 M12 145 H408 M12 94 H408 M12 43 H408" /></svg> : null}
    {kind === 'bars' || kind === 'columns' ? <div className="bar-visual">{[42,68,51,86,62,100,74].map((v,i)=><i key={i} style={{'--h':`${v}%`}} />)}</div> : null}
    {kind === 'rings' || kind === 'orbit' ? <div className="ring-visual"><i/><i/><i/></div> : null}
    {kind === 'grid' || kind === 'blocks' || kind === 'dots' ? <div className="grid-visual">{Array.from({length:16},(_,i)=><i key={i}/>)}</div> : null}
    {kind === 'type' ? <div className="type-visual">Aa<span>01</span></div> : null}
  </div>;
}

function Cursor() {
  const ref = useRef(null);
  useEffect(() => {
    if (!window.matchMedia('(pointer:fine)').matches) return;
    const el = ref.current;
    let x=0,y=0,tx=0,ty=0,raf;
    const move=e=>{tx=e.clientX;ty=e.clientY;};
    const loop=()=>{x+=(tx-x)*.17;y+=(ty-y)*.17;el.style.transform=`translate3d(${x}px,${y}px,0)`;raf=requestAnimationFrame(loop);};
    window.addEventListener('pointermove',move);loop();
    const hover=()=>el.classList.add('is-hover'),leave=()=>el.classList.remove('is-hover');
    const targets=document.querySelectorAll('a,button');
    targets.forEach(t=>{t.addEventListener('pointerenter',hover);t.addEventListener('pointerleave',leave);});
    return()=>{cancelAnimationFrame(raf);window.removeEventListener('pointermove',move);targets.forEach(t=>{t.removeEventListener('pointerenter',hover);t.removeEventListener('pointerleave',leave);});};
  },[]);
  return <div className="custom-cursor" ref={ref}><span>↗</span></div>;
}

export default function App() {
  const [filter,setFilter]=useState('all');
  const [menuOpen,setMenuOpen]=useState(false);
  const heroRef=useRef(null);

  useEffect(()=>{
    const lenis=new Lenis({duration:1.15,smoothWheel:true,lerp:.085});
    lenis.on('scroll',ScrollTrigger.update);
    const ticker=(time)=>lenis.raf(time*1000);
    gsap.ticker.add(ticker);gsap.ticker.lagSmoothing(0);

    const split = new SplitType('.hero-title .split-line',{types:'lines,words,chars'});
    gsap.fromTo(split.chars,{yPercent:115,rotate:5,opacity:0},{yPercent:0,rotate:0,opacity:1,duration:1.15,stagger:.018,ease:'power4.out',delay:.35});
    gsap.from('.hero-meta, .hero-intro, .hero-cta',{y:24,opacity:0,duration:.9,stagger:.13,delay:.75,ease:'power3.out'});
    gsap.from('.hero-orb-wrap',{scale:.72,opacity:0,rotate:8,duration:1.5,delay:.3,ease:'power3.out'});
    gsap.utils.toArray('[data-reveal]').forEach(el=>{
      gsap.fromTo(el,{y:55,opacity:0},{y:0,opacity:1,duration:1.05,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%',once:true}});
    });
    gsap.to('.hero-orb-wrap',{y:90,rotate:-4,ease:'none',scrollTrigger:{trigger:heroRef.current,start:'top top',end:'bottom top',scrub:1}});
    gsap.to('.about-giant',{xPercent:-12,ease:'none',scrollTrigger:{trigger:'#about',start:'top bottom',end:'bottom top',scrub:1}});
    gsap.to('.ticker-inner',{xPercent:-35,ease:'none',scrollTrigger:{trigger:'.ticker',start:'top bottom',end:'bottom top',scrub:1}});
    return()=>{lenis.destroy();gsap.ticker.remove(ticker);split.revert();ScrollTrigger.getAll().forEach(t=>t.kill());};
  },[]);

  const shown=projects.filter(p=>filter==='all'||p.category===filter);
  return <>
    <div className="grain" />
    <Cursor />
    <header className="site-nav">
      <a className="logo" href="#top">ronak<span>.</span></a>
      <div className={`nav-menu ${menuOpen?'open':''}`}>
        <a href="#about" onClick={()=>setMenuOpen(false)}>About <sup>01</sup></a>
        <a href="#work" onClick={()=>setMenuOpen(false)}>Selected work <sup>02</sup></a>
        <a href="#journey" onClick={()=>setMenuOpen(false)}>Journey <sup>03</sup></a>
        <a href="#contact" onClick={()=>setMenuOpen(false)}>Contact <sup>04</sup></a>
      </div>
      <span className="nav-location">MORBI, INDIA <i>↗</i></span>
      <button className="menu-toggle" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle navigation"><span/><span/></button>
    </header>

    <main id="top">
      <section className="hero" ref={heroRef}>
        <div className="hero-topline"><span>INDEPENDENT LEARNING / 2026</span><span>FINANCE · MARKETS · IDEAS</span></div>
        <div className="hero-copy-wrap">
          <p className="hero-meta"><span className="live-dot"/> A BBA ITM STUDENT WITH A BUILDER'S MINDSET</p>
          <h1 className="hero-title"><span className="split-line">Curious</span><span className="split-line italic-line">by nature.</span><span className="split-line">Analytical</span><span className="split-line">by choice<span className="period">.</span></span></h1>
          <div className="hero-lower">
            <p className="hero-intro">I'm Ronak Makwana. I explore finance, stock markets, business and marketing — then turn what I learn into practical digital experiments.</p>
            <a className="circle-link hero-cta" href="#work"><span>EXPLORE<br/>MY WORK</span><b>↘</b></a>
          </div>
        </div>
        <div className="hero-orb-wrap"><Orb/><div className="orb-caption"><span>FIG. 001</span><span>AN OBJECT IN MOTION</span></div></div>
        <div className="hero-index"><span>01</span><i/></div>
        <div className="hero-bottomline"><span>SCROLL TO DISCOVER</span><span>23° 21' N / 70° 50' E</span></div>
      </section>

      <div className="ticker"><div className="ticker-inner">{Array.from({length:4},(_,i)=><span key={i}>FINANCE <b>✳</b> STOCK MARKET <b>✳</b> BUSINESS <b>✳</b> MARKETING <b>✳</b> TECHNOLOGY <b>✳</b> LEARNING <b>✳</b></span>)}</div></div>

      <section className="about section-pad" id="about">
        <div className="section-label" data-reveal><span>01 / ABOUT</span><span>THE PERSON BEHIND THE WORK</span></div>
        <div className="about-layout">
          <div className="about-left" data-reveal><p className="small-kicker">A WORK IN PROGRESS</p><div className="about-giant">RONAK<span>.</span></div><div className="about-portrait"><img src="/ronak-profile.jpg" alt="Ronak Makwana" onError={e=>{e.currentTarget.style.display='none';}}/><span>PORTRAIT / 2026</span></div></div>
          <div className="about-right" data-reveal><p className="eyebrow">HELLO, I'M RONAK MAKWANA</p><h2>Learning is good.<br/><em>Building is better.</em></h2><p className="body-copy">I'm a BBA ITM student based in Morbi, Gujarat. My interests sit at the intersection of finance, stock markets, business and technology. I learn by researching, testing ideas and building practical projects — this portfolio is a growing record of that process.</p><div className="about-facts"><div><small>BASED IN</small><strong>Morbi, Gujarat</strong></div><div><small>STUDYING</small><strong>BBA ITM</strong></div><div><small>FOCUS</small><strong>Finance & Markets</strong></div><div><small>APPROACH</small><strong>Learn by making</strong></div></div></div>
        </div>
      </section>

      <section className="work section-pad" id="work">
        <div className="section-label" data-reveal><span>02 / SELECTED WORK</span><span>11 EXPERIMENTS · 03 FIELDS</span></div>
        <div className="work-heading" data-reveal><h2>Ideas made<br/><em>tangible.</em></h2><p>A collection of tools, explorations and learning projects. Each one is a way to make an abstract concept easier to understand.</p></div>
        <div className="work-controls"><div className="filters" role="group" aria-label="Filter projects">{[['all','ALL 11'],['finance','FINANCE 06'],['stock','MARKETS 03'],['marketing','MARKETING 02']].map(([key,label])=><button key={key} className={filter===key?'selected':''} onClick={()=>setFilter(key)}>{label}</button>)}</div><span className="project-count">SHOWING {String(shown.length).padStart(2,'0')} / 11</span></div>
        <motion.div layout className="project-grid">
          <AnimatePresence mode="popLayout">
            {shown.map((p,i)=><motion.a layout key={p.number} href={p.href} className={`project-card project-${i%3}`} initial={{opacity:0,y:35}} animate={{opacity:1,y:0}} exit={{opacity:0,y:20}} transition={{duration:.55,delay:i*.035,ease:[.2,.75,.2,1]}}>
              <div className="project-card-top"><span>{p.type}</span><span>/{p.number}</span></div>
              <ProjectVisual kind={p.visual}/>
              <div className="project-card-bottom"><div><h3>{p.title}</h3><p>{p.desc}</p></div><span className="project-arrow">↗</span></div>
            </motion.a>)}
          </AnimatePresence>
        </motion.div>
      </section>

      <section className="focus section-pad" id="focus">
        <div className="section-label" data-reveal><span>03 / AREAS OF INTEREST</span><span>ALWAYS EVOLVING</span></div>
        <div className="focus-layout"><h2 data-reveal>Three lenses.<br/><em>One curious mind.</em></h2><div className="focus-list">
          <div data-reveal><span>01</span><h3>Finance</h3><p>Statements, budgeting, business fundamentals and the numbers behind decisions.</p><b>↗</b></div>
          <div data-reveal><span>02</span><h3>Stock markets</h3><p>Market structure, company research, technical indicators and portfolio concepts.</p><b>↗</b></div>
          <div data-reveal><span>03</span><h3>Marketing</h3><p>Digital channels, audience research, campaign planning and performance analytics.</p><b>↗</b></div>
        </div></div>
      </section>

      <section className="journey section-pad" id="journey">
        <div className="section-label" data-reveal><span>04 / THE JOURNEY</span><span>NOT A FINISHED STORY</span></div>
        <h2 data-reveal>Progress over<br/><em>perfection.</em></h2>
        <div className="journey-steps">
          <article data-reveal><small>CHAPTER 01 / PRESENT</small><h3>BBA ITM Student</h3><p>Building foundations in business, management, information technology and finance.</p></article>
          <article data-reveal><small>CHAPTER 02 / EXPLORING</small><h3>Independent Projects</h3><p>Practising concepts through research, calculators and digital projects.</p></article>
          <article data-reveal><small>CHAPTER 03 / NEXT</small><h3>Continuous Growth</h3><p>Developing stronger analytical, quantitative and business skills — one project at a time.</p></article>
        </div>
      </section>

      <section className="contact section-pad" id="contact">
        <div className="contact-orbit" aria-hidden="true"/>
        <div className="section-label"><span>05 / GET IN TOUCH</span><span>GOOD THINGS START WITH A HELLO</span></div>
        <p className="eyebrow">HAVE AN IDEA, A QUESTION OR JUST WANT TO CONNECT?</p>
        <h2>Let's make<br/><em>something</em><br/>meaningful.</h2>
        <a className="contact-link" href="mailto:ronak.mak.36@gmail.com"><span>ronak.mak.36@gmail.com</span><b>↗</b></a>
      </section>
    </main>
    <footer><span>© 2026 RONAK MAKWANA</span><span>BUILT WITH CURIOSITY · MORBI, INDIA</span><a href="#top">BACK TO TOP ↑</a></footer>
  </>;
}
