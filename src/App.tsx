import { useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { translate } from './i18n';
import { heroPhoto, resumePdf } from './heroAsset';
import { beaconShot, vaultfindShot } from './screenshotAssets';
import type { Lang } from './i18n';
import { ArrowDownRight, ArrowUp, Bot, Boxes, BrainCircuit, Briefcase, Check, Cloud, Code2, Coffee, Cog, Container, Copy, Cpu, Download, Database, Flag, FlaskConical, Gauge, GitBranch, Languages, Layers3, ListChecks, Mail, MapPin, Menu, Monitor, Moon, Mountain, Network, Plane, PlugZap, Rocket, Route, ShieldCheck, Sparkles, Sun, User, Workflow, Wrench, X, Zap } from 'lucide-react';

type Capability = readonly [string, string, typeof Code2, readonly string[], readonly string[]];
function IconTile({Icon,size=26}:{Icon:typeof Code2;size?:number}){return <span className="icon-tile" aria-hidden="true"><Icon size={size} strokeWidth={1.75}/></span>}
function MiniFlow({steps}:{steps:readonly string[]}){return <div className="mini-flow" aria-hidden="true">{steps.map((step,i)=><span key={step} className="mini-step-wrap"><span className="mini-step"><i/>{step}</span>{i<steps.length-1&&<span className="mini-arrow">→</span>}</span>)}</div>}

const navItems = [['About','#about'],['AI Lab','#lab'],['Capabilities','#capabilities'],['Work','#work'],['Gallery','#gallery'],['Experience','#experience'],['Build Log','#build-log'],['Contact','#contact']];
const capabilities: Capability[] = [
  ['GenAI','LLM-powered applications, prompt workflows and practical enterprise use cases.',BrainCircuit,['Prompt','LLM','App'],['Prompt design','LLM apps']],
  ['Agentic AI','Tool-using agents, planning loops, execution and evaluation patterns.',Bot,['Goal','Plan','Tools','Check'],['Planning','Tool use','Human approval']],
  ['RAG','Grounded retrieval pipelines, context orchestration and enterprise knowledge flows.',Database,['Docs','Search','Context','Answer'],['Retrieval','Citations']],
  ['AI Automation','Developer productivity, workflow automation and intelligent assistants.',Zap,['Trigger','Workflow','Result'],['Assistants','Workflows']],
  ['AI Developer Tooling','AI-assisted engineering, repository workflows and automated test generation.',Code2,['Repo','AI pair','Tests'],['Claude Code','Test generation']],
  ['Enterprise AI','Production-minded AI systems designed around reliability, security and observability, including MCP tool surfaces.',Layers3,['Guardrails','MCP tools','Observe'],['MCP','Security','Observability']],
  ['Evaluation','Quality gates, deterministic checks and feedback loops for AI-enabled workflows.',Gauge,['Output','Checks','Feedback'],['Quality gates','Feedback loops']],
  ['Cloud AI','Cloud-native delivery patterns for scalable intelligent services.',Cloud,['Service','Scale','Monitor'],['Kubernetes','CI/CD']],
];
const stack = [
  ['Software Engineering',['Java','Spring Boot','Microservices','REST APIs','Hibernate','Angular / React'],Code2],
  ['Cloud & DevOps',['Docker','Kubernetes / EKS','CI/CD','GitLab','Jenkins','Cloud'],Cloud],
  ['Data',['Oracle','MongoDB','MySQL','JSON / XSD','Schema tooling'],Database],
  ['AI Engineering',['LLMs','RAG','Agentic AI','GenAI','AI Evaluation','Intelligent Assistants'],BrainCircuit],
  ['Developer AI',['GitLab Duo','Claude Code','AI coding workflows','Test generation','Repository automation'],Sparkles],
] as const;
const projects = [
  {number:'01',title:'Beacon — Incident Ops Console',Icon:Bot,tag:'LIVE · GLASS · /api/v1',text:'Live liquid-glass incident-operations console with AI-assisted triage and an MCP endpoint. APIs are versioned under /api/v1 in the repository, with /api kept as a backward-compatible alias; observable state and controlled side effects throughout.',chips:['Liquid Glass','/api/v1','MCP','AI Triage'],href:'https://beacon-ctm.pages.dev/',linkLabel:'Open live app ↗',shot:beaconShot,shotAlt:'Screenshot of the live Beacon incident ops console sign-in page with Admin, Responder and Viewer demo roles',detail:'What to look at: the liquid-glass console, AI-assisted triage flow, observable incident state, MCP endpoint surface, and the versioned /api/v1 API.',plain:{why:'When an app breaks, the team needs one clear screen to see what happened and fix it fast — not ten chat threads.',who:'Support and operations teams who keep apps running.',steps:['A problem is reported or an alert comes in','AI suggests the likely cause and fix; a human approves','The team tracks it on one screen until it is resolved'],example:'“Payment page is down” → triaged, assigned and fixed from one console.'}},
  {number:'02',title:'VaultFind — Secure Document Intelligence',Icon:ShieldCheck,tag:'LIVE · GLASS · LOCAL-FIRST',text:'Live liquid-glass private document vault where documents never leave the user device: on-device intelligence, 20 languages with a mother-tongue picker, and Dark / System / Day themes.',chips:['Liquid Glass','Local-first','Privacy','i18n'],href:'https://vaultfind.pages.dev/',linkLabel:'Open live app ↗',shot:vaultfindShot,shotAlt:'Screenshot of the live VaultFind secure document vault landing page stating documents never leave this device',detail:'What to look at: the liquid-glass interface, mother-tongue picker, Dark / System / Day themes, and the local-first privacy model.',plain:{why:'Important papers are scattered across phones and drawers, and expiry dates get missed. This keeps them in one private place.',who:'Expats and families in the UAE and India with visas, IDs and tenancy papers.',steps:['Add your passport, visa, Emirates ID or Ejari on your phone','The app organises them and reminds you before anything expires','Open or share the original anytime — documents never leave your device'],example:'A reminder 30 days before your Emirates ID expires, with the document one tap away.'}},
  {number:'03',title:'Resilient Order Fulfillment',Icon:Boxes,tag:'LIVE · GLASS · /api/v1',text:'Live liquid-glass order console. Idempotent /api/v1 orders with a transactional outbox, lifecycle and cancel rules, role checks, tests, and a liquid-glass console in sample/live mode.',chips:['Live demo','/api/v1','Outbox','Glass'],href:'https://resilient-order-fulfillment.pages.dev/',linkLabel:'Open live app ↗',detail:'Live console with sample mode by default; repository: github.com/saurabhjaju2418/resilient-order-fulfillment',plain:{why:'Online orders can get duplicated or lost when a system fails mid-payment. This makes every order safe and traceable.',who:'Shops and platforms that take orders online.',steps:['A customer places an order once — duplicate clicks are blocked','The order moves step by step and every step is recorded','Cancel and refund rules are applied safely, with a full history'],example:'Double-clicking “Pay” still creates exactly one order.'}},
  {number:'04',title:'Progressive Delivery Control Plane',Icon:Rocket,tag:'LIVE · GLASS · /api/v1',text:'Live liquid-glass release console. /api/v1 releases with policy thresholds, an approval gate, pause/resume/approve/rollback, immutable history, tests, and a liquid-glass release console.',chips:['Live demo','/api/v1','Canary','Glass'],href:'https://progressive-delivery-control-plane.pages.dev/',linkLabel:'Open live app ↗',detail:'Live console with sample mode by default; repository: github.com/saurabhjaju2418/progressive-delivery-control-plane',plain:{why:'A new app version can break things for everyone at once. This releases updates slowly and safely.',who:'Teams that release software to real users.',steps:['The update goes to a small percentage of users first','Health is checked against set limits; a human approves the next step','If errors rise, it pauses or rolls back instantly'],example:'5% of users get the update; errors spike → it pauses, the other 95% never notice.'}},
  {number:'05',title:'LeetCode Java Solutions',Icon:Code2,tag:'OPEN SOURCE · JAVA 21',text:'330 original Java 21 solutions, Blind 75 complete, every solution Accepted — with time/space complexity documented per problem. No copied problem statements.',chips:['Java 21','Algorithms','330 Accepted'],href:'https://github.com/saurabhjaju2418/leetcode-java-solutions',linkLabel:'Open repository ↗',shot:null,shotAlt:null,detail:'What to look at: per-problem time and space complexity notes alongside each original Java 21 solution.',plain:null},
  {number:'06',title:'Enterprise MCP Gateway / API Modernization',Icon:Network,tag:'ENTERPRISE APIS',text:'Enterprise API and integration engineering across large-scale workflows, modernizing API contracts and delivery patterns while connecting cloud services with established systems.',chips:['Java','APIs','Kong','Mainframe','Cloud'],href:null,linkLabel:null,shot:null,shotAlt:null,detail:'Focus: API contracts and delivery patterns that connect cloud services with established enterprise systems.',plain:null},
  {number:'07',title:'XSD → Java → JSON Schema',Icon:Workflow,tag:'DEVELOPER AUTOMATION',text:'Automated the model-generation workflow from XSD inputs into Java classes and JSON Schema, with Jackson, OpenAPI and validation annotations as part of a production-oriented toolchain.',chips:['Java','XSD','JSON Schema','Jackson','OpenAPI'],href:null,linkLabel:null,shot:null,shotAlt:null,detail:'Focus: generated Java classes and JSON Schema with Jackson, OpenAPI and validation annotations in one toolchain.',plain:null},
  {number:'08',title:'Jazz UI Kit — Ready-Made Website Pieces',Icon:Layers3,tag:'LIVE · OPEN SOURCE · 182 COMPONENTS',text:'Live liquid-glass design system: 182 components, 160 icons, 44 themes and 22 languages, each with Copy HTML / React / CSS and Download CSS.',chips:['Live demo','182 components','44 themes','22 languages'],href:'https://jazz-ui-kit.pages.dev/',linkLabel:'Open live demo ↗',shot:null,shotAlt:null,detail:'What to look at: pick any component, switch theme and language, then copy its code straight into your project. Repository: github.com/saurabhjaju2418/jazz-ui-kit',plain:{why:'Every website rebuilds the same buttons, forms and cards. This is a ready-made box of them, free to copy.',who:'Developers, designers and students building websites.',steps:['Browse 182 ready components in the live demo','Pick a theme and language you like','Copy the HTML, React or CSS into your own project'],example:'Need a login form? Copy it, paste it, done in minutes.'}},
  {number:'09',title:'Jazz Love Mosaic — Photo to Love Art',Icon:Sparkles,tag:'LIVE · GLASS · LOCAL-FIRST',text:'Live glass web app that redraws your photo as tiny colour slices filled with multilingual “I love you” letters, with a creation video and PNG download. Your photo is processed only in your browser.',chips:['Live demo','Photo art','Creation video','Local-first'],href:'https://jazz-love-mosaic.pages.dev/',linkLabel:'Open live app ↗',shot:null,shotAlt:null,detail:'What to look at: upload a photo, watch it form slice by slice, add your own line (default: “untill I become you”), then download the picture or video. Repository: github.com/saurabhjaju2418/jazz-love-mosaic',plain:{why:'Turns a favourite photo into a romantic piece of art you can gift or share.',who:'Anyone who wants a personal gift or status video for someone special.',steps:['Upload a photo — it stays in your browser, never uploaded','The photo is redrawn in tiny slices filled with “I love you” in many languages, in the exact colours','Add your own line and download the picture or the creation video'],example:'A couple photo becomes a mosaic poster plus a short creation video to send on WhatsApp.'}},
  {number:'10',title:'Jazz OS — Personal AI Dashboard',Icon:Cpu,tag:'LIVE · GLASS · BUILDING',text:'Live Apple liquid-glass personal AI dashboard: agent hierarchy, task board, Jazz-Brain knowledge graph, gems, themes and languages. Simulated data is labelled; the JazzOS platform (core, Manager OS, vertical OS) is building on top of it.',chips:['Live demo','Liquid Glass','Agents','JazzOS'],href:'https://jazz-os.pages.dev/',linkLabel:'Open live app ↗',detail:'What to look at: Conductor overview, agent hierarchy, task board and Jazz-Brain graph. Repository: github.com/saurabhjaju2418/jazz-os',plain:{why:'One screen to see every project, agent and task instead of hunting through chats and tabs.',who:'Founders and builders running many projects at once.',steps:['Open the dashboard and see total agents, active work and open tasks','Tap a department to see its agents and tasks','Delegate a task and track it on the board'],example:'Morning check: 7 open tasks, 15 active agents, one screen.'}},
];
const timeline = [
  ['01','Java','Production software engineering foundation',Coffee],['02','Microservices','Distributed systems and service architecture',Boxes],['03','APIs','Contracts, integration and API economy',PlugZap],['04','Cloud','Containerized delivery and cloud platforms',Cloud],['05','DevOps','CI/CD, testing and developer productivity',GitBranch],['06','Automation','Engineering workflows and reusable tooling',Workflow],['07','GenAI','LLM applications and AI-assisted development',Sparkles],['08','Agentic AI','Agents, tools, planning and evaluation',Bot],['09','AI Engineering','Production-minded intelligent systems',BrainCircuit],
] as const;
const labNodes = [
 {name:'User',Icon:User,detail:'Intent enters the system and becomes an explicit task.',tags:['Intent','Task','Constraints']},
 {name:'Agent',Icon:Bot,detail:'The agent interprets intent and decides which capabilities are needed.',tags:['Interpret','Decide','Delegate']},
 {name:'Planner',Icon:Route,detail:'Planning decomposes the goal into executable steps.',tags:['Goal','Steps','Order']},
 {name:'LLM',Icon:Cpu,detail:'The model reasons over instructions, context and available tools.',tags:['Reason','Context','Tools']},
 {name:'Tools',Icon:Wrench,detail:'External tools provide real-world actions and enterprise context.',tags:['MCP','APIs','Data']},
 {name:'Execution',Icon:Cog,detail:'The system executes actions with observable state and controlled side effects.',tags:['Run','State','Approval']},
 {name:'Evaluation',Icon:ListChecks,detail:'Outputs are checked against deterministic and AI-assisted quality gates.',tags:['Checks','Quality','Feedback']},
 {name:'Result',Icon:Flag,detail:'A usable result is returned to the user with the relevant context.',tags:['Answer','Evidence','Next step']},
] as const;
type Theme='dark'|'system'|'day';
/* JAZZ-GEMS v1: same 14 glass gems as Jazz UI Kit; Signature = original lime. */
const GEMS = [
  {id:'signature',label:'Signature',color:'#c8ff3d'},
  {id:'amber',label:'Amber',color:'#f59e0b'},
  {id:'ruby',label:'Ruby',color:'#e11d48'},
  {id:'emerald',label:'Emerald',color:'#10b981'},
  {id:'sapphire',label:'Sapphire',color:'#3b82f6'},
  {id:'amethyst',label:'Amethyst',color:'#a855f7'},
  {id:'topaz',label:'Topaz',color:'#f97316'},
  {id:'aquamarine',label:'Aquamarine',color:'#14b8a6'},
  {id:'rose',label:'Rose Quartz',color:'#f472b6'},
  {id:'onyx',label:'Onyx',color:'#e5e7eb'},
  {id:'pearl',label:'Pearl',color:'#e7c98a'},
  {id:'rubellite',label:'Rubellite',color:'#ec1c6e'},
  {id:'peridot',label:'Peridot',color:'#a3c614'},
  {id:'tourmaline',label:'Tourmaline',color:'#0ea5a4'},
  {id:'diamond',label:'Diamond',color:'#dbeafe'},
] as const;
type GemId = (typeof GEMS)[number]['id'];

const roles=['AI Agents','Java','Spring Boot','MCP','GenAI','Microservices'];
const copy:Record<Lang,{eyebrow:string;h1a:string;h1b:string;h1c:string;hero:string;work:string;lab:string;dir:'ltr'|'rtl'}>={
en:{eyebrow:'SENIOR SOFTWARE ENGINEER · DUBAI',h1a:'Building ',h1b:'intelligent systems',h1c:'with production-grade engineering.',hero:'Dubai-based Senior Software Engineer with 10+ years in enterprise engineering, evolving into AI Engineering — software engineering, cloud, automation, GenAI and agentic systems.',work:'View my work',lab:'Enter the AI lab',dir:'ltr'},
hi:{eyebrow:'सीनियर सॉफ़्टवेयर इंजीनियर · दुबई',h1a:'बना रहा हूँ ',h1b:'इंटेलिजेंट सिस्टम',h1c:'प्रोडक्शन-ग्रेड इंजीनियरिंग के साथ।',hero:'दुबई स्थित सीनियर सॉफ़्टवेयर इंजीनियर, 10+ साल का एंटरप्राइज़ अनुभव — Java, क्लाउड, ऑटोमेशन, GenAI और एजेंटिक सिस्टम।',work:'मेरा काम देखें',lab:'AI लैब में आएं',dir:'ltr'},
ar:{eyebrow:'مهندس برمجيات أول · دبي',h1a:'أبني ',h1b:'أنظمة ذكية',h1c:'بهندسة بجودة الإنتاج.',hero:'مهندس برمجيات أول في دبي بخبرة تزيد عن 10 سنوات — Java والسحابة والأتمتة والذكاء الاصطناعي التوليدي والأنظمة الوكيلة.',work:'شاهد أعمالي',lab:'ادخل مختبر الذكاء الاصطناعي',dir:'rtl'}};
const headings:Record<Lang,Record<string,[string,string]>>={
en:{about:['01 / ENGINEERING EVOLUTION','From distributed systems to intelligent systems.'],lab:['02 / AI ENGINEERING LAB','Systems, not slogans.'],capabilities:['03 / AI CAPABILITIES','A practical AI engineering surface area.'],stack:['04 / TECH STACK','Production depth. Modern AI breadth.'],work:['05 / PROJECT CASE STUDIES','Engineering evidence, not a logo wall.'],gallery:['06 / INFINITE GALLERY','Drag through the work.'],experience:['07 / EXPERIENCE','Enterprise engineering → AI engineering.'],build:['08 / BUILD LOG','Still building.'],personal:['09 / PERSONAL FRAME','Engineering is the craft. Curiosity is the fuel.'],contact:['10 / FINAL SCENE',"Let's build intelligent systems."]},
hi:{about:['01 / इंजीनियरिंग विकास','डिस्ट्रिब्यूटेड सिस्टम से इंटेलिजेंट सिस्टम तक।'],lab:['02 / AI इंजीनियरिंग लैब','सिस्टम, सिर्फ़ नारे नहीं।'],capabilities:['03 / AI क्षमताएँ','व्यावहारिक AI इंजीनियरिंग का पूरा दायरा।'],stack:['04 / टेक स्टैक','प्रोडक्शन की गहराई। आधुनिक AI की चौड़ाई।'],work:['05 / प्रोजेक्ट केस स्टडी','इंजीनियरिंग का सबूत, लोगो की दीवार नहीं।'],gallery:['06 / अनंत गैलरी','काम को ड्रैग करके देखें।'],experience:['07 / अनुभव','एंटरप्राइज़ इंजीनियरिंग → AI इंजीनियरिंग।'],build:['08 / बिल्ड लॉग','अभी भी बना रहा हूँ।'],personal:['09 / व्यक्तिगत फ्रेम','इंजीनियरिंग हुनर है। जिज्ञासा ईंधन है।'],contact:['10 / अंतिम दृश्य','आइए इंटेलिजेंट सिस्टम बनाते हैं।']},
ar:{about:['01 / تطور الهندسة','من الأنظمة الموزعة إلى الأنظمة الذكية.'],lab:['02 / مختبر هندسة الذكاء الاصطناعي','أنظمة، لا شعارات.'],capabilities:['03 / قدرات الذكاء الاصطناعي','نطاق عملي لهندسة الذكاء الاصطناعي.'],stack:['04 / التقنيات','عمق الإنتاج. اتساع الذكاء الاصطناعي الحديث.'],work:['05 / دراسات حالة المشاريع','دليل هندسي، لا جدار شعارات.'],gallery:['06 / معرض لا نهائي','اسحب لاستكشاف الأعمال.'],experience:['07 / الخبرة','هندسة المؤسسات ← هندسة الذكاء الاصطناعي.'],build:['08 / سجل البناء','ما زلت أبني.'],personal:['09 / إطار شخصي','الهندسة هي الحرفة. الفضول هو الوقود.'],contact:['10 / المشهد الأخير','لنبنِ أنظمة ذكية.']}};
const navLabels:Record<Lang,string[]>={en:['About','AI Lab','Capabilities','Work','Gallery','Experience','Build Log','Contact'],hi:['परिचय','AI लैब','क्षमताएँ','काम','गैलरी','अनुभव','बिल्ड लॉग','संपर्क'],ar:['نبذة','مختبر AI','القدرات','الأعمال','المعرض','الخبرة','سجل البناء','تواصل']};
function useCountUp(target:number){const [v,setV]=useState(0);useEffect(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches){setV(target);return}let raf=0;const t0=performance.now();const tick=(t:number)=>{const k=Math.min(1,(t-t0)/1400);setV(Math.round(target*(1-Math.pow(1-k,3))));if(k<1)raf=requestAnimationFrame(tick)};raf=requestAnimationFrame(tick);return()=>cancelAnimationFrame(raf)},[target]);return v}
function RotatingRole(){const [i,setI]=useState(0);useEffect(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const t=setInterval(()=>setI(v=>(v+1)%roles.length),1800);return()=>clearInterval(t)},[]);return <span className="rotating" key={roles[i]}>{roles[i]}</span>}
function Proof({lang}:{lang:Lang}){const yrs=useCountUp(10);const apps=useCountUp(7);const lc=useCountUp(330);const tr=(x:string)=>translate(lang,x);return <ul className="hero-proof" aria-label={`${tr('Proof points')}: 10+ ${tr('years engineering')}, 330 ${tr('LeetCode Accepted')}, 2 ${tr('live products')}`}><li aria-hidden="true"><Briefcase size={16} strokeWidth={1.75}/><b>{yrs}+</b> {tr('years engineering')}</li><li aria-hidden="true"><Code2 size={16} strokeWidth={1.75}/><b>{lc}</b> {tr('LeetCode Accepted')}</li><li aria-hidden="true"><Rocket size={16} strokeWidth={1.75}/><b>{apps}</b> {tr('live products')}</li></ul>}
function Ticker(){const items=['JAVA','SPRING BOOT','AI AGENTS','MCP','GENAI','RAG','KUBERNETES','MICROSERVICES','DUBAI','CODEWITHJAZZ'];const row=[...items,...items];return <div className="ticker" aria-hidden="true"><div className="ticker-track">{row.map((x,i)=><span key={i}>{x} ✦</span>)}</div></div>}
function ScrollProgress(){const [w,setW]=useState(0);useEffect(()=>{const f=()=>{const h=document.documentElement;setW(h.scrollTop/Math.max(1,h.scrollHeight-h.clientHeight)*100)};f();addEventListener('scroll',f,{passive:true});return()=>removeEventListener('scroll',f)},[]);return <div className="scroll-progress" style={{width:`${w}%`}} aria-hidden="true"/>}

