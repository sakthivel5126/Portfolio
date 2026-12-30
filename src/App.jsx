import { CloudRain, Sprout, Scale, Utensils, Droplets, NotebookPen, Users, Cpu, CalendarDays, CalendarCheck, CodeXml, Briefcase, Store } from 'lucide-react';
import { useEffect, useRef, useState, lazy, Suspense } from 'react';
import { Link, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Award, BookOpen, BriefcaseBusiness, Check, Code2, Database, Download, ExternalLink, GraduationCap, Globe2, Layers3, Mail, Menu, Moon, Search, Sun, Terminal, X, Zap } from 'lucide-react';
import { useInView, useReducedMotion } from 'framer-motion';
import { flushSync } from 'react-dom';
import ContactForm from './components/contact/ContactForm';
import { GitHubIcon as Github } from './components/ui/BrandIcons';
import { profile } from './data/profile';
import { education } from './data/education';
import { certifications, experience, summits } from './data/certifications';
import { skillCategories } from './data/skills';
import { projects } from './data/projects';
import Hero from './components/home/Hero';
import Preloader from './components/ui/Preloader';
import {useCallback} from 'react';
import GalleryRail from './GalleryRail';
import {ArrowUp} from 'lucide-react';
import './portfolio.css';
import './gallery.css';
import './motion.css';

const ResumeViewer = lazy(() => import('./components/about/ResumeViewer'));
const sections = [
  ['Home','home'], ['About','about'], ['Skills','skills'], ['Education','education'],
  ['Experience','experience'], ['Summits Attended','summits'], ['Certifications','credentials'], ['Badges','badges'], ['Projects','projects'],
  ['Resume','resume'], ['Contact','contact'], ['Other Profiles','links']
];
const resumePath = profile.resumePaths[0];
const projectCategories = {1:'AI / IoT',2:'Salesforce',3:'AI / ML',4:'Web',5:'AI / ML',6:'Mobile',7:'Web',8:'Web',9:'Web',10:'Web',11:'Web',12:'Web',13:'Desktop'};
const projectVisuals = {
  12:{color:'#425ea1',title:'CareerAI',metric:'Skills',caption:'career planning',tags:['Goals','Resume','Jobs']},
  13:{color:'#34785b',title:'Direct Market',metric:'Orders',caption:'farm produce',tags:['Stock','Prices','Sales']},
  1:{ color:'#146c78', icon:'rain', title:'Harvesting advisor', metric:'784', caption:'districts covered', tags:['Rainfall','Tank monitoring','Recommendations'] },
  2:{ color:'#4867bc', icon:'orders', title:'Order management', metric:'CRM', caption:'centralised workflows', tags:['Inventory','Approvals','Deliveries'] },
  3:{ color:'#7250aa', icon:'legal', title:'Document assistant', metric:'35,892', caption:'legal sections indexed', tags:['Extract','Review','Export'] },
  4:{ color:'#b25538', icon:'food', title:'Food ordering', metric:'Web', caption:'ordering experience', tags:['Browse','Select','Order'] },
  5:{ color:'#268276', icon:'water', title:'Water quality analysis', metric:'WQI', caption:'quality classification', tags:['Sample','Predict','Treat'] },
  6:{ color:'#4076a5', icon:'notes', title:'Notes app', metric:'Cloud', caption:'Firestore storage', tags:['Create','View','Save'] },
  7:{ color:'#8b6743', icon:'clubs', title:'Campus events', metric:'KEC', caption:'clubs & cells', tags:['Events','Coordinator','Student'] },
  8:{ color:'#526c98', icon:'memory', title:'Memory allocation', metric:'OS', caption:'allocation simulation', tags:['Blocks','Requests','Fragmentation'] },
  10:{ color:'#277a73', title:'Employee leave management', metric:'HR', caption:'policy and approval workflows', tags:['Balance','Eligibility','Review'] },
  11:{ color:'#4c65bd', title:'Placement preparation', metric:'DSA', caption:'study and practice', tags:['Practice','Revision','Progress'] },
  9:{ color:'#9c6c46', icon:'hotel', title:'Table booking', metric:'Web', caption:'restaurant interface', tags:['Menu','Booking','Register'] },
};

