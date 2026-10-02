import { useState } from 'react';
import { ArrowDownRight, Bot, Cloud, Code2, Github, Linkedin, Mail, Network, Menu, X } from 'lucide-react';

const navItems = [['About','#about'],['Lab','#lab'],['Work','#work'],['Experience','#experience'],['Contact','#contact']];
const focus = [
  ['Software Engineering','Java · Spring Boot · Microservices · APIs',Code2],
  ['Cloud & DevOps','Docker · Kubernetes · CI/CD · Cloud',Cloud],
  ['AI Engineering','GenAI · LLMs · RAG · Agentic AI',Bot],
  ['Intelligent Systems','Automation · Evaluation · Developer tooling',Network],
] as const;

function Nav(){
  const [open,setOpen] = useState(false);
  return <header className="nav-wrap"><nav className="nav" aria-label="Primary">
    <a className="brand" href="#top">SJ<span>/</span>AI</a>
    <div className={`nav-links ${open?'is-open':''}`}>{navItems.map(([label,href])=><a key={href} href={href} onClick={()=>setOpen(false)}>{label}</a>)}</div>
    <button className="menu" aria-label={open?'Close navigation':'Open navigation'} aria-expanded={open} onClick={()=>setOpen(v=>!v)}>{open?<X size={20}/>:<Menu size={20}/>}</button>
  </nav></header>;
}

function Section({id,kicker,title,children}:{id:string;kicker:string;title:string;children:React.ReactNode}){
  return <section id={id} className="section"><div className="container"><p className="kicker">{kicker}</p><h2>{title}</h2>{children}</div></section>;
}

export default function App(){
  return <div id="top"><Nav/><main>
    <section className="hero"><div className="hero-glow"/><div className="container hero-inner">
      <p className="eyebrow">SENIOR SOFTWARE ENGINEER → AI ENGINEER</p>
      <h1>Building <span>intelligent systems</span> with production-grade engineering.</h1>
      <p className="hero-copy">Saurabh Jaju — software engineering, cloud, automation, GenAI and agentic systems.</p>
      <div className="hero-actions"><a className="button primary" href="#work">Explore the work <ArrowDownRight size={18}/></a><a className="button ghost" href="#contact">Start a conversation</a></div>
      <div className="hero-meta"><span>JAVA / CLOUD / AI</span><span>01 — FOUNDATION</span></div>
    </div></section>

    <Section id="about" kicker="01 / ENGINEERING EVOLUTION" title="From distributed systems to intelligent systems.">
      <p className="lead">A production engineering foundation is the starting point for AI engineering: APIs, distributed systems, cloud delivery, automation and the discipline to make intelligent systems observable and reliable.</p>
      <div className="focus-grid">{focus.map(([title,text,Icon])=><article className="focus-card" key={title}><Icon size={22}/><h3>{title}</h3><p>{text}</p></article>)}</div>
    </Section>

    <Section id="lab" kicker="02 / AI ENGINEERING LAB" title="Systems, not slogans.">
      <div className="lab-card"><div className="node-row"><span>User</span><i>→</i><span>Agent</span><i>→</i><span>Planner</span><i>→</i><span>LLM</span></div><div className="node-row secondary"><span>Tools</span><i>↔</i><span>Execution</span><i>→</i><span>Evaluation</span><i>→</i><span>Result</span></div><p>Interactive architecture and experiments will be introduced in the next gated phase.</p></div>
    </Section>

    <Section id="work" kicker="03 / SELECTED WORK" title="Engineering evidence.">
      <div className="work-list">
        <article><span>01</span><div><h3>XSD → Java → JSON Schema</h3><p>Developer automation for generating production-ready Java models and JSON Schema from XSD inputs.</p></div></article>
        <article><span>02</span><div><h3>AI / Developer Automation</h3><p>AI-assisted engineering workflows, repository tooling and automated test-generation patterns.</p></div></article>
        <article><span>03</span><div><h3>WASOLA / API Modernization</h3><p>Enterprise API and integration engineering in an aviation environment.</p></div></article>
      </div>
    </Section>

    <Section id="experience" kicker="04 / EXPERIENCE" title="Enterprise engineering → AI engineering.">
      <div className="timeline"><div><b>Senior Software Engineering</b><span>Java · APIs · Microservices · Enterprise integration</span></div><div><b>Cloud & Automation</b><span>Containerization · CI/CD · developer productivity</span></div><div><b>AI Engineering</b><span>GenAI · LLM applications · RAG · Agentic systems</span></div></div>
    </Section>

    <Section id="contact" kicker="05 / FINAL SCENE" title="Let's build intelligent systems.">
      <div className="contact"><p>For engineering, AI automation and intelligent-system projects.</p><div className="contact-links"><a href="https://github.com/saurabhjaju2418" target="_blank" rel="noreferrer"><Github/> GitHub</a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><Linkedin/> LinkedIn</a><a href="mailto:saurabh@example.com"><Mail/> Email</a></div></div>
    </Section>
  </main><footer className="footer"><span>© 2026 Saurabh Jaju</span><span>AI ENGINEER / SOFTWARE ENGINEERING / CLOUD</span></footer></div>;
}