function ParticleHero({theme,gem}:{theme:Theme;gem:GemId}){
  const ref=useRef<HTMLCanvasElement>(null);
  useEffect(()=>{
    const canvas=ref.current; if(!canvas) return;
    const ctx=canvas.getContext('2d'); if(!ctx) return;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const day=theme==='day'||(theme==='system'&&matchMedia('(prefers-color-scheme: light)').matches);
    const gemHex=GEMS.find(g=>g.id===gem)?.color??'#c8ff3d';
    const gemRgb=[1,3,5].map(i=>parseInt(gemHex.slice(i,i+2),16)).join(',');
    const colors=gem==='signature'
      ?(day?['106,143,0','217,95,0','70,90,40']:['200,255,61','255,121,0','245,245,242'])
      :[gemRgb,gemRgb,day?'70,90,40':'245,245,242'];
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
  },[theme,gem]);
  return <canvas ref={ref} className="particle-hero" aria-hidden="true"/>;
}

const trailItems=[
 {title:'Beacon',meta:'AI incident console · Live · Glass · /api/v1',Icon:Bot,href:'https://beacon-ctm.pages.dev/'},
 {title:'VaultFind',meta:'Private document vault · Live · Glass',Icon:ShieldCheck,href:'https://vaultfind.pages.dev/'},
 {title:'330 LeetCode',meta:'Java solutions · Accepted',Icon:Code2,href:'https://github.com/saurabhjaju2418/leetcode-java-solutions'},
 {title:'Jazz UI Kit',meta:'182 components · Live',Icon:Layers3,href:'https://jazz-ui-kit.pages.dev/'},
 {title:'Jazz OS',meta:'AI dashboard · Live · Glass',Icon:Cpu,href:'https://jazz-os.pages.dev/'},
 {title:'Enterprise MCP Gateway',meta:'Enterprise gateway · Building',Icon:Network,href:'#lab'},
] as const;
type TrailCard={id:number;index:number;x:number;y:number;tilt:number};
/* Original cursor-trail hero layer: project cards spill behind the pointer.
   Desktop pointer move and mobile touch drag spawn throttled cards; the
   static list below is the no-hover / reduced-motion / screen-reader path. */