const skillGroups = [...skillCategories.slice(0,2), {id:'backend',title:'Backend Development',skills:[{name:'Node.js'},{name:'Express.js'},{name:'REST APIs'}]}, ...skillCategories.slice(2)];
const social = [
  {label:'GitHub',href:profile.links.github,icon:Github},
  {label:'LeetCode',href:profile.links.leetcode,icon:Code2},
];

function Reveal({ children, className='', delay=0, as: Element='div' }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const visible = useInView(ref, { once: true, amount: .08 });
  return <Element ref={ref} className={className} data-reveal={visible || reduced ? 'shown' : 'waiting'}
    style={{'--enter-delay': delay + 's'}}>{children}</Element>;
}
function Section({id, eyebrow, title, intro, children, className=''}) {
  return <section id={id} className={'section '+className}><div className="wrap"><Reveal className="section-head"><div className="eyebrow">{eyebrow}</div><h2>{title}</h2>{intro && <p>{intro}</p>}</Reveal>{children}</div></section>;
}
function ResumeDownload({className='btn secondary'}) {
  return <a className={className} href={resumePath} download="Sakthivel_V_Resume.pdf"><Download size={17}/> Download resume</a>;
}
function Modal({title,children,onClose,wide=false}) {
  const dialog=useRef(null);
  useEffect(()=>{const el=dialog.current;el.showModal();return ()=>{if(el.open)el.close();};},[]);
  return <dialog ref={dialog} className={'modal '+(wide?'wide':'')} onCancel={e=>{e.preventDefault();onClose();}} onClick={e=>{if(e.target===e.currentTarget)onClose();}}>
    <div className="dialog-inner"><div className="dialog-head"><h2>{title}</h2><button type="button" aria-label="Close dialog" className="icon-btn" onClick={onClose}><X size={20}/></button></div>{children}</div>
  </dialog>;
}

