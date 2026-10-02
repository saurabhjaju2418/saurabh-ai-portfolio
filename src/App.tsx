import { useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { ArrowDownRight, Bot, BrainCircuit, Cloud, Code2, Database, Github, Layers3, Linkedin, Mail, Menu, Network, Sparkles, X, Zap } from 'lucide-react';

type IconType = typeof Code2;

const navItems = [['About','#about'],['AI Lab','#lab'],['Capabilities','#capabilities'],['Work','#work'],['Experience','#experience'],['Build Log','#build-log'],['Contact','#contact']];

const capabilities = [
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
];

const projects = [
  {number:'01',title:'XSD → Java → JSON Schema',tag:'DEVELOPER AUTOMATION',text:'Automated the model-generation workflow from XSD inputs into Java classes and JSON Schema, with Jackson, OpenAPI and validation annotations as part of a production-oriented toolchain.',chips:['Java','XSD','JSON Schema','Jackson','OpenAPI']},
  {number:'02',title:'AI / Developer Automation',tag:'AI ENGINEERING',text:'AI-assisted engineering workflows spanning repository guidance, custom commands, automated test-generation patterns and developer productivity.',chips:['Agentic AI','GitLab Duo','Automation','Testing']},
  {number:'03',title:'WASOLA / API Modernization',tag:'ENTERPRISE AVIATION',text:'Enterprise API and integration engineering across aviation workflows, modernizing API contracts and delivery patterns while connecting cloud services with established systems.',chips:['Java','APIs','Kong','Mainframe','Cloud']},
  {number:'04',title:'Jarvis / Intelligent Assistant',tag:'PERSONAL AI BUILD',text:'An evolving personal assistant project exploring agentic workflows, automation and an AI-first developer experience. Claims are intentionally limited to the implemented project scope.',chips:['AI','Agents','Automation','Web']},
];

const timeline = [
  ['01','Java','Production software engineering foundation'],
  ['02','Microservices','Distributed systems and service architecture'],
  ['03','APIs','Contracts, integration and API economy'],
  ['04','Cloud','Containerized delivery and cloud platforms'],
  ['05','DevOps','CI/CD, testing and developer productivity'],
  ['06','Automation','Engineering workflows and reusable tooling'],
  ['07','GenAI','LLM applications and AI-assisted development'],
  ['08','Agentic AI','Agents, tools, planning and evaluation'],
  ['09','AI Engineering','Production-minded intelligent systems'],
];

const labNodes = ['User','Agent','Planner','LLM','Tools','Execution','Evaluation','Result'];

function Nav(){
  const [open,setOpen]=useState(false);
  return <header className="nav-wrap"><nav className="nav" aria-label="Primary"><a className="brand" href="#top">SJ<span>/</span>AI</a><div className={`nav-links ${open?'is-open':''}`}>{navItems.map(([label,href])=><a key={href} href={href} onClick={()=>setOpen(false)}>{label}</a>)}</div><button className="menu" aria-label={open?'Close navigation':'Open navigation'} aria-expanded={open} onClick={()=>setOpen(v=>!v)}>{open?<X size={20}/>:<Menu size={20}/>}</button></nav></header>
}

function Section({id,kicker,title,children,number}:{id:string;kicker:string;title:string;children:ReactNode;number?:string}){
  return <section id={id} className="section"><div className="container"><div className="section-head"><p className="kicker">{kicker}</p>{number&&<span className="section-number">{number}</span>}</div><h2>{title}</h2>{children}</div></section>
}

function App(){
  const [activeNode,setActiveNode]=useState('Agent');
  const activeIndex=useMemo(()=>labNodes.indexOf(activeNode),[activeNode]);
  return <div id="top">
    <Nav/>
    <main>
      <section className="hero">
        <div className="hero-grid" aria-hidden="true"/><div className="hero-glow"/>
        <div className="container hero-inner">
          <p className="eyebrow">SENIOR SOFTWARE ENGINEER → AI ENGINEER</p>
          <h1>Building <span>intelligent systems</span><br/>with production-grade engineering.</h1>
          <p className="hero-copy">Saurabh Jaju — software engineering, cloud, automation, GenAI and agentic systems. From enterprise APIs to AI-ready engineering workflows.</p>
          <div className="hero-actions"><a className="button primary" href="#work">Explore the work <ArrowDownRight size={18}/></a><a className="button ghost" href="#lab">Enter the AI lab</a></div>
          <div className="hero-meta"><span>JAVA / CLOUD / AI / AGENTS</span><span>01 — ENGINEERING × INTELLIGENCE</span></div>
        </div>
        <div className="hero-scroll" aria-hidden="true"><span/>SCROLL TO EXPLORE</div>
      </section>

      <Section id="about" kicker="01 / ENGINEERING EVOLUTION" number="01" title="From distributed systems to intelligent systems.">
        <p className="lead">A production engineering foundation is the starting point for AI engineering: APIs, distributed systems, cloud delivery, automation and the discipline to make intelligent systems observable, testable and reliable.</p>
        <div className="focus-grid">{[['Software Engineering','Java · Spring Boot · Microservices · APIs',Code2],['Cloud & DevOps','Docker · Kubernetes · CI/CD · Cloud',Cloud],['AI Engineering','GenAI · LLMs · RAG · Agentic AI',Bot],['Intelligent Systems','Automation · Evaluation · Developer tooling',Network]].map(([title,text,Icon])=><article className="focus-card" key={title as string}><Icon size={22}/><h3>{title as string}</h3><p>{text as string}</p></article>)}</div>
        <div className="evolution"><div className="evolution-line"/>{timeline.map(([n,title,text],i)=><div className={`evolution-item ${i<=activeIndex?'lit':''}`} key={n}><span>{n}</span><div><b>{title}</b><small>{text}</small></div></div>)}</div>
      </Section>

      <Section id="lab" kicker="02 / AI ENGINEERING LAB" number="02" title="Systems, not slogans.">
        <div className="lab-card">
          <div className="lab-orbit orbit-one"/><div className="lab-orbit orbit-two"/>
          <div className="lab-flow">{labNodes.map((node,i)=><div key={node} className="flow-unit"><button className={`lab-node ${activeNode===node?'active':''}`} onClick={()=>setActiveNode(node)} aria-label={`Inspect ${node} node`}><span>{String(i+1).padStart(2,'0')}</span>{node}</button>{i<labNodes.length-1&&<div className={`flow-line ${i<activeIndex?'active':''}`}><i/></div>}</div>)}</div>
          <div className="lab-detail"><span>ACTIVE NODE / {activeNode.toUpperCase()}</span><p>{activeNode==='User'?'Intent enters the system and becomes an explicit task.':activeNode==='Agent'?'The agent interprets intent and decides which capabilities are needed.':activeNode==='Planner'?'Planning decomposes the goal into executable steps.':activeNode==='LLM'?'The model reasons over instructions, context and available tools.':activeNode==='Tools'?'External tools provide real-world actions and enterprise context.':activeNode==='Execution'?'The system executes actions with observable state and controlled side effects.':activeNode==='Evaluation'?'Outputs are checked against deterministic and AI-assisted quality gates.':'A usable result is returned to the user with the relevant context.'}</p></div>
        </div>
      </Section>

      <Section id="capabilities" kicker="03 / AI CAPABILITIES" number="03" title="A practical AI engineering surface area.">
        <div className="capability-grid">{capabilities.map(([title,text,Icon])=><article className="capability" key={title as string}><div className="cap-top"><Icon size={19}/><span>AI / {String(capabilities.indexOf([title,text,Icon]) + 1).padStart(2,'0')}</span></div><h3>{title as string}</h3><p>{text as string}</p></article>)}</div>
      </Section>

      <Section id="stack" kicker="04 / TECH STACK" number="04" title="Production depth. Modern AI breadth.">
        <div className="stack-grid">{stack.map(([title,items,Icon])=><article className="stack-card" key={title as string}><Icon size={21}/><h3>{title as string}</h3><div className="chip-list">{(items as string[]).map(item=><span key={item}>{item}</span>)}</div></article>)}</div>
      </Section>

      <Section id="work" kicker="05 / PROJECT CASE STUDIES" number="05" title="Engineering evidence, not a logo wall.">
        <div className="work-list">{projects.map(project=><article className="project" key={project.number}><div className="project-number">{project.number}</div><div><p className="project-tag">{project.tag}</p><h3>{project.title}</h3><p>{project.text}</p><div className="chip-list">{project.chips.map(chip=><span key={chip}>{chip}</span>)}</div></div><ArrowDownRight className="project-arrow" size={22}/></article>)}</div>
      </Section>

      <Section id="experience" kicker="06 / EXPERIENCE" number="06" title="Enterprise engineering → AI engineering.">
        <div className="experience-intro"><p className="lead">The through-line is engineering discipline: design the system, automate the path to production, measure the result, then introduce intelligence where it creates leverage.</p></div>
        <div className="timeline">{[['CURRENT','AI ENGINEERING','GenAI · LLM applications · Agentic systems · AI developer tooling'],['SENIOR','SOFTWARE ENGINEERING','Java · APIs · Microservices · Enterprise integration'],['FOUNDATION','CLOUD / DEVOPS','Containerization · CI/CD · testing · developer productivity']].map(([a,b,c])=><div key={a}><span>{a}</span><b>{b}</b><small>{c}</small></div>)}</div>
      </Section>

      <Section id="build-log" kicker="07 / BUILD LOG" number="07" title="Still building.">
        <div className="build-log"><article><span>AI</span><div><b>Agentic engineering experiments</b><p>Exploring tool use, planning, evaluation and practical AI workflows.</p></div><em>ACTIVE</em></article><article><span>DEV</span><div><b>Developer automation</b><p>Repository rules, custom commands and AI-assisted test-generation patterns.</p></div><em>ACTIVE</em></article><article><span>LAB</span><div><b>Portfolio system</b><p>This site itself is being built as a gated engineering project with explicit acceptance criteria.</p></div><em>BUILDING</em></article></div>
      </Section>

      <Section id="personal" kicker="08 / PERSONAL FRAME" number="08" title="Engineering is the craft. Curiosity is the fuel.">
        <div className="personal-grid"><div className="poster poster-one"><span>DUBAI</span><b>BUILD<br/>FROM<br/>EVERYWHERE</b></div><div className="poster poster-two"><span>TRAVEL / 01</span><b>SEE<br/>MORE.<br/>BUILD<br/>MORE.</b></div><div className="poster poster-three"><span>OMAN / 02</span><b>FIND<br/>THE<br/>HORIZON.</b></div></div>
      </Section>

      <Section id="contact" kicker="09 / FINAL SCENE" number="09" title="Let's build intelligent systems.">
        <div className="contact"><div><p className="contact-big">Open to conversations around AI engineering, developer automation, cloud-native systems and intelligent products.</p><p className="muted">Public profile links will be finalized before release.</p></div><div className="contact-links"><a href="https://github.com/saurabhjaju2418" target="_blank" rel="noreferrer"><Github size={16}/> GitHub ↗</a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn ↗</a><a href="mailto:saurabhjaju2418@gmail.com"><Mail size={16}/> Email ↗</a></div></div>
      </Section>
    </main>
    <footer className="footer"><span>© 2026 Saurabh Jaju</span><span>AI ENGINEER / SOFTWARE ENGINEERING / CLOUD / AGENTIC AI</span></footer>
  </div>
}

export default App;