function CursorTrail(){
  const [cards,setCards]=useState<TrailCard[]>([]);
  const layerRef=useRef<HTMLDivElement>(null);
  const seq=useRef(0); const last=useRef({x:-9999,y:-9999,t:0}); const timers=useRef<number[]>([]);
  useEffect(()=>{
    const layer=layerRef.current; const hero=layer?.parentElement; if(!layer||!hero) return;
    if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf=0; let pending:{x:number;y:number}|null=null;
    const spawn=(x:number,y:number)=>{
      const now=performance.now();
      const dx=x-last.current.x, dy=y-last.current.y;
      if(now-last.current.t<130||dx*dx+dy*dy<8100) return;
      last.current={x,y,t:now};
      const id=++seq.current;
      const card:TrailCard={id,index:(id-1)%trailItems.length,
        x:Math.max(8,Math.min(x-84,hero.clientWidth-176)),
        y:Math.max(76,Math.min(y-34,hero.clientHeight-120)),
        tilt:id%2? -4:4};
      setCards(prev=>[...prev.slice(-5),card]);
      const timer=window.setTimeout(()=>setCards(prev=>prev.filter(c=>c.id!==id)),950);
      timers.current.push(timer);
    };
    const onMove=(e:PointerEvent)=>{
      // Mouse/pen trail on move; touch trails only while dragging.
      if(e.pointerType==='touch'&&e.buttons===0) return;
      const r=hero.getBoundingClientRect();
      pending={x:e.clientX-r.left,y:e.clientY-r.top};
      if(!raf) raf=requestAnimationFrame(()=>{raf=0;if(pending)spawn(pending.x,pending.y);pending=null;});
    };
    hero.addEventListener('pointermove',onMove,{passive:true});
    const pendingTimers=timers.current;
    return ()=>{cancelAnimationFrame(raf);hero.removeEventListener('pointermove',onMove);pendingTimers.forEach(t=>clearTimeout(t));};
  },[]);
  return <div ref={layerRef} className="cursor-trail" aria-hidden="true">
      {cards.map(card=>{const item=trailItems[card.index];const Icon=item.Icon;
        return <div key={card.id} className="trail-card" style={{left:card.x,top:card.y,['--tilt' as string]:`${card.tilt}deg`}}>
          <Icon size={18} strokeWidth={1.75}/><span><b>{item.title}</b><small>{item.meta}</small></span>
        </div>;})}
  </div>;
}
function TrailStatic({lang}:{lang:Lang}){const tr=(x:string)=>translate(lang,x);
  return <ul className="trail-static" aria-label={tr('Featured work')}>
      {trailItems.map(item=>{const Icon=item.Icon;const external=item.href.startsWith('http');
        return <li key={item.title}><a href={item.href} {...(external?{target:'_blank',rel:'noreferrer'}:{})}>
          <Icon size={18} strokeWidth={1.75} aria-hidden="true"/><span><b>{item.title}</b><small>{tr(item.meta)}</small></span>
        </a></li>;})}
  </ul>;
}