function ProjectVisual({project}) {
  const v=projectVisuals[project.id]||{color:'#526c98',title:project.title,metric:'Project',caption:'',tags:[]};
  return project.image?<div className="project-picture"><img src={project.image} loading="lazy" alt={project.title+' application screenshot'}/></div>:
    <div className="project-visual" style={{'--project-color':v.color}} aria-label={project.title+' project concept illustration'}>
      <div className="visual-window"><div className="visual-chrome"><i/><i/><i/><small>{v.title}</small></div><div className="visual-body"><div><span>{v.caption}</span><strong>{v.metric}</strong><span className="visual-mini">PROJECT OVERVIEW</span></div><div className="mini-chart"><span style={{height:'35%'}}/><span style={{height:'62%'}}/><span style={{height:'46%'}}/><span style={{height:'82%'}}/><span style={{height:'66%'}}/></div></div><div className="visual-tags">{v.tags.map(tag=><span key={tag}>{tag}</span>)}</div></div><span className="illustration-label">Project illustration</span>
    </div>;
}
const coverIcons=[CloudRain,Sprout,Scale,Utensils,Droplets,NotebookPen,Users,Cpu,CalendarDays,CalendarCheck,CodeXml,Briefcase,Store];
function ProjectCard({project,onOpen,compact}) {
  const Icon=coverIcons[project.id-1] || CodeXml;
  return <article className="project-card">
    {compact && !project.image ?
      <button className="cover" style={{'--tone':projectVisuals[project.id].color}} onClick={()=>onOpen(project)} aria-label={'Open '+project.title}>
        <span className="cover-badge">{projectCategories[project.id]}</span>
        <span className="glass-symbol"><Icon strokeWidth={1.45}/></span>
      </button> : <ProjectVisual project={project}/>}
    <div className="project-content"><div className="project-category">{projectCategories[project.id]}</div><h3>{project.title}</h3><p>{project.description}</p><div className="tags">{project.tech.slice(0,5).map(t=><span key={t}>{t}</span>)}</div><div className="row project-actions"><button className="text-button" onClick={()=>onOpen(project)}>Case study <ArrowUpRight size={16}/></button>{project.github&&<a href={project.github} target="_blank" rel="noreferrer" className="icon-btn" aria-label={'GitHub repository for '+project.title}><Github size={19}/></a>}{project.demo&&<a href={project.demo} target="_blank" rel="noreferrer" className="text-button" aria-label={'Live demo for '+project.title}>Live demo <ExternalLink size={15}/></a>}</div></div>
  </article>;
}
function ProjectGallery({all=false}) {
  const [filter,setFilter]=useState('All');
  const [selected,setSelected]=useState(null);
  const categories=['All',...new Set(Object.values(projectCategories))];
  const ranked = [1,10,12,5,4,3,7,8,2,13,6,9,11].map(id=>projects.find(p=>p.id===id)).filter(Boolean); const filtered=ranked.filter(p=>filter==='All'||projectCategories[p.id]===filter);
  const cards=filtered.map((p,i)=><Reveal key={p.id} delay={i%3*.075}><ProjectCard compact={!all} project={p} onOpen={setSelected}/></Reveal>);
  return <>
    <div className="filter-row" aria-label="Project filters">{categories.map(c=><button onClick={()=>setFilter(c)} className={filter===c?'selected':''} key={c}>{c}</button>)}</div>
    {all ? <div className="project-grid">{cards}</div> : <GalleryRail label="projects" key={filter}>{cards}</GalleryRail>}
    {!all&&<div className="center"><Link className="btn secondary" to="/projects">View all {projects.length} projects <ArrowRight size={17}/></Link></div>}
    {selected&&<Modal title={selected.title} onClose={()=>setSelected(null)} wide><ProjectVisual project={selected}/><p className="case-intro">{selected.description}</p><h3>What it does</h3><ul className="detail-list">{selected.details.map(d=><li key={d}><Check size={17}/>{d}</li>)}</ul><h3>Technologies used</h3><div className="tags case-tags">{selected.tech.map(t=><span key={t}>{t}</span>)}</div><div className="row">{selected.github&&<a className="btn primary" href={selected.github} target="_blank" rel="noreferrer"><Github size={18}/> Source code <ArrowUpRight size={16}/></a>}{selected.demo&&<a className="btn secondary" href={selected.demo} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={16}/></a>}</div></Modal>}
  </>;
}

