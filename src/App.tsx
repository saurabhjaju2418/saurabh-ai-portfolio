import { useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { ArrowDownRight, Bot, BrainCircuit, Cloud, Code2, Database, Layers3, Check, Copy, Mail, Menu, Network, Sparkles, X, Zap } from 'lucide-react';

type Capability = readonly [string, string, typeof Code2];

const navItems = [['About','#about'],['AI Lab','#lab'],['Capabilities','#capabilities'],['Work','#work'],['Experience','#experience'],['Build Log','#build-log'],['Contact','#contact']];
const capabilities: Capability[] = [
  ['GenAI','LLM-powered applications, prompt workflows and practical enterprise use cases.',BrainCircuit],
  ['Agentic AI','Tool-using agents, planning loops, execution and evaluation patterns.',Bot],
  ['RAG','Grounded retrieval pipelines, context orchestration and enterprise knowledge flows.',Database],
  ['AI Automation','Developer productivity, workflow automation and intelligent assistants.',Zap],
  ['AI Developer Tooling','AI-assisted engineering, repository workflows and automated test generation.',Code2],
  ['Enterprise AI','Production-minded AI systems designed around reliability, security and observability.',Layers3],
  ['Evaluation','Quality gates, deterministic checks and feedback loops for AI-enabled workflows.',Network],
  ['Cloud AI','Cloud-native delivery patterns for scalable intelligent services.',Cloud],
];
const stack = [
  ['Software Engineering',['Java','Spring Boot','Microservices','REST APIs','Hibernate','Angular / React'],Code2],
  ['Cloud & DevOps',['Docker','Kubernetes / EKS','CI/CD','GitLab','Jenkins','Cloud'],Cloud],
  ['Data',['Oracle','MongoDB','MySQL','JSON / XSD','Schema tooling'],Database],
  ['AI Engineering',['LLMs','RAG','Agentic AI','GenAI','AI Evaluation','Intelligent Assistants'],BrainCircuit],
  ['Developer AI',['GitLab Duo','Claude Code','AI coding workflows','Test generation','Repository automation'],Sparkles],
] as const;
const projects = [
  {number:'01',title:'Beacon — Incident Ops Console',tag:'LIVE · AI ENGINEERING',text:'Live incident-operations console with AI-assisted triage and an MCP endpoint, built as a production-minded agentic system with observable state and controlled side effects.',chips:['Agentic AI','MCP','AI Triage','React'],href:'https://beacon-ctm.pages.dev/',linkLabel:'Open live app ↗',detail:'What to look at: the AI-assisted triage flow, observable incident state, and the MCP endpoint surface.'},
  {number:'02',title:'VaultFind — Secure Document Intelligence',tag:'LIVE · LOCAL-FIRST AI',text:'Private document vault where documents never leave the user device: on-device intelligence, 20 languages with a mother-tongue picker, and Dark / System / Day themes.',chips:['Local-first','Privacy','i18n','React'],href:'https://vaultfind.pages.dev/',linkLabel:'Open live app ↗',detail:'What to look at: the mother-tongue picker, Dark / System / Day themes, and the local-first privacy model.'},
  {number:'03',title:'LeetCode Java Solutions',tag:'OPEN SOURCE · JAVA 21',text:'330 original Java 21 solutions, Blind 75 complete, every solution Accepted — with time/space complexity documented per problem. No copied problem statements.',chips:['Java 21','Algorithms','330 Accepted'],href:'https://github.com/saurabhjaju2418/leetcode-java-solutions',linkLabel:'Open repository ↗',detail:'What to look at: per-problem time and space complexity notes alongside each original Java 21 solution.'},
  {number:'04',title:'WASOLA / API Modernization',tag:'ENTERPRISE AVIATION',text:'Enterprise API and integration engineering across aviation workflows, modernizing API contracts and delivery patterns while connecting cloud services with established systems.',chips:['Java','APIs','Kong','Mainframe','Cloud'],href:null,linkLabel:null,detail:'Focus: API contracts and delivery patterns that connect cloud services with established enterprise systems.'},
  {number:'05',title:'XSD → Java → JSON Schema',tag:'DEVELOPER AUTOMATION',text:'Automated the model-generation workflow from XSD inputs into Java classes and JSON Schema, with Jackson, OpenAPI and validation annotations as part of a production-oriented toolchain.',chips:['Java','XSD','JSON Schema','Jackson','OpenAPI'],href:null,linkLabel:null,detail:'Focus: generated Java classes and JSON Schema with Jackson, OpenAPI and validation annotations in one toolchain.'},
];
const timeline = [
  ['01','Java','Production software engineering foundation'],['02','Microservices','Distributed systems and service architecture'],['03','APIs','Contracts, integration and API economy'],['04','Cloud','Containerized delivery and cloud platforms'],['05','DevOps','CI/CD, testing and developer productivity'],['06','Automation','Engineering workflows and reusable tooling'],['07','GenAI','LLM applications and AI-assisted development'],['08','Agentic AI','Agents, tools, planning and evaluation'],['09','AI Engineering','Production-minded intelligent systems'],
];
const labNodes = ['User','Agent','Planner','LLM','Tools','Execution','Evaluation','Result'];
type Lang='en'|'hi'|'ar'; type Theme='dark'|'system'|'day';
const roles=['AI Agents','Java','Spring Boot','MCP','GenAI','Microservices'];
const copy:Record<Lang,{eyebrow:string;h1a:string;h1b:string;h1c:string;hero:string;work:string;lab:string;dir:'ltr'|'rtl'}>={
en:{eyebrow:'SAURABH JAJU · AI ENGINEER',h1a:'Building ',h1b:'intelligent systems',h1c:'with production-grade engineering.',hero:'Dubai-based Senior Software Engineer with 10+ years in enterprise engineering, evolving into AI Engineering — software engineering, cloud, automation, GenAI and agentic systems.',work:'Explore the work',lab:'Enter the AI lab',dir:'ltr'},
hi:{eyebrow:'सौरभ जाजू · AI इंजीनियर',h1a:'बना रहा हूँ ',h1b:'इंटेलिजेंट सिस्टम',h1c:'प्रोडक्शन-ग्रेड इंजीनियरिंग के साथ।',hero:'दुबई स्थित सीनियर सॉफ़्टवेयर इंजीनियर, 10+ साल का एंटरप्राइज़ अनुभव — Java, क्लाउड, ऑटोमेशन, GenAI और एजेंटिक सिस्टम।',work:'काम देखें',lab:'AI लैब में आएं',dir:'ltr'},
ar:{eyebrow:'سوراب جاجو · مهندس ذكاء اصطناعي',h1a:'أبني ',h1b:'أنظمة ذكية',h1c:'بهندسة بجودة الإنتاج.',hero:'مهندس برمجيات أول في دبي بخبرة تزيد عن 10 سنوات — Java والسحابة والأتمتة والذكاء الاصطناعي التوليدي والأنظمة الوكيلة.',work:'استكشف الأعمال',lab:'ادخل مختبر الذكاء الاصطناعي',dir:'rtl'}};
function useCountUp(target:number){const [v,setV]=useState(0);useEffect(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches){setV(target);return}let raf=0;const t0=performance.now();const tick=(t:number)=>{const k=Math.min(1,(t-t0)/1400);setV(Math.round(target*(1-Math.pow(1-k,3))));if(k<1)raf=requestAnimationFrame(tick)};raf=requestAnimationFrame(tick);return()=>cancelAnimationFrame(raf)},[target]);return v}
function RotatingRole(){const [i,setI]=useState(0);useEffect(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const t=setInterval(()=>setI(v=>(v+1)%roles.length),1800);return()=>clearInterval(t)},[]);return <span className="rotating" key={roles[i]}>{roles[i]}</span>}
function Proof(){const yrs=useCountUp(10);const apps=useCountUp(2);const lc=useCountUp(330);return <ul className="hero-proof" aria-label="Proof points"><li><b>{yrs}+ yrs</b> enterprise engineering</li><li><b>{apps} live apps</b> Beacon · VaultFind</li><li><b>{lc}</b> LeetCode solutions Accepted</li></ul>}
function Ticker(){const items=['JAVA','SPRING BOOT','AI AGENTS','MCP','GENAI','RAG','KUBERNETES','MICROSERVICES','DUBAI','CODEWITHJAZZ'];const row=[...items,...items];return <div className="ticker" aria-hidden="true"><div className="ticker-track">{row.map((x,i)=><span key={i}>{x} ✦</span>)}</div></div>}
function ScrollProgress(){const [w,setW]=useState(0);useEffect(()=>{const f=()=>{const h=document.documentElement;setW(h.scrollTop/Math.max(1,h.scrollHeight-h.clientHeight)*100)};f();addEventListener('scroll',f,{passive:true});return()=>removeEventListener('scroll',f)},[]);return <div className="scroll-progress" style={{width:`${w}%`}} aria-hidden="true"/>}