function CursorReveal(){
  const ref=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const el=ref.current; if(!el) return;
    // Fine-pointer desktops only: touch and reduced-motion keep the plain hero.
    if(!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const hero=el.parentElement; if(!hero) return;
    let raf=0, running=false, inside=false;
    const target={x:0,y:0}, pos={x:0,y:0};
    const loop=()=>{
      // Ease toward the cursor so the reveal trails smoothly, not 1:1.
      pos.x+=(target.x-pos.x)*0.14; pos.y+=(target.y-pos.y)*0.14;
      el.style.setProperty('--rx',`${pos.x}px`);
      el.style.setProperty('--ry',`${pos.y}px`);
      const settled=Math.abs(target.x-pos.x)<0.5&&Math.abs(target.y-pos.y)<0.5;
      if(inside||!settled){ raf=requestAnimationFrame(loop); }
      else{ running=false; }
    };
    const start=()=>{ if(!running){ running=true; raf=requestAnimationFrame(loop); } };
    const onMove=(e:PointerEvent)=>{
      const r=hero.getBoundingClientRect();
      target.x=e.clientX-r.left; target.y=e.clientY-r.top;
      if(!inside){ pos.x=target.x; pos.y=target.y; inside=true; el.classList.add('is-on'); }
      start();
    };
    const onLeave=()=>{ inside=false; el.classList.remove('is-on'); start(); };
    hero.addEventListener('pointermove',onMove,{passive:true});
    hero.addEventListener('pointerleave',onLeave);
    return ()=>{ cancelAnimationFrame(raf); hero.removeEventListener('pointermove',onMove); hero.removeEventListener('pointerleave',onLeave); };
  },[]);
  return <div ref={ref} className="cursor-reveal" aria-hidden="true"><span className="cursor-reveal-word">CODEWITHJAZZ</span><span className="cursor-reveal-ring"/></div>;
}