function IdentityCard() {
  const reduced = useReducedMotion();
  const [tilt,setTilt]=useState({x:0,y:0});
  const dragging=useRef(null);
  const [pos,setPos]=useState({x:0,y:0});
  return <div className="id-wrap"><div className="lanyard" aria-hidden="true"/><div className="id-card" role="group" aria-label="Interactive personal identity card" style={{transform:'translate('+pos.x+'px,'+pos.y+'px) rotateX('+tilt.x+'deg) rotateY('+tilt.y+'deg)'}} onPointerDown={e=>{if(reduced || e.target.closest('a'))return;dragging.current={x:e.clientX-pos.x,y:e.clientY-pos.y};e.currentTarget.setPointerCapture(e.pointerId);}} onPointerMove={e=>{if(reduced)return;if(dragging.current){setPos({x:Math.max(-65,Math.min(65,e.clientX-dragging.current.x)),y:Math.max(-35,Math.min(35,e.clientY-dragging.current.y))});}else{const r=e.currentTarget.getBoundingClientRect();setTilt({x:(.5-(e.clientY-r.top)/r.height)*12,y:((e.clientX-r.left)/r.width-.5)*16});}}} onPointerUp={()=>{dragging.current=null;setPos({x:0,y:0});setTilt({x:0,y:0});}} onPointerCancel={()=>{dragging.current=null;setPos({x:0,y:0});setTilt({x:0,y:0});}} onPointerLeave={()=>{if(!dragging.current)setTilt({x:0,y:0});}}>
    <div className="id-top"><span>DEVELOPER ID</span></div><img src={profile.profileImage} alt="Sakthivel V portrait" loading="lazy"/><strong>{profile.name}</strong><span>Full Stack Developer</span><small>Kongu Engineering College</small><a className="id-link" href={profile.links.github} target="_blank" rel="noreferrer"><Github size={16}/> GitHub profile <ArrowUpRight size={13}/></a>
  </div><small className="id-hint">Drag or move your cursor over the card</small></div>;
}
function About() {
  return <section id="about" className="section about-section"><div className="wrap">
    <Reveal className="about-feature"><div className="about-copy"><h2>About me</h2><p>I’m Sakthivel, a student at Kongu Engineering College who enjoys building practical applications, solving problems, and exploring how technology can improve everyday life.</p><p>My interests span software development, full-stack projects, AI and user-centered design.</p><div className="about-meta"><span><GraduationCap size={18}/> Kongu Engineering College</span></div><div className="signature" aria-label="Sakthivel V">Sakthivel V.</div></div><div className="portrait"><img src="/about.webp" style={{width:"100%",height:"100%",objectFit:"cover",objectPosition:"center 72%"}} alt="Sakthivel V outdoors in a navy suit" loading="lazy"/></div></Reveal>
    <div className="about-bento"><Reveal className="bento identity-bento"><h3>My developer identity</h3><IdentityCard/></Reveal><Reveal className="bento interests"><div className="eyebrow">What drives me</div><h3>Ideas into working software.</h3><p>Learning continuously through hands-on projects, exploring emerging technology, and building skills for a software development career.</p><a className="text-button" href="#skills">See my skills <ArrowRight size={16}/></a></Reveal></div>
  </div></section>;
}