function ParticleHero({theme}:{theme:Theme}){
  const ref=useRef<HTMLCanvasElement>(null);
  useEffect(()=>{
    const canvas=ref.current; if(!canvas) return;
    const ctx=canvas.getContext('2d'); if(!ctx) return;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const day=theme==='day'||(theme==='system'&&matchMedia('(prefers-color-scheme: light)').matches);
    const colors=day?['106,143,0','217,95,0','70,90,40']:['200,255,61','255,121,0','245,245,242'];
    let w=0,h=0,raf=0,running=true,visible=true;
    type P={x:number;y:number;sx:number;sy:number;vx:number;vy:number;r:number;c:string};
    let pts:P[]=[];
    const mouse={x:-9999,y:-9999};
    const seed=()=>{
      const rect=canvas.getBoundingClientRect(); const dpr=Math.min(1.5,window.devicePixelRatio||1);
      w=rect.width; h=rect.height; canvas.width=Math.round(w*dpr); canvas.height=Math.round(h*dpr);
      ctx.setTransform(dpr,0,0,dpr,0,0);
      const count=Math.min(90,Math.max(36,Math.round(w*h/18000)));
      pts=Array.from({length:count},(_,i)=>{
        const x=Math.random()*w, y=Math.random()*h;
        // Intro: particles fly in from the nearest edge, then settle into drift.
        const edge=i%4;
        const sx=edge===0?-20:edge===1?w+20:x, sy=edge===2?-20:edge===3?h+20:y;
        return {x,y,sx,sy,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35,r:Math.random()*1.8+.7,c:colors[i%colors.length]};
      });
    };
    const t0=performance.now();
    const draw=(now:number)=>{
      ctx.clearRect(0,0,w,h);
      const intro=reduced?1:Math.min(1,(now-t0)/1300);
      const ease=1-Math.pow(1-intro,3);
      for(const p of pts){
        if(!reduced&&intro>=1){
          p.x+=p.vx; p.y+=p.vy;
          const dx=p.x-mouse.x, dy=p.y-mouse.y, d2=dx*dx+dy*dy;
          if(d2<14400&&d2>0.01){const d=Math.sqrt(d2);p.x+=dx/d*1.4;p.y+=dy/d*1.4;}
          if(p.x<0||p.x>w)p.vx*=-1; if(p.y<0||p.y>h)p.vy*=-1;
          p.x=Math.max(0,Math.min(w,p.x)); p.y=Math.max(0,Math.min(h,p.y));
        }
        const x=p.sx+(p.x-p.sx)*ease, y=p.sy+(p.y-p.sy)*ease;
        ctx.beginPath(); ctx.arc(x,y,p.r,0,Math.PI*2);
        ctx.fillStyle=`rgba(${p.c},${day?.55:.8})`; ctx.fill();
        (p as P&{dx:number;dy:number}).dx=x; (p as P&{dx:number;dy:number}).dy=y;
      }
      ctx.lineWidth=1;
      for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){
        const a=pts[i] as P&{dx:number;dy:number}, b=pts[j] as P&{dx:number;dy:number};
        const dx=a.dx-b.dx, dy=a.dy-b.dy, d2=dx*dx+dy*dy;
        if(d2<12100){ctx.strokeStyle=`rgba(${day?'106,143,0':'200,255,61'},${(1-d2/12100)*(day?.18:.22)*ease})`;ctx.beginPath();ctx.moveTo(a.dx,a.dy);ctx.lineTo(b.dx,b.dy);ctx.stroke();}
      }
      if(running&&visible&&!reduced) raf=requestAnimationFrame(draw);
    };
    const onMove=(e:PointerEvent)=>{const r=canvas.getBoundingClientRect();mouse.x=e.clientX-r.left;mouse.y=e.clientY-r.top;};
    const onLeave=()=>{mouse.x=-9999;mouse.y=-9999;};
    const io=new IntersectionObserver(es=>{visible=es.some(e=>e.isIntersecting);if(visible&&running&&!reduced){cancelAnimationFrame(raf);raf=requestAnimationFrame(draw);}},{threshold:0.02});
    io.observe(canvas);
    const onVis=()=>{if(document.hidden){cancelAnimationFrame(raf);}else if(visible&&running&&!reduced){raf=requestAnimationFrame(draw);}};
    seed(); raf=requestAnimationFrame(draw);
    const ro=new ResizeObserver(()=>{seed();if(reduced)draw(performance.now());});
    ro.observe(canvas);
    window.addEventListener('pointermove',onMove,{passive:true});
    document.addEventListener('pointerleave',onLeave);
    document.addEventListener('visibilitychange',onVis);
    return ()=>{running=false;cancelAnimationFrame(raf);io.disconnect();ro.disconnect();window.removeEventListener('pointermove',onMove);document.removeEventListener('pointerleave',onLeave);document.removeEventListener('visibilitychange',onVis);};
  },[theme]);
  return <canvas ref={ref} className="particle-hero" aria-hidden="true"/>;
}
function Nav(){const [open,setOpen]=useState(false);const [current,setCurrent]=useState('');useEffect(()=>{const f=(e:KeyboardEvent)=>{if(e.key==='Escape')setOpen(false)};window.addEventListener('keydown',f);return()=>window.removeEventListener('keydown',f)},[]);useEffect(()=>{if(typeof IntersectionObserver==='undefined')return;const io=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting)setCurrent(`#${e.target.id}`)})},{rootMargin:'-40% 0px -55% 0px'});navItems.forEach(([,href])=>{const el=document.querySelector(href);if(el)io.observe(el)});return()=>io.disconnect()},[]);return <header className="nav-wrap"><nav className="nav" aria-label="Primary"><a className="brand" href="#top">SJ<span>/</span>AI</a><div id="primary-nav" className={`nav-links ${open?'is-open':''}`}>{navItems.map(([label,href])=><a key={href} href={href} aria-current={current===href?'true':undefined} className={current===href?'is-current':''} onClick={()=>setOpen(false)}>{label}</a>)}</div><button className="menu" aria-label={open?'Close navigation':'Open navigation'} aria-expanded={open} aria-controls="primary-nav" onClick={()=>setOpen(v=>!v)}>{open?<X size={20}/>:<Menu size={20}/>}</button></nav></header>}
function Section({id,kicker,title,children,number}:{id:string;kicker:string;title:string;children:ReactNode;number?:string}){const ref=useRef<HTMLElement>(null);const [visible,setVisible]=useState(false);useEffect(()=>{const el=ref.current;if(!el||typeof IntersectionObserver==='undefined'){setVisible(true);return}const io=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){setVisible(true);io.disconnect()}},{threshold:0.06,rootMargin:'0px 0px -6% 0px'});io.observe(el);return()=>io.disconnect()},[]);return <section ref={ref} id={id} className={`section reveal ${visible?'is-visible':''}`}><div className="container"><div className="section-head"><p className="kicker">{kicker}</p>{number&&<span className="section-number">{number}</span>}</div><h2>{title}</h2>{children}</div></section>}
function ProjectItem({project}:{project:(typeof projects)[number]}){const [open,setOpen]=useState(false);const detailId=`project-detail-${project.number}`;return <article className={`project ${open?'is-open':''}`}><div className="project-number">{project.number}</div><div><p className="project-tag">{project.tag}</p><h3>{project.title}</h3><p>{project.text}</p><div className="chip-list">{project.chips.map(chip=><span key={chip}>{chip}</span>)}</div><div className="project-actions"><button type="button" className="project-toggle" aria-expanded={open} aria-controls={detailId} onClick={()=>setOpen(v=>!v)}>{open?'Hide details':'Details'}<span aria-hidden="true">{open?'−':'+'}</span></button>{project.href&&<a className="project-link" href={project.href} target="_blank" rel="noreferrer">{project.linkLabel}</a>}</div><div id={detailId} className="project-detail" aria-hidden={!open}><div><p>{project.detail}</p></div></div></div><ArrowDownRight className="project-arrow" size={22}/></article>}
function CopyEmail(){const [state,setState]=useState<'idle'|'copied'|'failed'>('idle');useEffect(()=>{if(state==='idle')return;const t=setTimeout(()=>setState('idle'),2000);return()=>clearTimeout(t)},[state]);const copy=async()=>{try{await navigator.clipboard.writeText('saurabhjaju2418@gmail.com');setState('copied')}catch{setState('failed')}};return <><button type="button" className={`copy-email ${state==='copied'?'is-copied':''}`} onClick={copy}>{state==='copied'?<Check size={16}/>:<Copy size={16}/>}{state==='copied'?'Copied':'Copy email'}</button><span className="copy-status" role="status" aria-live="polite">{state==='copied'?'Email address copied to clipboard.':state==='failed'?'Copy was blocked by the browser. Use the Email link instead, or copy saurabhjaju2418@gmail.com manually.':''}</span></>}
function App(){
  const [activeNode,setActiveNode]=useState('Agent');
  const [lang,setLang]=useState<Lang>(()=> (localStorage.getItem('sj-lang') as Lang)||'en');
  const [theme,setTheme]=useState<Theme>(()=> (localStorage.getItem('sj-theme') as Theme)||'dark');
  useEffect(()=>{localStorage.setItem('sj-lang',lang);document.documentElement.lang=lang;document.documentElement.dir=copy[lang].dir},[lang]);
  useEffect(()=>{localStorage.setItem('sj-theme',theme);const day=theme==='day'||(theme==='system'&&matchMedia('(prefers-color-scheme: light)').matches);document.documentElement.dataset.theme=day?'day':'dark'},[theme]);
  const t=copy[lang];
  useEffect(()=>{if('scrollRestoration' in history)history.scrollRestoration='auto'},[]);
  const activeIndex=useMemo(()=>labNodes.indexOf(activeNode),[activeNode]);
  return <div id="top"><ScrollProgress/><a className="skip-link" href="#main">Skip to content</a><Nav/><main id="main">
    <section className="hero" onMouseMove={e=>{const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty('--mx',`${e.clientX-r.left}px`);e.currentTarget.style.setProperty('--my',`${e.clientY-r.top}px`)}}><div className="hero-grid" aria-hidden="true"/><ParticleHero theme={theme}/><div className="hero-glow"/><div className="hero-spot" aria-hidden="true"/><div className="container hero-inner"><div className="hero-controls"><label>🌐 <select aria-label="Language / भाषा / اللغة" value={lang} onChange={e=>setLang(e.target.value as Lang)}><option value="en">English</option><option value="hi">हिंदी</option><option value="ar">العربية</option></select></label><div className="theme-switch" role="group" aria-label="Theme">{(['dark','system','day'] as Theme[]).map(x=><button key={x} aria-pressed={theme===x} className={theme===x?'sel':''} onClick={()=>setTheme(x)}>{theme===x?'✓ ':''}{x==='dark'?'Dark':x==='system'?'System':'Day'}</button>)}</div></div><p className="eyebrow">{t.eyebrow}</p><h1>{t.h1a}<span className="grad">{t.h1b}</span><br/>{t.h1c}</h1><p className="hero-role">I build with <RotatingRole/></p><p className="hero-copy">{t.hero}</p><div className="hero-actions"><a className="button primary" href="#work">{t.work} <ArrowDownRight size={18}/></a><a className="button ghost" href="#lab">{t.lab}</a></div><Proof/><div className="hero-meta"><span>JAVA / CLOUD / AI / AGENTS</span><span>01 — ENGINEERING × INTELLIGENCE</span></div></div><div className="hero-scroll" aria-hidden="true"><span/>SCROLL TO EXPLORE</div></section><Ticker/>
    <Section id="about" kicker="01 / ENGINEERING EVOLUTION" number="01" title="From distributed systems to intelligent systems."><p className="lead">A production engineering foundation is the starting point for AI engineering: APIs, distributed systems, cloud delivery, automation and the discipline to make intelligent systems observable, testable and reliable.</p><div className="focus-grid">{[['Software Engineering','Java · Spring Boot · Microservices · APIs',Code2],['Cloud & DevOps','Docker · Kubernetes · CI/CD · Cloud',Cloud],['AI Engineering','GenAI · LLMs · RAG · Agentic AI',Bot],['Intelligent Systems','Automation · Evaluation · Developer tooling',Network]].map(([title,text,Icon])=><article className="focus-card" key={title as string}><Icon size={22}/><h3>{title as string}</h3><p>{text as string}</p></article>)}</div><div className="evolution"><div className="evolution-line"/>{timeline.map(([n,title,text])=><div className="evolution-item lit" key={n}><span>{n}</span><div><b>{title}</b><small>{text}</small></div></div>)}</div></Section>
    <Section id="lab" kicker="02 / AI ENGINEERING LAB" number="02" title="Systems, not slogans."><div className="lab-card"><div className="lab-orbit orbit-one"/><div className="lab-orbit orbit-two"/><div className="lab-flow">{labNodes.map((node,i)=><div key={node} className="flow-unit"><button className={`lab-node ${activeNode===node?'active':''}`} onClick={()=>setActiveNode(node)} aria-pressed={activeNode===node} aria-label={`Inspect ${node} node`}><span>{String(i+1).padStart(2,'0')}</span>{node}{activeNode===node&&<Check size={14} aria-hidden="true" className="lab-check"/>}</button>{i<labNodes.length-1&&<div className={`flow-line ${i<activeIndex?'active':''}`}><i/></div>}</div>)}</div><div className="lab-detail" key={activeNode}><span>ACTIVE NODE / {activeNode.toUpperCase()}</span><p>{activeNode==='User'?'Intent enters the system and becomes an explicit task.':activeNode==='Agent'?'The agent interprets intent and decides which capabilities are needed.':activeNode==='Planner'?'Planning decomposes the goal into executable steps.':activeNode==='LLM'?'The model reasons over instructions, context and available tools.':activeNode==='Tools'?'External tools provide real-world actions and enterprise context.':activeNode==='Execution'?'The system executes actions with observable state and controlled side effects.':activeNode==='Evaluation'?'Outputs are checked against deterministic and AI-assisted quality gates.':'A usable result is returned to the user with the relevant context.'}</p></div></div></Section>
    <Section id="capabilities" kicker="03 / AI CAPABILITIES" number="03" title="A practical AI engineering surface area."><div className="capability-grid">{capabilities.map(([title,text,Icon],i)=><article className="capability" key={title}><div className="cap-top"><Icon size={19}/><span>AI / {String(i+1).padStart(2,'0')}</span></div><h3>{title}</h3><p>{text}</p></article>)}</div></Section>
    <Section id="stack" kicker="04 / TECH STACK" number="04" title="Production depth. Modern AI breadth."><div className="stack-grid">{stack.map(([title,items,Icon])=><article className="stack-card" key={title}><Icon size={21}/><h3>{title}</h3><div className="chip-list">{items.map(item=><span key={item}>{item}</span>)}</div></article>)}</div></Section>
    <Section id="work" kicker="05 / PROJECT CASE STUDIES" number="05" title="Engineering evidence, not a logo wall."><div className="work-list">{projects.map(project=><ProjectItem key={project.number} project={project}/>)}</div></Section>
    <Section id="experience" kicker="06 / EXPERIENCE" number="06" title="Enterprise engineering → AI engineering."><div className="experience-intro"><p className="lead">The through-line is engineering discipline: design the system, automate the path to production, measure the result, then introduce intelligence where it creates leverage.</p></div><div className="timeline">{[['CURRENT DIRECTION','AI ENGINEERING','GenAI · LLM applications · Agentic systems · AI developer tooling'],['SENIOR','SOFTWARE ENGINEERING','Java · APIs · Microservices · Enterprise integration'],['FOUNDATION','CLOUD / DEVOPS','Containerization · CI/CD · testing · developer productivity']].map(([a,b,c])=><div key={a}><span>{a}</span><b>{b}</b><small>{c}</small></div>)}</div></Section>
    <Section id="build-log" kicker="07 / BUILD LOG" number="07" title="Still building."><div className="build-log"><article><span>AI</span><div><b>Agentic engineering experiments</b><p>Exploring tool use, planning, evaluation and practical AI workflows.</p></div><em>ACTIVE</em></article><article><span>DEV</span><div><b>Developer automation</b><p>Repository rules, custom commands and AI-assisted test-generation patterns.</p></div><em>ACTIVE</em></article><article><span>LAB</span><div><b>Portfolio system</b><p>This site itself is being built as a gated engineering project with explicit acceptance criteria.</p></div><em>BUILDING</em></article></div></Section>
    <Section id="personal" kicker="08 / PERSONAL FRAME" number="08" title="Engineering is the craft. Curiosity is the fuel."><div className="personal-grid"><div className="poster poster-one"><span>DUBAI</span><b>BUILD<br/>FROM<br/>EVERYWHERE</b></div><div className="poster poster-two"><span>TRAVEL / 01</span><b>SEE<br/>MORE.<br/>BUILD<br/>MORE.</b></div><div className="poster poster-three"><span>OMAN / 02</span><b>FIND<br/>THE<br/>HORIZON.</b></div></div></Section>
    <Section id="contact" kicker="09 / FINAL SCENE" number="09" title="Let's build intelligent systems."><div className="contact"><div><p className="contact-big">Open to conversations around AI engineering, developer automation, cloud-native systems and intelligent products.</p><p className="muted">Connect through the professional and engineering profiles below.</p></div><div className="contact-links"><a href="https://github.com/saurabhjaju2418" target="_blank" rel="noreferrer"><span aria-hidden="true">GH</span> GitHub ↗</a><a href="https://ae.linkedin.com/in/saurabhjaju" target="_blank" rel="noreferrer"><span aria-hidden="true">in</span> LinkedIn ↗</a><a href="mailto:saurabhjaju2418@gmail.com"><Mail size={16}/> Email ↗</a><CopyEmail/></div></div></Section>
  </main><footer className="footer"><span>© 2026 Saurabh Jaju</span><span>AI ENGINEER / SOFTWARE ENGINEERING / CLOUD / AGENTIC AI</span></footer></div>
}
export default App;