const galleryItems=[
 {title:'Beacon',tag:'LIVE · GLASS · /api/v1',mark:'BC',tone:'lime',href:'https://beacon-ctm.pages.dev/'},
 {title:'VaultFind',tag:'LIVE · GLASS · LOCAL-FIRST',mark:'VF',tone:'orange',href:'https://vaultfind.pages.dev/'},
 {title:'330 Accepted',tag:'LEETCODE · JAVA 21',mark:'330',tone:'blue',href:'https://github.com/saurabhjaju2418/leetcode-java-solutions'},
 {title:'Resilient Order Fulfillment',tag:'LIVE · GLASS · /api/v1',mark:'RO',tone:'blue',href:'https://resilient-order-fulfillment.pages.dev/'},
  {title:'Progressive Delivery',tag:'LIVE · GLASS · /api/v1',mark:'PD',tone:'violet',href:'https://progressive-delivery-control-plane.pages.dev/'},
 {title:'Enterprise MCP Gateway',tag:'ENTERPRISE APIS',mark:'EM',tone:'violet',href:null},
 {title:'Jazz UI Kit',tag:'LIVE · 182 COMPONENTS',mark:'JK',tone:'pink',href:'https://jazz-ui-kit.pages.dev/'},
 {title:'Jazz Love Mosaic',tag:'LIVE · PHOTO ART',mark:'JM',tone:'orange',href:'https://jazz-love-mosaic.pages.dev/'},
 {title:'Jazz OS',tag:'LIVE · AI DASHBOARD · GLASS',mark:'JO',tone:'lime',href:'https://jazz-os.pages.dev/'},
 {title:'Glass UI',tag:'BUILDING · 54 COMPONENTS',mark:'GU',tone:'pink',href:null},
 {title:'CodeWithJazz',tag:'DAILY BUILDING IN PUBLIC',mark:'CJ',tone:'lime',href:null},
 {title:'MCP Gateway',tag:'HUMAN-APPROVED AGENTS',mark:'MCP',tone:'orange',href:null},
 {title:'Dubai → World',tag:'ENGINEERING × INTELLIGENCE',mark:'DXB',tone:'blue',href:null},
] as const;
function InfiniteGallery({lang}:{lang:Lang}){const tr=(x:string)=>translate(lang,x);
  const viewportRef=useRef<HTMLDivElement>(null);
  const setRef=useRef<HTMLDivElement>(null);
  const trackRef=useRef<HTMLDivElement>(null);
  const state=useRef({offset:0,velocity:0,dragging:false,lastX:0,lastT:0,moved:0,visible:true,hover:false});
  const reduced=typeof matchMedia!=='undefined'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  useEffect(()=>{
    const viewport=viewportRef.current,track=trackRef.current,setEl=setRef.current;
    if(!viewport||!track||!setEl)return;
    let raf=0;
    const io=new IntersectionObserver(es=>{state.current.visible=es.some(e=>e.isIntersecting)},{threshold:0.05});
    io.observe(viewport);
    const loop=()=>{
      const st=state.current;
      const setWidth=setEl.offsetWidth;
      if(setWidth>0){
        if(!st.dragging){
          if(reduced){st.velocity=0;}
          else if(Math.abs(st.velocity)>0.02){st.offset+=st.velocity;st.velocity*=0.94;}
          else if(st.visible&&!st.hover&&!document.hidden){st.offset-=0.45;}
        }
        // Wrap into (-setWidth, 0] so the three copies loop seamlessly.
        st.offset=((st.offset%setWidth)+setWidth)%setWidth-setWidth;
        track.style.transform=`translate3d(${st.offset}px,0,0)`;
      }
      raf=requestAnimationFrame(loop);
    };
    raf=requestAnimationFrame(loop);
    return ()=>{cancelAnimationFrame(raf);io.disconnect();};
  },[reduced]);
  const onPointerDown=(e:React.PointerEvent<HTMLDivElement>)=>{
    const st=state.current;st.dragging=true;st.moved=0;st.lastX=e.clientX;st.lastT=performance.now();st.velocity=0;
    e.currentTarget.setPointerCapture(e.pointerId);
    e.currentTarget.classList.add('is-dragging');
  };
  const onPointerMove=(e:React.PointerEvent<HTMLDivElement>)=>{
    const st=state.current;if(!st.dragging)return;
    const now=performance.now(),dx=e.clientX-st.lastX,dt=Math.max(1,now-st.lastT);
    st.offset+=dx;st.moved+=Math.abs(dx);st.velocity=(dx/dt)*16;
    st.lastX=e.clientX;st.lastT=now;
  };
  const endDrag=(e:React.PointerEvent<HTMLDivElement>)=>{
    const st=state.current;st.dragging=false;
    e.currentTarget.classList.remove('is-dragging');
    if(reduced)st.velocity=0;
  };
  const nudge=(dir:number)=>{
    const st=state.current;
    if(reduced){st.offset+=dir*336;}
    else{st.velocity=dir*14;}
  };
  const sets=[0,1,2];
  return <div className="gallery-wrap">
    <div className="gallery-bar">
      <p className="gallery-hint"><span aria-hidden="true">←</span> {tr('Drag to explore — it loops forever')} <span aria-hidden="true">→</span></p>
      <div className="gallery-controls">
        <button type="button" aria-label={tr('Previous gallery cards')} onClick={()=>nudge(1)}>←</button>
        <button type="button" aria-label={tr('Next gallery cards')} onClick={()=>nudge(-1)}>→</button>
      </div>
    </div>
    <div ref={viewportRef} className="gallery-viewport" role="region" aria-label={tr('Infinite gallery of projects. Drag horizontally, or use the previous and next buttons.')}
      onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={endDrag} onPointerCancel={endDrag}
      onMouseEnter={()=>{state.current.hover=true;}} onMouseLeave={()=>{state.current.hover=false;}}
      onClickCapture={e=>{if(state.current.moved>8){e.preventDefault();e.stopPropagation();state.current.moved=0;}}}>
      <div ref={trackRef} className="gallery-track">
        {sets.map(copy=><div key={copy} ref={copy===0?setRef:undefined} className="gallery-set" aria-hidden={copy!==0}>
          {galleryItems.map(item=>{
            const inner=<><span className="gallery-tag">{tr(item.tag)}</span><span className="gallery-mark" aria-hidden="true">{item.mark}</span><span className="gallery-title">{item.title}{item.href&&copy===0?' ↗':''}</span></>;
            return item.href&&copy===0
              ? <a key={item.title} className={`gallery-card tone-${item.tone}`} href={item.href} target="_blank" rel="noreferrer" draggable={false}>{inner}</a>
              : <div key={item.title} className={`gallery-card tone-${item.tone}`}>{inner}</div>;
          })}
        </div>)}
      </div>
    </div>
  </div>;
}