function Experience() {
  return <Section id="experience" eyebrow="Experience" title="Training & experience" intro="Training programs and practical learning experiences."><div className="timeline">{[...experience].reverse().map((item,i)=><Reveal key={item.id} className="timeline-item" delay={i*.08}><div className="timeline-dot"><BriefcaseBusiness size={20}/></div><div className="timeline-card"><div className="timeline-top"><span>{item.company}</span><small>{item.period}</small></div><h3>{item.role}</h3><p>{item.description}</p></div></Reveal>)}</div></Section>;
}
function Summits() {
  const [selected,setSelected]=useState(null);
  return <Section id="summits" eyebrow="Events" title="Summits Attended">
    <div style={{display:'grid',gap:15,maxWidth:900}}>
      {summits.map(item=><Reveal key={item.id} className="timeline-card">
        <div className="timeline-top"><span>{item.company}</span><small>{item.period}</small></div>
        <div style={{display:'flex',flexWrap:'wrap',alignItems:'flex-start',gap:20}}>
          <div style={{flex:'1 1 240px',minWidth:0}}><h3>{item.role}</h3><p>{item.description}</p></div>
          <button type="button" aria-label="Enlarge summit photo" onClick={()=>setSelected(item)} style={{position:'relative',display:'block',width:'min(100%,160px)',padding:0,border:0,borderRadius:12,background:'transparent',cursor:'zoom-in',flexShrink:0}}>
            <img loading="lazy" src={item.image} alt="ServiceNow University AI Skills Summit attendee badge at Le Meridien" width="160" height="284" style={{display:'block',width:'100%',height:'auto',borderRadius:12}}/>
            <span aria-hidden="true" style={{position:'absolute',right:8,bottom:8,display:'grid',placeItems:'center',width:32,height:32,borderRadius:8,background:'#1e1e1ee0',color:'#fff'}}><Search size={17}/></span>
          </button>
        </div>
      </Reveal>)}
    </div>
    {selected&&<Modal title={selected.role} wide onClose={()=>setSelected(null)}><img src={selected.image} alt={selected.role+' attendee badge photograph'} style={{display:'block',width:'auto',maxWidth:'100%',height:'auto',maxHeight:'72dvh',objectFit:'contain',margin:'0 auto',borderRadius:12}}/></Modal>}
  </Section>;
}
const skillIcons=[Terminal,Code2,Layers3,Database,Globe2,Zap];
function Skills(){return <Section id="skills" eyebrow="Toolkit" title="Skills & technologies" intro="Languages, frameworks and tools I use to bring projects to life."><div className="skills-grid">{skillGroups.map((g,i)=>{const Icon=skillIcons[i%skillIcons.length];return <Reveal key={g.id} className="skill-card" delay={i%3*.07}><div className="skill-heading"><div className="skill-icon"><Icon size={24}/></div><h3>{g.title.trim()}</h3></div><div className="tags">{g.skills.map(s=><span key={s.name}><b aria-hidden="true">{({Python:"Py",Java:"J",JavaScript:"JS",React:"⚛",HTML:"</>",CSS:"#","Node.js":"N","REST APIs":"{}",MySQL:"SQL",MongoDB:"M",PostgreSQL:"Pg","Adobe Illustrator":"Ai","Adobe Photoshop":"Ps","Adobe Premiere Pro":"Pr"})[s.name]||s.name[0]}</b>{s.name}</span>)}</div></Reveal>;})}</div></Section>}
function Education(){return <Section id="education" eyebrow="Education" title="My academic journey"><div className="education-roadmap">{education.map((e,i)=><Reveal className="education-step" key={e.id} delay={i*.1}><div className="education-marker"><GraduationCap size={23}/></div><div className="education-card"><div className="eyebrow">{e.period}</div><h3>{e.degree}</h3><p>{e.school}</p><strong>{e.description}</strong></div></Reveal>)}</div></Section>}
function CertificateGallery({all=false}) {
  const [selected,setSelected]=useState(null);
  const cards=certifications.map((c,i)=>
    <Reveal className="cert-card" key={c.id} delay={i%4*.075}>
      <button type="button" className="cert-image" onClick={()=>setSelected(c)} aria-label={'View '+c.name}>
        {!all && <strong className="cover-badge">{c.issuer}</strong>}
        <img loading="lazy" src={c.file} alt={c.name+' certificate'}/>
        <span><Search size={16}/> View</span>
      </button>
      <div className="cert-meta"><Award size={19}/><div><h3>{c.name}</h3><p>{all && c.issuer+' · '}{c.year}</p></div></div>
    </Reveal>);
  return <>
    {all ? <div className="certificate-grid">{cards}</div> : <GalleryRail label="certifications">{cards}</GalleryRail>}
    {!all&&<div className="center"><Link className="btn secondary" to="/certifications">View all {certifications.length} certifications <ArrowRight size={17}/></Link></div>}
    {selected&&<Modal title={selected.name} wide onClose={()=>setSelected(null)}><img className="certificate-full" src={selected.file} alt={selected.name+' certificate'}/></Modal>}</>;
}
const badges = [
  {
    name: 'Salesforce Certified Platform Developer',
    issuer: 'Salesforce',
    image: '/salesforce-developer.png'
  },
  {
    name: '50 Days Badge 2026',
    issuer: 'LeetCode',
    image: '/leetcode-50.png',
    url: profile.links.leetcode,
    action: 'View profile'
  },
  {
    name: 'Artificial Intelligence Fundamentals',
    issuer: 'IBM SkillsBuild',
    image: '/ibm-ai-fundamentals.png',
    url: 'https://www.credly.com/badges/97f8aea6-0515-494c-b96e-e3a6342ac81e',
    action: 'View on Credly'
  },
  {
    name: 'Getting Started with Artificial Intelligence',
    issuer: 'IBM SkillsBuild',
    image: '/ibm-ai-start.png',
    url: 'https://www.credly.com/badges/d756ab90-92b8-42fd-a672-cecbdf5bde3c',
    action: 'View on Credly'
  }
];