function Nav({lang}:{lang:Lang}){const [open,setOpen]=useState(false);const [current,setCurrent]=useState('');useEffect(()=>{const f=(e:KeyboardEvent)=>{if(e.key==='Escape')setOpen(false)};window.addEventListener('keydown',f);return()=>window.removeEventListener('keydown',f)},[]);useEffect(()=>{if(typeof IntersectionObserver==='undefined')return;const io=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting)setCurrent(`#${e.target.id}`)})},{rootMargin:'-40% 0px -55% 0px'});navItems.forEach(([,href])=>{const el=document.querySelector(href);if(el)io.observe(el)});return()=>io.disconnect()},[]);return <header className="nav-wrap"><nav className="nav" aria-label={translate(lang,'Primary')}><a className="brand" href="#top"><span className="brand-mark" aria-hidden="true">SJ</span>SJ<span>/</span>AI</a><div id="primary-nav" className={`nav-links ${open?'is-open':''}`}>{navItems.map(([,href],i)=><a key={href} href={href} aria-current={current===href?'true':undefined} className={current===href?'is-current':''} onClick={()=>setOpen(false)}>{navLabels[lang][i]}</a>)}</div><button className="menu" aria-label={translate(lang,open?'Close navigation':'Open navigation')} aria-expanded={open} aria-controls="primary-nav" onClick={()=>setOpen(v=>!v)}>{open?<X size={20}/>:<Menu size={20}/>}</button></nav></header>}
function Section({id,kicker,title,children,number}:{id:string;kicker:string;title:string;children:ReactNode;number?:string}){const ref=useRef<HTMLElement>(null);const [visible,setVisible]=useState(false);useEffect(()=>{const el=ref.current;if(!el||typeof IntersectionObserver==='undefined'){setVisible(true);return}const io=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){setVisible(true);io.disconnect()}},{threshold:0.06,rootMargin:'0px 0px -6% 0px'});io.observe(el);return()=>io.disconnect()},[]);return <section ref={ref} id={id} data-number={number} className={`section reveal ${visible?'is-visible':''}`}><div className="container"><div className="section-head"><p className="kicker">{kicker}</p>{number&&<span className="section-number">{number}</span>}</div><h2>{title}</h2>{children}</div></section>}
function ProjectItem({project,lang}:{project:(typeof projects)[number];lang:Lang}){const tr=(x:string)=>translate(lang,x);const [open,setOpen]=useState(false);const detailId=`project-detail-${project.number}`;const ProjectIcon=project.Icon;return <article className={`project ${open?'is-open':''} ${project.shot?'has-shot':''}`}>{project.shot&&project.shotAlt&&<figure className="project-shot"><img src={project.shot} alt={tr(project.shotAlt)} width={960} height={600} loading="lazy" decoding="async"/><figcaption>{tr('Live app — real screenshot of the public landing page')}</figcaption></figure>}<div className="project-visual"><IconTile Icon={ProjectIcon} size={30}/><span className="project-number">{project.number}</span><span className="status-dot" aria-hidden="true"/></div><div><p className="project-tag">{tr(project.tag)}</p><h3>{project.title}</h3><p>{tr(project.text)}</p>{project.plain&&<div className="plain-flow"><p className="plain-title">{tr('In plain English')}</p><p><b>{tr('Why it exists:')}</b> {tr(project.plain.why)}</p><p><b>{tr('Who it is for:')}</b> {tr(project.plain.who)}</p><ol>{project.plain.steps.map(step=><li key={step}>{tr(step)}</li>)}</ol><p><b>{tr('Example:')}</b> {tr(project.plain.example)}</p></div>}<div className="chip-list">{project.chips.map(chip=><span key={chip}>{chip}</span>)}</div><div className="project-actions"><button type="button" className="project-toggle" aria-expanded={open} aria-controls={detailId} onClick={()=>setOpen(v=>!v)}>{tr(open?'Hide details':'Details')}<span aria-hidden="true">{open?'−':'+'}</span></button>{project.href&&<a className="project-link" href={project.href} target="_blank" rel="noreferrer">{project.linkLabel?tr(project.linkLabel):null}</a>}</div><div id={detailId} className="project-detail" aria-hidden={!open}><div><p>{tr(project.detail)}</p></div></div></div><ArrowDownRight className="project-arrow" size={22}/></article>}
function CopyEmail({lang}:{lang:Lang}){const tr=(x:string)=>translate(lang,x);const [state,setState]=useState<'idle'|'copied'|'failed'>('idle');useEffect(()=>{if(state==='idle')return;const t=setTimeout(()=>setState('idle'),2000);return()=>clearTimeout(t)},[state]);const copy=async()=>{try{await navigator.clipboard.writeText('saurabhjaju2418@gmail.com');setState('copied')}catch{setState('failed')}};return <><button type="button" className={`copy-email ${state==='copied'?'is-copied':''}`} onClick={copy}>{state==='copied'?<Check size={16}/>:<Copy size={16}/>}{tr(state==='copied'?'Copied':'Copy email')}</button><span className="copy-status" role="status" aria-live="polite">{state==='copied'?tr('Email address copied to clipboard.'):state==='failed'?tr('Copy was blocked by the browser. Use the Email link instead, or copy saurabhjaju2418@gmail.com manually.'):''}</span></>}
function App(){
  const [activeNode,setActiveNode]=useState('Agent');
  const [lang,setLang]=useState<Lang>(()=>{const v=localStorage.getItem('sj-lang');return v==='hi'||v==='ar'?v:'en'});
  const [theme,setTheme]=useState<Theme>(()=>{const v=localStorage.getItem('sj-theme');return v==='system'||v==='day'?v:'dark'});
  const [gem,setGem]=useState<GemId>(()=>{const v=localStorage.getItem('sj-gem');return GEMS.some(g=>g.id===v)?(v as GemId):'signature'});
  useEffect(()=>{localStorage.setItem('sj-gem',gem);document.documentElement.dataset.gem=gem},[gem]);
  useEffect(()=>{localStorage.setItem('sj-lang',lang);document.documentElement.lang=lang;document.documentElement.dir=copy[lang].dir},[lang]);
  useEffect(()=>{localStorage.setItem('sj-theme',theme);const mq=matchMedia('(prefers-color-scheme: light)');const apply=()=>{document.documentElement.dataset.theme=(theme==='day'||(theme==='system'&&mq.matches))?'day':'dark'};apply();mq.addEventListener('change',apply);return()=>mq.removeEventListener('change',apply)},[theme]);
  const t=copy[lang];const tr=(x:string)=>translate(lang,x);const resumeHref=resumePdf;
  useEffect(()=>{if('scrollRestoration' in history)history.scrollRestoration='auto'},[]);
  const activeIndex=useMemo(()=>labNodes.findIndex(n=>n.name===activeNode),[activeNode]);const activeLab=labNodes[activeIndex]??labNodes[1];const ActiveLabIcon=activeLab.Icon;const h=headings[lang];
  return <div id="top"><ScrollProgress/><a className="skip-link" href="#main">{tr('Skip to content')}</a><Nav lang={lang}/><main id="main" tabIndex={-1}>
    <section className="hero" onMouseMove={e=>{const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty('--mx',`${e.clientX-r.left}px`);e.currentTarget.style.setProperty('--my',`${e.clientY-r.top}px`)}}><div className="hero-grid" aria-hidden="true"/><ParticleHero theme={theme} gem={gem}/><CursorReveal/><CursorTrail/><div className="hero-glow"/><div className="hero-spot" aria-hidden="true"/><div className="container hero-inner"><div className="hero-layout"><div className="hero-copy-col"><div className="hero-controls"><label className="lang-picker"><Languages size={18} strokeWidth={1.75} aria-hidden="true"/><select aria-label="Language / भाषा / اللغة" value={lang} onChange={e=>setLang(e.target.value as Lang)}><option value="en">English</option><option value="hi">हिंदी</option><option value="ar">العربية</option></select></label><div className="theme-switch" role="group" aria-label={tr('Theme')}>{(['dark','system','day'] as Theme[]).map(x=><button key={x} aria-pressed={theme===x} className={theme===x?'sel':''} onClick={()=>setTheme(x)}>{x==='dark'?<Moon size={16} strokeWidth={1.75} aria-hidden="true"/>:x==='system'?<Monitor size={16} strokeWidth={1.75} aria-hidden="true"/>:<Sun size={16} strokeWidth={1.75} aria-hidden="true"/>}{theme===x?'✓ ':''}{tr(x==='dark'?'Dark':x==='system'?'System':'Day')}</button>)}</div><div className="gem-wrap"><span id="gem-label">{tr('Glass gem accent')}</span><div className="gem-picker" role="group" aria-labelledby="gem-label">{GEMS.map(g=><button key={g.id} type="button" className="gem-btn" aria-pressed={gem===g.id} aria-label={`${tr('Gem accent')}: ${tr(g.label)}`} title={`${tr('Glass gem')}: ${tr(g.label)}`} onClick={()=>setGem(g.id)}><span className="gem-dot" aria-hidden="true" style={{'--gem-c':g.color} as React.CSSProperties}/>{tr(g.label)}<span className="gem-check" aria-hidden="true">✓</span></button>)}</div></div></div><p className="eyebrow">{t.eyebrow}</p><h1 className="trail-name">{lang==='hi'?'सौरभ':lang==='ar'?'سوراب':'SAURABH'}<br/>{lang==='hi'?'जाजू':lang==='ar'?'جاجو':'JAJU'}</h1><p className="hero-tagline">{t.h1a}{t.h1b} {t.h1c}</p><p className="hero-role">{tr('I build with')} <span aria-hidden="true"><RotatingRole/></span><span className="sr-only">{roles.join(', ')}</span></p><p className="hero-copy">{t.hero}</p><div className="hero-actions"><a className="button primary" href="#work">{t.work} <ArrowDownRight size={18}/></a><a className="button ghost" href="#lab">{t.lab}</a><a className="button ghost" href={resumeHref} download="Saurabh-Jaju-Resume.pdf"><Download size={18} strokeWidth={1.75} aria-hidden="true"/>{tr('Download résumé (PDF)')}</a></div><Proof lang={lang}/><TrailStatic lang={lang}/></div><figure className="hero-photo"><img src={heroPhoto} alt={tr('Portrait of Saurabh Jaju')} width={760} height={1140} fetchPriority="high" decoding="async"/><figcaption><span className="status-dot" aria-hidden="true"/>{tr('Saurabh Jaju · Dubai, UAE')}</figcaption></figure></div><div className="hero-meta"><span>JAVA / CLOUD / AI / AGENTS</span><span>01 — {tr('ENGINEERING × INTELLIGENCE')}</span></div></div><div className="hero-scroll" aria-hidden="true"><span/>{tr('SCROLL TO EXPLORE')}</div></section><Ticker/>
    <Section id="about" kicker={h.about[0]} number="01" title={h.about[1]}><p className="lead">{tr('A production engineering foundation is the starting point for AI engineering: APIs, distributed systems, cloud delivery, automation and the discipline to make intelligent systems observable, testable and reliable.')}</p><div className="focus-grid">{[['Software Engineering','Java · Spring Boot · Microservices · APIs',Code2],['Cloud & DevOps','Docker · Kubernetes · CI/CD · Cloud',Cloud],['AI Engineering','GenAI · LLMs · RAG · Agentic AI',Bot],['Intelligent Systems','Automation · Evaluation · Developer tooling',Network]].map(([title,text,Icon])=><article className="focus-card" key={title as string}><IconTile Icon={Icon as typeof Code2}/><h3>{tr(title as string)}</h3><p>{tr(text as string)}</p></article>)}</div><div className="evolution"><div className="evolution-line"/>{timeline.map(([n,title,text,Icon])=><div className="evolution-item lit" key={n}><IconTile Icon={Icon} size={24}/><span>{n}</span><div><b>{tr(title)}</b><small>{tr(text)}</small></div></div>)}</div></Section>
    <Section id="lab" kicker={h.lab[0]} number="02" title={h.lab[1]}><div className="lab-card"><div className="lab-orbit orbit-one"/><div className="lab-orbit orbit-two"/><div className="lab-progress" aria-hidden="true"><span style={{width:`${(activeIndex/(labNodes.length-1))*100}%`}}/></div><p className="lab-progress-label">{lang==='hi'?`चरण ${activeIndex+1} / ${labNodes.length} · देखने के लिए नोड पर टैप करें`:lang==='ar'?`الخطوة ${activeIndex+1} من ${labNodes.length} · اضغط عقدة لفحصها`:`Step ${activeIndex+1} of ${labNodes.length} · tap a node to inspect it`}</p><div className="lab-flow">{labNodes.map((node,i)=>{const NodeIcon=node.Icon;return <div key={node.name} className="flow-unit"><button className={`lab-node ${activeNode===node.name?'active':''} ${i<activeIndex?'done':''}`} onClick={()=>setActiveNode(node.name)} aria-pressed={activeNode===node.name} aria-label={lang==='hi'?`${tr(node.name)} नोड देखें`:lang==='ar'?`فحص عقدة ${tr(node.name)}`:`Inspect ${node.name} node`}><span className="lab-node-icon"><NodeIcon size={20} strokeWidth={1.75} aria-hidden="true"/></span><span className="lab-node-text"><small>{String(i+1).padStart(2,'0')}</small>{tr(node.name)}</span>{activeNode===node.name&&<Check size={14} aria-hidden="true" className="lab-check"/>}</button>{i<labNodes.length-1&&<div className={`flow-line ${i<activeIndex?'active':''}`} aria-hidden="true"><i/></div>}</div>})}</div><div className="lab-detail" key={activeNode} aria-live="polite"><IconTile Icon={ActiveLabIcon} size={28}/><div><span>{lang==='hi'?'सक्रिय नोड':lang==='ar'?'العقدة النشطة':'ACTIVE NODE'} / {tr(activeNode).toUpperCase()}</span><p>{tr(activeLab.detail)}</p><div className="chip-list lab-tags">{activeLab.tags.map(tag=><span key={tag}>{tag}</span>)}</div></div></div></div></Section>
    <Section id="capabilities" kicker={h.capabilities[0]} number="03" title={h.capabilities[1]}><div className="capability-grid">{capabilities.map(([title,text,Icon,flow,tags],i)=><article className="capability" key={title}><div className="cap-top"><IconTile Icon={Icon}/><span>AI / {String(i+1).padStart(2,'0')}</span></div><h3>{tr(title)}</h3><p>{tr(text)}</p><MiniFlow steps={flow}/><div className="chip-list cap-tags">{tags.map(tag=><span key={tag}>{tag}</span>)}</div></article>)}</div></Section>
    <Section id="stack" kicker={h.stack[0]} number="04" title={h.stack[1]}><div className="stack-grid">{stack.map(([title,items,Icon])=><article className="stack-card" key={title}><IconTile Icon={Icon}/><h3>{tr(title)}</h3><div className="chip-list">{items.map(item=><span key={item}>{item}</span>)}</div></article>)}</div></Section>
    <Section id="work" kicker={h.work[0]} number="05" title={h.work[1]}><div className="work-list">{projects.map(project=><ProjectItem key={project.number} project={project} lang={lang}/>)}</div></Section>
    <Section id="gallery" kicker={h.gallery[0]} number="06" title={h.gallery[1]}><InfiniteGallery lang={lang}/></Section>
    <Section id="experience" kicker={h.experience[0]} number="07" title={h.experience[1]}><div className="experience-intro"><p className="lead">{tr('The through-line is engineering discipline: design the system, automate the path to production, measure the result, then introduce intelligence where it creates leverage.')}</p></div><div className="timeline">{[['CURRENT DIRECTION','AI ENGINEERING','GenAI · LLM applications · Agentic systems · AI developer tooling',BrainCircuit],['SENIOR','SOFTWARE ENGINEERING','Java · APIs · Microservices · Enterprise integration',Code2],['FOUNDATION','CLOUD / DEVOPS','Containerization · CI/CD · testing · developer productivity',Container]].map(([a,b,c,Icon])=><div key={a as string}><IconTile Icon={Icon as typeof Code2}/><span>{tr(a as string)}</span><b>{tr(b as string)}</b><small>{tr(c as string)}</small></div>)}</div></Section>
    <Section id="build-log" kicker={h.build[0]} number="08" title={h.build[1]}><div className="build-log"><article><IconTile Icon={Bot}/><div><b>{tr('Agentic engineering experiments')}</b><p>{tr('Exploring tool use, planning, evaluation and practical AI workflows.')}</p></div><em><i className="status-dot" aria-hidden="true"/>{tr('ACTIVE')}</em></article><article><IconTile Icon={Code2}/><div><b>{tr('Developer automation')}</b><p>{tr('Repository rules, custom commands and AI-assisted test-generation patterns.')}</p></div><em><i className="status-dot" aria-hidden="true"/>{tr('ACTIVE')}</em></article><article><IconTile Icon={FlaskConical}/><div><b>{tr('Portfolio system')}</b><p>{tr('This site itself is being built as a gated engineering project with explicit acceptance criteria.')}</p></div><em><i className="status-dot building" aria-hidden="true"/>{tr('BUILDING')}</em></article></div></Section>
    <Section id="personal" kicker={h.personal[0]} number="09" title={h.personal[1]}><div className="personal-grid"><div className="poster poster-one"><span><MapPin size={16} strokeWidth={1.75} aria-hidden="true"/> DUBAI</span><b className="poster-line">{tr('BUILD FROM EVERYWHERE')}</b></div><div className="poster poster-two"><span><Plane size={16} strokeWidth={1.75} aria-hidden="true"/> TRAVEL / 01</span><b className="poster-line">{tr('SEE MORE. BUILD MORE.')}</b></div><div className="poster poster-three"><span><Mountain size={16} strokeWidth={1.75} aria-hidden="true"/> OMAN / 02</span><b className="poster-line">{tr('FIND THE HORIZON.')}</b></div></div></Section>
    <Section id="contact" kicker={h.contact[0]} number="10" title={h.contact[1]}><div className="contact"><div><p className="availability"><span className="status-dot" aria-hidden="true"/> {tr('Dubai, UAE · Open to AI engineering conversations')}</p><p className="contact-big">{tr('Open to conversations around AI engineering, developer automation, cloud-native systems and intelligent products.')}</p><p className="muted">{tr('Connect through the professional and engineering profiles below.')}</p></div><div className="contact-links"><a href="https://github.com/saurabhjaju2418" target="_blank" rel="noreferrer"><span className="contact-mark" aria-hidden="true">GH</span><span><b>GitHub</b><small>{tr('Code & open source ↗')}</small></span></a><a href="https://ae.linkedin.com/in/saurabhjaju" target="_blank" rel="noreferrer"><span className="contact-mark" aria-hidden="true">in</span><span><b>LinkedIn</b><small>{tr('Professional profile ↗')}</small></span></a><a href="mailto:saurabhjaju2418@gmail.com"><span className="contact-mark" aria-hidden="true"><Mail size={18} strokeWidth={1.75}/></span><span><b>Email</b><small>saurabhjaju2418@gmail.com ↗</small></span></a><a href={resumeHref} download="Saurabh-Jaju-Resume.pdf"><span className="contact-mark" aria-hidden="true"><Download size={18} strokeWidth={1.75}/></span><span><b>{tr('Résumé')}</b><small>{tr('2-page PDF · ATS friendly')}</small></span></a><CopyEmail lang={lang}/></div></div></Section>
  </main><footer className="footer"><span className="footer-brand"><span className="brand-mark" aria-hidden="true">SJ</span>© 2026 Saurabh Jaju</span><span>{tr('AI ENGINEER / SOFTWARE ENGINEERING / CLOUD / AGENTIC AI')}</span><a className="back-top" href="#top"><ArrowUp size={16} strokeWidth={1.75} aria-hidden="true"/> {tr('Back to top')}</a></footer></div>
}
export default App;