function Badges() {
  return <Section id="badges" eyebrow="Achievements" title="Badges">
    <div className="badge-gallery">
      {badges.map(({name,issuer,image,url,action},i) => (
        <Reveal as="article" delay={i*.075} className="credential-badge" key={name}>
          <img className="badge-art" loading="lazy" src={image} alt="" width="140" height="140"/>
          <strong>{name}</strong>
          <small>{issuer}</small>
          {url && <a href={url} target="_blank" rel="noopener noreferrer" className="badge-open"
            aria-label={action+' - '+name}>{action}<ArrowUpRight size={16}/></a>}
        </Reveal>
      ))}
    </div>
  </Section>;
}

function CodingProfiles(){
  return <Section id="links" eyebrow="GitHub & LeetCode" title="Other Profiles"><div className="coding-grid">{social.map(({label,href,icon:Icon})=><Reveal className="coding-card" key={label}><div className="coding-top"><Icon size={25}/><a href={href} target="_blank" rel="noreferrer" aria-label={'Open '+label}><ArrowUpRight size={22}/></a></div><h3>{label}</h3><a href={href} target="_blank" rel="noreferrer" className="text-button">View profile <ArrowUpRight size={16}/></a></Reveal>)}</div></Section>;
}
function Resume(){return <Section id="resume" eyebrow="Resume" title="A quick look at my experience."><Reveal className="resume-block"><div className="resume-paper"><div className="paper-top"><strong>{profile.name}</strong><span>Software Development</span></div><div className="paper-line"/><b>PROFILE</b><i/><i/><b>TECHNICAL SKILLS</b><i/><i/><b>PROJECTS & EXPERIENCE</b><i/><i/><i/><b>EDUCATION</b><i/><div className="paper-footer"><BookOpen size={17}/> Resume preview</div></div><div><h3>{profile.name}</h3><p>Get my current resume for a concise overview of my skills, education, projects and training.</p><div className="row"><Suspense fallback={<a className="btn secondary" href={resumePath} target="_blank" rel="noreferrer">Open resume</a>}><ResumeViewer resumePaths={profile.resumePaths}/></Suspense><ResumeDownload/></div></div></Reveal></Section>}
function Contact(){return <Section id="contact" eyebrow="Contact" title="Let’s build something together." intro="Have an internship opportunity, a project idea, or a question? I’d love to hear from you."><Reveal className="contact-layout"><div className="contact-copy"><div className="contact-icon"><Mail size={30}/></div><h3>Send a message</h3><p>I’m happy to discuss opportunities and collaborations.</p></div><div className="form-panel"><ContactForm embedded/></div></Reveal></Section>}
function BackTop(){
const [show,setShow]=useState(false);
useEffect(()=>{const update=()=>setShow(window.scrollY>450);update();window.addEventListener('scroll',update);return()=>window.removeEventListener('scroll',update)},[]);
return show?<button className="backtop" title="Back to top" aria-label="Back to top" onClick={()=>window.scrollTo({top:0})}><ArrowUp/></button>:null
}
function Header({theme,toggleTheme}) {
  const location=useLocation();const [menu,setMenu]=useState(false);const [active,setActive]=useState('home');const progress=useRef(null);
  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if(progress.current) progress.current.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0) + ')';
      const targets = document.querySelectorAll('main section[id]');
      let current = 'home';
      for (const target of targets) {
        if (target.getBoundingClientRect().top <= 160) current = target.id;
      }
      if (max > 0 && window.scrollY >= max - 1 && targets.length) {
        current = targets[targets.length - 1].id;
      }
      setActive(current);
    };
    update();
    window.addEventListener('scroll', update, {passive:true});
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [location.pathname]);
  const [query,setQuery] = useState('');
  const navigate = useNavigate();
  const matches = sections.filter(([label]) => label.toLowerCase().includes(query.trim().toLowerCase()));
  const wrapper = useRef(null);
  const trigger = useRef(null);
  useEffect(() => {
    if (!menu) return;
    const dismiss = event => {
      if (!wrapper.current?.contains(event.target)) setMenu(false);
    };
    const onKey = event => {
      if (event.key === 'Escape') {
        setMenu(false);
        trigger.current?.focus();
      }
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') setMenu(false);
    };
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
      document.removeEventListener('keydown', onKey);
    };
  }, [menu]);

  return <header className="nav-shell">
    <div className="nav-wrap">
      <Link className="wordmark" to="/#home">Sakthi's Portfolio</Link>
      <div className="nav-controls">
        <button className="icon-btn" onClick={toggleTheme} aria-label={theme==='dark'?'Switch to light mode':'Switch to dark mode'}>
          {theme==='dark'?<Sun size={20}/>:<Moon size={19}/>}
        </button>
        <div ref={wrapper}>
          <button ref={trigger} className="icon-btn menu-btn" onClick={()=>{setQuery('');setMenu(v=>!v)}}
            aria-controls="portfolio-menu" aria-expanded={menu} aria-label={menu?'Close menu':'Open menu'}>
            {menu?<X size={22}/>:<Menu size={23}/>}
          </button>
          <nav id="portfolio-menu" className="nav-links" inert={!menu} aria-label="Main navigation">
            <div className="section-search">
              <label htmlFor="section-query">Go to section</label>
              <div>
                <Search size={17} aria-hidden="true"/>
                <input id="section-query" type="search" autoComplete="off" enterKeyHint="go"
                  placeholder="Search sections" value={query} onChange={e=>setQuery(e.target.value)}
                  onKeyDown={e=>{
                    if (e.key !== 'Enter' || e.nativeEvent.isComposing || !matches.length) return;
                    e.preventDefault();
                    setMenu(false);
                    navigate('/#'+matches[0][1]);
                  }}/>
              </div>
            </div>
            {!matches.length && <p className="section-empty" role="status">No matching section</p>}
            {matches.map(([label,id],i)=><Link style={{'--menu-delay':Math.min(i,8)*24+'ms'}} key={id} to={'/#'+id}
              aria-current={active===id && location.pathname==='/'?'location':undefined}
              onClick={()=>setMenu(false)}>{label}</Link>)}
          </nav>
        </div>
      </div>
      <div className="progress-bar" aria-hidden="true" ref={progress}/>
    </div>
  </header>
}
function CommandPalette({close,toggleTheme}){
  const [q,setQ]=useState('');const navigate=useNavigate();const location=useLocation();
  const commands=[...sections.map(([label,id])=>({label:'Go to '+label,action:()=>{if(location.pathname==='/'){document.getElementById(id)?.scrollIntoView();}else{navigate('/#'+id)}}})),{label:'View certifications',action:()=>navigate('/certifications')},{label:'Download resume',action:()=>{const a=document.createElement('a');a.href=resumePath;a.download='Sakthivel_V_Resume.pdf';a.click();}},{label:'Switch theme',action:toggleTheme},{label:'Open GitHub',action:()=>window.open(profile.links.github,'_blank','noopener,noreferrer')}];
  const items=commands.filter(c=>c.label.toLowerCase().includes(q.toLowerCase()));
  function run(c){c.action();close();}
  return <Modal title="Quick navigation" onClose={close}><div className="command-search"><Search size={19}/><input autoFocus placeholder="Search for a page or action" value={q} onChange={e=>setQ(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'&&items.length)run(items[0]);}}/></div><div className="command-items">{items.map(c=><button key={c.label} onClick={()=>run(c)}>{c.label}<ArrowRight size={15}/></button>)}{!items.length&&<p>No matching actions.</p>}</div><small>Ctrl / ⌘ + K to open · Esc to close</small></Modal>;
}
function Home({theme}){return <main><div id="home"><Hero theme={theme}/></div><About/><Skills/><Education/><Experience/><Summits/><Section id="credentials" eyebrow="Credentials" title="Certifications"><CertificateGallery/></Section><Badges/><Section id="projects" eyebrow="Selected work" title="Projects I’ve built." intro="Explore applications across web development, AI, IoT and enterprise software."><ProjectGallery/></Section><Resume/><Contact/><CodingProfiles/></main>}
function App(){
  const [theme,setTheme]=useState(()=>{try{return localStorage.getItem('portfolio-theme')||'light'}catch{return 'light'}});
  const [command,setCommand]=useState(false);const location=useLocation();
  const reduced = useReducedMotion();
  function toggleTheme(event) {
    const change = () => setTheme(t=>t==='dark'?'light':'dark');
    if (reduced || !document.startViewTransition) return change();
    const rect = event?.currentTarget?.getBoundingClientRect();
    const root = document.documentElement;
    root.style.setProperty('--theme-x', rect ? rect.left+rect.width/2+'px' : '50%');
    root.style.setProperty('--theme-y', rect ? rect.top+rect.height/2+'px' : '40%');
    document.startViewTransition(() => flushSync(change));
  }
  const [loading,setLoading]=useState(()=>{
    if(location.pathname!=='/' || location.hash || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    try { return !localStorage.getItem('portfolio-intro-v2'); } catch { return true; }
  });
const finish=useCallback(()=>{
    try { localStorage.setItem('portfolio-intro-v2','seen'); } catch { /* Storage may be unavailable. */ }
    setLoading(false);
  },[]);
useEffect(()=>{document.documentElement.dataset.theme=theme;try {localStorage.setItem('portfolio-theme',theme);} catch { /* Private browsing */ }document.querySelector('meta[name=theme-color]')?.setAttribute('content',theme==='dark'?'#101218':'#fafbfc');},[theme]);
  useEffect(() => {
    if (!location.hash) {
      window.scrollTo({top:0,behavior:'instant'});
      return;
    }
    const frame = requestAnimationFrame(() => {
      const target = document.getElementById(location.hash.slice(1));
      if (!target) return;
      target.tabIndex = -1;
      target.focus({preventScroll:true});
      target.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    });
    return () => cancelAnimationFrame(frame);
  }, [location.key,location.hash]);
  useEffect(()=>{const handle=e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();setCommand(v=>!v);}};window.addEventListener('keydown',handle);return()=>window.removeEventListener('keydown',handle);},[]);
  return <div className={loading?'site introducing':'site'}><a className="skip-link" href="#projects">Skip to projects</a><Preloader dark={theme==="dark"} isActive={loading} onComplete={finish}/>{!loading&&<><BackTop/><Header theme={theme} toggleTheme={toggleTheme}/></>}<Routes><Route path="/" element={<Home theme={theme}/>}/><Route path="/projects" element={<main className="subpage"><Section id="projects" eyebrow="Portfolio" title="All projects" intro="Browse my applications by category."><ProjectGallery all/></Section><div className="wrap return-home"><Link className="btn secondary" to="/#projects"><ArrowLeft size={18}/> Back to Projects</Link></div></main>}/><Route path="/certifications" element={<main className="subpage"><Section id="credentials" eyebrow="Credentials" title="All certifications"><CertificateGallery all/></Section><div className="wrap return-home"><Link className="btn secondary" to="/#credentials"><ArrowLeft size={18}/> Back to Certifications</Link></div></main>}/><Route path="*" element={<main className="subpage wrap"><h1>Page not found</h1><Link to="/">Return home</Link></main>}/></Routes>{command&&<CommandPalette close={()=>setCommand(false)} toggleTheme={toggleTheme}/>}</div>
}
export default App;
