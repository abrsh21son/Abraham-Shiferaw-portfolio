"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { ArrowDown, ArrowUp, ArrowUpRight, Bot, BriefcaseBusiness, ChartColumn, Check, Code2, Command, FileText, FolderLock, Globe, GraduationCap, House, Layers, Mail, Menu, MessageCircle, Moon, Network, PanelsTopLeft, Phone, Plane, Radio, Scale, Server, Store, Sun, UserRound, Users, Video, X } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { education, experience, interests, languages, learning, practiceMarquee, profile, projects, skills, stackMarquee, type Project, type ProjectPreview } from "@/data/portfolio"

const navItems = [
  { label: "Home", href: "/", icon: House, key: "G H" },
  { label: "About", href: "/about", icon: UserRound, key: "A" },
  { label: "Projects", href: "/projects", icon: PanelsTopLeft, key: "P" },
  { label: "Skills", href: "/skills", icon: Code2, key: "S" },
  { label: "Experience", href: "/experience", icon: BriefcaseBusiness, key: "E" },
  { label: "Education", href: "/education", icon: GraduationCap, key: "D" },
  { label: "Contact", href: "/contact", icon: Mail, key: "C" },
]
const { email, phone } = profile
/** Frontend-only delivery via Web3Forms (no backend). The access key is public by design and routes mail to the owner's inbox. */
const contactEndpoint = "https://api.web3forms.com/submit"
const web3formsKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "1a59d003-93df-4807-bdaf-e676b153d372"
const interestIcons = [Server, Network, Radio, Bot, Layers]
const projectIcons = { GraduationCap, FolderLock, Video, Scale, Users, Plane, Store, ChartColumn }
const ease = [0.22, 1, 0.36, 1] as const

function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduced = useReducedMotion()
  return <motion.div className={className} initial={reduced ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.14 }} transition={{ duration: 0.65, ease, delay }}>{children}</motion.div>
}

function Eyebrow({ children, index }: { children: React.ReactNode; index: string }) {
  return <div className="eyebrow"><span>{index}</span><span className="eyebrow-line" />{children}</div>
}

function Navigation({ pathname, dark, setDark }: { pathname: string; dark: boolean; setDark: (value: boolean) => void }) {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [palette, setPalette] = useState(false)
  useEffect(() => {
    const handle = (event: KeyboardEvent) => { if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); setPalette((value) => !value) } if (event.key === "Escape") { setPalette(false); setOpen(false) } }
    window.addEventListener("keydown", handle)
    return () => window.removeEventListener("keydown", handle)
  }, [])
  const jump = (href: string) => { router.push(href); setOpen(false); setPalette(false) }
  const toggleTheme = () => {
    const next = !dark
    const documentWithTransition = document as Document & { startViewTransition?: (callback: () => void) => void }
    if (documentWithTransition.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) documentWithTransition.startViewTransition(() => setDark(next))
    else setDark(next)
  }
  return <>
    <header className="nav-wrap"><div className="sidebar-head"><Link className="wordmark" href="/" aria-label="Abraham Shiferaw, home"><b>ABRAHAM</b><span>SHIFERAW</span></Link></div><nav className="nav-pill" aria-label="Portfolio pages">{navItems.map((item) => { const Icon = item.icon; const active = pathname === item.href; return <Link key={item.href} href={item.href} className={active ? "nav-link active" : "nav-link"} aria-current={active ? "page" : undefined} ><Icon aria-hidden="true"/><span className="nav-label">{item.label}</span><kbd>{item.key}</kbd>{active && <motion.span className="active-nav-pill" layoutId="active-nav-pill" transition={{ type: "spring", stiffness: 300, damping: 30 }} />}</Link> })}</nav><div className="nav-actions"><div className="availability"><i/><span>Available for work</span><ClockLabel /></div>{profile.resume ? <ResumeLink variant="chip"/> : null}<button className="icon-button theme-button" onClick={toggleTheme} aria-label={`Switch to ${dark ? "light" : "dark"} mode`}>{dark ? <Sun /> : <Moon />}</button><button className="icon-button menu-button" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"}>{open ? <X /> : <Menu />}</button></div></header>
    <nav className="mobile-dock" aria-label="Portfolio navigation">{navItems.map((item) => { const Icon = item.icon; const active = pathname === item.href; return <Link key={item.href} href={item.href} className={active ? "dock-link active" : "dock-link"} aria-label={item.label} aria-current={active ? "page" : undefined}><Icon aria-hidden="true"/><span>{item.label}</span></Link> })}</nav>
    
    <AnimatePresence>{open && <motion.div className="mobile-menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><div className="mobile-menu-top"><span>Navigate</span><button className="icon-button" onClick={() => setOpen(false)} aria-label="Close menu"><X /></button></div>{navItems.map((item, index) => <motion.button key={item.href} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * .045 }} onClick={() => jump(item.href)}><span>0{index + 1}</span>{item.label}<ArrowUpRight /></motion.button>)}<p className="mobile-menu-foot">ABRAHAM SHIFERAW · SOFTWARE ENGINEER</p></motion.div>}</AnimatePresence>
    <AnimatePresence>{palette && <motion.div className="palette-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => event.target === event.currentTarget && setPalette(false)}><motion.div className="palette" initial={{ opacity: 0, y: -12, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -12 }} role="dialog" aria-modal="true" aria-label="Command menu"><div className="palette-search"><Command /><span>Go to page…</span><kbd>ESC</kbd></div>{navItems.map((item, index) => <button key={item.href} onClick={() => jump(item.href)}><span className="palette-number">0{index + 1}</span>{item.label}<ArrowUpRight /></button>)}<button onClick={() => { toggleTheme(); setPalette(false) }}><span className="palette-number">◐</span>Toggle appearance<span className="palette-shortcut">⌘ ⇧ L</span></button><button onClick={() => { navigator.clipboard?.writeText(email); setPalette(false) }}><span className="palette-number"><Mail /></span>Copy email<span className="palette-shortcut">↵</span></button>{education.filter((entry) => entry.kind === "program").map((entry) => <button key={entry.degree} onClick={() => jump("/education")}><span className="palette-number"><GraduationCap /></span>{entry.degree}<ArrowUpRight /></button>)}<a className="palette-social" href={profile.whatsapp} target="_blank" rel="noreferrer"><span className="palette-number"><MessageCircle /></span>Chat on WhatsApp<ArrowUpRight /></a><a className="palette-social" href={profile.linkedin} target="_blank" rel="noreferrer"><span className="palette-number"><BriefcaseBusiness /></span>LinkedIn profile<ArrowUpRight /></a>{profile.github ? <a className="palette-social" href={profile.github} target="_blank" rel="noreferrer"><span className="palette-number"><Code2 /></span>GitHub profile<ArrowUpRight /></a> : null}</motion.div></motion.div>}</AnimatePresence>
  </>
}

function Hero() {
  const [word, setWord] = useState(0)
  const words = ["purpose.", "precision.", "a deep understanding of problems."]
  useEffect(() => { const timer = window.setInterval(() => setWord((current) => (current + 1) % words.length), 2900); return () => window.clearInterval(timer) }, [])
  return <section id="home" className="hero section-shell"><div className="hero-content"><Reveal><div className="hero-kicker"><span className="status-pip"/> ABRAHAM SHIFERAW <span className="kicker-divider">/</span> SOFTWARE ENGINEER <span className="kicker-divider">/</span> ETHIOPIA</div></Reveal><Reveal delay={.08}><h1>Great software<br/>is built with <span className={words[word].length > 14 ? "word-window word-long" : "word-window"}><AnimatePresence mode="wait"><motion.span key={words[word]} initial={{ y: "105%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: "-105%", opacity: 0 }} transition={{ duration: .48, ease }}>{words[word]}</motion.span></AnimatePresence></span></h1></Reveal><Reveal delay={.16}><div className="hero-bottom"><p className="hero-intro">I&apos;m Abraham Shiferaw — a software engineer building scalable backend services, REST APIs, and full-stack applications with Python, JavaScript, TypeScript, and C++.</p><div className="hero-ctas"><a className="button button-primary" href={`mailto:${email}`}>Let&apos;s talk <ArrowUpRight /></a><a className="button button-explore" href={profile.whatsapp} target="_blank" rel="noreferrer" aria-label="Call me on WhatsApp">Call me <Phone /></a></div></div></Reveal><Reveal delay={.2}><div className="hero-code-card" aria-label="Code qualities by Abraham Shiferaw"><div><i/><i/><i/><span className="ts-badge">TS</span></div><code><span className="kw">const</span> <span className="fn">qualities</span> = [<br/>&nbsp;&nbsp;<em>&quot;innovative&quot;</em>,<br/>&nbsp;&nbsp;<em>&quot;problem-solving&quot;</em>,<br/>&nbsp;&nbsp;<em>&quot;detail-oriented&quot;</em>,<br/>&nbsp;&nbsp;<em>&quot;adaptable&quot;</em>,<br/>&nbsp;&nbsp;<em>&quot;solution-driven&quot;</em>,<br/>&nbsp;&nbsp;<em>&quot;dedicated&quot;</em><br/>];<br/><span className="kw">await</span> details.<span className="fn">click</span>()<b className="typing-caret"/></code></div></Reveal><Reveal delay={.22}><div className="hero-meta"><div><span>FOCUS</span><b>Backend · AI engineering</b></div><div><span>LOCAL TIME</span><b><ClockLabel /></b></div><div><span>NOW</span><b>Evaluating &amp; shipping AI systems</b></div><a href="/about" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDown /></a></div></Reveal></div><div className="hero-index">01 <span>/</span> 07</div></section>
}

/** Résumé preview: opens the PDF in an overlay with Download / Close actions. */
function ResumeLink({ variant }: { variant: "chip" | "link" }) {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (!open) return
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false) }
    window.addEventListener("keydown", close)
    return () => window.removeEventListener("keydown", close)
  }, [open])
  if (!profile.resume) return null
  return <>
    {variant === "chip"
      ? <button type="button" className="resume-chip" onClick={() => setOpen(true)} aria-label="Preview résumé (PDF)"><FileText aria-hidden="true"/><span>Résumé</span></button>
      : <button type="button" className="resume-link" onClick={() => setOpen(true)}>Preview résumé <ArrowUpRight/></button>}
    {open && createPortal(<AnimatePresence>{open && <motion.div className="resume-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => event.target === event.currentTarget && setOpen(false)}><motion.div className="resume-modal" role="dialog" aria-modal="true" aria-label="Résumé preview" initial={{ opacity: 0, y: 22, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 14 }} transition={{ duration: .3, ease }}><div className="resume-head"><span className="resume-title">RÉSUMÉ · ABRAHAM SHIFERAW</span><div className="resume-actions"><a className="button button-primary" href={profile.resume} download>Download <ArrowDown aria-hidden="true"/></a><button className="icon-button" type="button" onClick={() => setOpen(false)} aria-label="Close résumé preview"><X aria-hidden="true"/></button></div></div><iframe className="resume-frame" src={profile.resume} title="Abraham Shiferaw résumé preview"/></motion.div></motion.div>}</AnimatePresence>, document.body)}
  </>
}

function ClockLabel() { const [time, setTime] = useState("09:41 AM"); useEffect(() => { const update = () => setTime(new Intl.DateTimeFormat("en-US", { hour: "2-digit", minute: "2-digit", timeZone: profile.timeZone }).format(new Date())); update(); const timer = window.setInterval(update, 30000); return () => window.clearInterval(timer) }, []); return <span className="clock-label">{time} <span className="timezone">{profile.timeZoneLabel}</span></span> }

function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const [node, setNode] = useState<HTMLSpanElement | null>(null)
  useEffect(() => {
    if (!node) return
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let frame = 0
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      if (reduced) { setCount(value); observer.disconnect(); return }
      const started = performance.now()
      const tick = (now: number) => {
        const progress = Math.min((now - started) / 900, 1)
        setCount(Math.round(value * (1 - Math.pow(1 - progress, 3))))
        if (progress < 1) frame = requestAnimationFrame(tick)
        else observer.disconnect()
      }
      frame = requestAnimationFrame(tick)
    }, { threshold: .5 })
    observer.observe(node)
    return () => { observer.disconnect(); if (frame) cancelAnimationFrame(frame) }
  }, [node, value])
  return <span ref={setNode}>{count}{suffix}</span>
}

function About() {
  return <section id="about" className="section-shell about-section"><div className="section-top"><Eyebrow index="01">A LITTLE CONTEXT</Eyebrow><span className="section-caption">A PERSON, NOT A STACK</span></div><div className="about-grid"><Reveal className="about-heading-cell"><h2>I build the systems<br/>products <em>run on.</em></h2></Reveal><Reveal className="about-copy-cell" delay={.1}><div className="about-copy"><p className="about-lead">I&apos;m a software engineer with a <mark>3.84/4.00 GPA</mark> and practical experience building scalable backend services, REST APIs, and full-stack applications.</p><p>I work primarily with <mark>Python, JavaScript, TypeScript, and C++</mark> — Django, Node.js, Express, NestJS, PostgreSQL, React, and Next.js across the stack.</p><p>My AI work covers LLM integration (Groq, LLaMA 3.1), prompt engineering, RAG, model evaluation, and serving ML models via REST APIs — plus hands-on LLM evaluation and data annotation at AfterQuery Experts.</p><p>I led the <mark>award-recognized Road Traffic Control System</mark>, and I bring foundational knowledge of software architecture, AI/ML, cloud computing, testing, and deployment.</p><div className="social-links"><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight /></a><a href={`mailto:${email}`}>Email <ArrowUpRight /></a>{profile.github ? <a href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight /></a> : null}</div><svg className="signature" viewBox="0 0 190 52" role="img" aria-label="Abraham Shiferaw signature"><path d="M7 36c13-13 16-24 18-25 4-2-2 23-1 25 2 5 10-15 16-14 5 1-2 14 2 15 4 1 12-15 18-15 4 0-4 13-1 16 4 4 14-8 22-10 5-1 7 1 6 5-2 7-16 5-17 1-2-6 16-13 19-6 2 5-1 12 2 13 4 2 9-9 15-14 5-5 8-4 5 4-4 10-1 12 4 9l15-10c5-3 7-2 5 3-3 6-1 9 5 7l22-9" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg></div></Reveal><div className="about-facts"><div className="about-proof"><Reveal><div className="stats-row"><div className="stat"><b><CountUp value={3} suffix=".84"/></b><span>GPA / 4.00 — SOFTWARE ENGINEERING</span></div><div className="stat"><b><CountUp value={projects.length}/></b><span>PROJECTS SHIPPED</span></div><div className="stat"><b><CountUp value={2}/></b><span>RECOGNITIONS · RTCS + REVOLVO</span></div><div className="stat-note">Curious by default.<br/>Ships by habit.</div></div></Reveal></div></div></div><Reveal><div className="about-extras"><div className="offscreen-strip"><span className="micro-label">INTERESTS</span>{interests.map((item, i) => { const Icon = interestIcons[i % interestIcons.length]; return <div className="offscreen-chip" key={item}><Icon/>{item}</div> })}</div><div className="offscreen-strip"><span className="micro-label">LANGUAGES</span>{languages.map(([name, level]) => <div className="offscreen-chip" key={name} title={level}><Globe/>{name} · {level}</div>)}</div></div></Reveal></section>
}

function ProjectVisual({ project, index }: { project: Project; index: number }) {
  const v = project.visual
  const Icon = projectIcons[project.icon]
  return <div className={`project-visual pv pv--${v.layout}`}>
    <div className="pv-bg" aria-hidden="true"/>
    <div className="pv-head"><span className="pv-badge"><Icon aria-hidden="true"/></span><span className="pv-label">{v.label}</span><span className="pv-live"><i/>{project.url ? "LIVE" : project.type}</span></div>
    <div className="pv-body" aria-hidden="true">
      {v.layout === "dashboard" && <div className="pv-panel pv-window"><div className="pv-window-bar"><span>{v.title}</span><em>{v.chip}</em></div><div className="pv-stats">{v.cards.map(([label, value]) => <div key={label}><small>{label}</small><b>{value}</b></div>)}</div><div className="pv-chart"><small>{v.chart}</small><svg viewBox="0 0 520 100" preserveAspectRatio="none"><path d="M0 80 C40 74 55 85 95 57 S155 66 195 44 S245 54 282 31 S346 51 374 22 S432 40 465 13 S493 23 520 6 L520 100 L0 100Z" className="pv-area"/><path d="M0 80 C40 74 55 85 95 57 S155 66 195 44 S245 54 282 31 S346 51 374 22 S432 40 465 13 S493 23 520 6" className="pv-line"/></svg></div></div>}
      {v.layout === "flow" && <><div className="pv-flow"><span>{v.flow[0]}</span><i/><span className="pv-hub">{v.flow[1]}</span><i/><span>{v.flow[2]}</span></div><div className="pv-panel pv-log">{v.logs.map(([time, event, note]) => <div key={time}><time>{time}</time><b>{event}</b><em>{note}</em></div>)}</div></>}
      {v.layout === "chat" && <div className="pv-chat"><p className="pv-panel pv-ask">{v.prompt}</p><div className="pv-panel pv-reply"><small>{v.answerLabel}</small><p>{v.answer} <strong>{v.highlight}</strong>.</p><div className="pv-pills">{v.pills.map((pill) => <i key={pill}>{pill}</i>)}</div></div></div>}
      {v.layout === "list" && <div className="pv-panel pv-list"><div className="pv-list-head"><span>{v.title}</span><small>{v.meta}</small></div>{v.rows.map(([name, width, note]) => <div className="pv-row" key={name}><b>{name}</b><span><i style={{ width: `${width}%` }}/></span><em>{note}</em></div>)}<div className="pv-status">{v.status} <span>{v.statusNote}</span></div></div>}
      {v.layout === "map" && <div className="pv-panel pv-place"><small>{v.cardLabel}</small><b>{v.cardTitle}</b><span>{v.cardMeta}</span><em>{v.footer}</em></div>}
    </div>
    <div className="pv-foot">{project.highlights.map((item) => <span key={item}>{item}</span>)}<b>{String(index + 1).padStart(2, "0")}</b></div>
  </div>
}

function Projects() {
  const [filter, setFilter] = useState<string | null>(null)
  const [selected, setSelected] = useState<Project | null>(null)
  const filters = [...new Set(projects.map((project) => project.type))]
  const shown = projects.filter((project) => filter === null || project.type === filter)
  return <section id="projects" className="section-shell projects-section"><div className="section-top"><Eyebrow index="02">SELECTED WORK</Eyebrow><span className="section-caption">BACKEND · WEB · MOBILE</span></div><div className="projects-heading"><Reveal><h2>Useful things,<br/><em>made carefully.</em></h2></Reveal></div><div className="filter-row" role="group" aria-label="Filter projects">{filters.map((item) => <button key={item} onClick={() => setFilter(filter === item ? null : item)} aria-pressed={filter === item} className={filter === item ? "filter-chip selected" : "filter-chip"}>{item}<span>{String(projects.filter((p) => p.type === item).length).padStart(2, "0")}</span></button>)}</div><motion.div layout className="projects-grid"><AnimatePresence mode="popLayout">{shown.map((project, index) => <motion.article layout key={project.name} className={`project-card ${index === 0 && filter === null ? "featured" : ""}`} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: .97 }} transition={{ duration: .4, ease }}><ProjectVisual project={project} index={index}/><div className="project-info"><div><span className="project-type">{project.type} <span>·</span> {project.number}</span><h3><button type="button" className="project-open" onClick={() => setSelected(project)} aria-label={`Open ${project.name} case study`}>{project.name}</button></h3><p>{project.description}</p><div className="tag-row">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><div className="project-links">{project.url && <a href={project.url} target="_blank" rel="noreferrer">Visit live website <ArrowUpRight /></a>}<a href={`mailto:${email}?subject=${encodeURIComponent(`About ${project.name}`)}`}>Discuss this project <ArrowUpRight /></a></div></div><div className="project-result"><span>{project.metric}</span><ArrowUpRight /></div></div></motion.article>)}</AnimatePresence></motion.div><div className="project-foot"><span>MORE WORK, LESS DECKS.</span><a href={`mailto:${email}`}>Ask me what else I&apos;ve built <ArrowUpRight /></a></div><AnimatePresence>{selected && <motion.div className="case-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(e) => e.target === e.currentTarget && setSelected(null)}><motion.article className="case-study" layoutId={`case-${selected.name}`} initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }}><button className="case-close" onClick={() => setSelected(null)} aria-label="Close case study"><X/></button><div className="case-visual"><ProjectVisual project={selected} index={Number(selected.number) - 1}/></div><span className="project-type">{selected.type} · CASE STUDY</span><h2>{selected.name}</h2><p className="case-intro">{selected.detail}</p><div className="case-details"><div><span>MY ROLE</span><p>{selected.role}</p></div><div><span>BUILT WITH</span><div className="tag-row">{selected.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div></div><div className="case-links">{selected.url && <a className="text-link" href={selected.url} target="_blank" rel="noreferrer">Visit live project <ArrowUpRight/></a>}<a className="text-link" href={`mailto:${email}`}>Discuss a similar challenge <ArrowUpRight/></a></div></motion.article></motion.div>}</AnimatePresence></section>
}

function Skills() {
  return <section id="skills" className="section-shell skills-section"><div className="section-top"><Eyebrow index="03">THE TOOLKIT</Eyebrow><span className="section-caption">PRACTICAL, NOT RELIGIOUS</span></div><div className="skills-heading"><Reveal><h2>Fluent across<br/><em>the whole stack.</em></h2></Reveal><Reveal delay={.1}><p>The tools matter. Knowing when <i>not</i> to reach for one matters more.</p></Reveal></div><div className="skill-grid">{skills.map((group, i) => <Reveal key={group.title} delay={i * .07}><div className="skill-card"><div className="skill-card-top"><span>0{i + 1}</span><h3>{group.title}</h3><ArrowUpRight/></div><div className="skill-pills">{group.items.map(([name, years]) => <span className="skill-pill" key={name} tabIndex={0}>{name}<small>{years}</small></span>)}</div></div></Reveal>)}</div><div className="learning-card"><div><span className="learning-label"><i/> IN THE LAB</span><h3>Currently learning</h3></div><div className="learning-list">{learning.map((item, i) => <span key={item}><b>0{i + 1}</b>{item}<ArrowUpRight/></span>)}</div></div><div className="stack-marquee" aria-label="Technologies I work with"><div className="marquee-track">{[...stackMarquee, ...stackMarquee].map((item, i) => <span key={i}>{item}<i>✳</i></span>)}</div></div><div className="stack-marquee reverse" aria-hidden="true"><div className="marquee-track">{[...practiceMarquee, ...practiceMarquee].map((item, i) => <span key={i}>{item}<i>✳</i></span>)}</div></div></section>
}

function Experience() {
  return <section id="experience" className="section-shell experience-section"><div className="section-top"><Eyebrow index="04">THE THROUGH LINE</Eyebrow><span className="section-caption">2+ YEARS HANDS-ON</span></div><div className="experience-heading"><Reveal><h2>Good teams make<br/><em>good work happen.</em></h2></Reveal><div className="xp-heading-side"><Reveal delay={.1}><p className="xp-deck">Four roles across AI evaluation, national-scale systems, and product engineering — remote and on-site.</p></Reveal>{profile.resume ? <ResumeLink variant="link"/> : null}</div></div><div className="timeline">{experience.map((job, i) => <Reveal key={job.company} delay={i * .08}><article className="timeline-entry"><div className="timeline-marker"><i/></div><div className="timeline-date"><span className="xp-badge" aria-hidden="true">{job.company.replace(/[^A-Za-z ]/g, "").split(" ").filter(Boolean).slice(0, 2).map((word) => word[0]).join("")}</span><span className="xp-date">{job.date}</span>{job.location && <span className="xp-loc">{job.location}</span>}</div><div className="timeline-content"><div className="job-title"><div><h3>{job.role}</h3><span>{job.company}{job.location && <> <span>·</span> {job.location}</>}</span></div></div><ul>{job.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul><div className="tag-row">{job.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div></article></Reveal>)}</div></section>
}

function Education() {
  const degree = education.find((entry) => entry.kind === "degree") ?? education[0]
  const programs = education.filter((entry) => entry.kind === "program")
  return <section id="education" className="section-shell education-section"><div className="section-top"><Eyebrow index="05">ACADEMIC RECORD</Eyebrow><span className="section-caption">DEGREE · INTERNATIONAL AI PROGRAMS</span></div><div className="edu-heading"><Reveal><h2>Trained in theory,<br/><em>proven in the field.</em></h2></Reveal><Reveal delay={.1}><p className="edu-deck">A software engineering degree with a distinction-grade GPA, deepened by two international AI programs.</p></Reveal></div>
    <Reveal><article className="edu-card edu-degree">
      <img className="edu-crest" src="/bahir-dar-logo.jpg" alt="" aria-hidden="true"/>
      <div className="edu-rail"><span className="edu-seal seal-degree"><GraduationCap aria-hidden="true"/></span><span className="edu-rail-line"/></div>
      <div className="edu-main"><span className="edu-kicker">B.SC. · FULL-TIME · BAHIR DAR</span><h3>{degree.degree}</h3><p className="edu-school">{degree.school} <span>·</span> {degree.location} <span>·</span> {degree.date}</p><p className="edu-note">{degree.note}</p><div className="edu-gpa"><div className="edu-gpa-top"><span>GRADE POINT AVERAGE</span><b>3.84 <i>/ 4.00</i></b></div><div className="edu-bar" role="img" aria-label="3.84 out of 4.00 grade point average"><i/></div></div><div className="edu-chips">{degree.highlights.map((item) => <span key={item}>{item}</span>)}</div></div>
      <b className="edu-ghost" aria-hidden="true">BAHIR DAR</b>
    </article></Reveal>
    <div className="edu-grid">{programs.map((entry, index) => <Reveal key={entry.degree} delay={index * .08}><article className="edu-card edu-program">
      <div className="edu-rail"><span className={`edu-seal ${index === 0 ? "seal-tokyo" : "seal-yeeap"}`}><Bot aria-hidden="true"/></span><span className="edu-rail-line"/></div>
      <div className="edu-main"><span className="edu-kicker">{entry.date.toUpperCase()} · {entry.location.toUpperCase()}</span><h3>{entry.degree}</h3><p className="edu-school">{entry.school}</p><p className="edu-note">{entry.note}</p><div className="edu-chips">{entry.highlights.map((item) => <span key={item}>{item}</span>)}</div></div>
      <b className="edu-ghost" aria-hidden="true">{index === 0 ? "UTOKYO" : "YEEAP"}</b>
    </article></Reveal>)}</div>
    <Reveal><div className="edu-foot"><span className="edu-foot-label">COURSEWORK &amp; FOUNDATIONS</span><b>Software architecture</b><b>AI / ML</b><b>Cloud computing</b><b>Testing</b><b>Deployment</b><b>Leadership</b><b>Problem solving</b></div></Reveal>
  </section>
}

function Contact() {
  const [copied, setCopied] = useState(false)
  const [sending, setSending] = useState(false)
  const [sentTo, setSentTo] = useState<{ name: string; address: string } | null>(null)
  const [error, setError] = useState("")
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    if (!sentTo) return
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setSentTo(null) }
    window.addEventListener("keydown", close)
    return () => window.removeEventListener("keydown", close)
  }, [sentTo])
  const copyEmail = async () => { try { await navigator.clipboard.writeText(email); setCopied(true); window.setTimeout(() => setCopied(false), 2200) } catch { window.location.href = `mailto:${email}` } }
  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const name = String(data.get("name") || "").trim()
    const address = String(data.get("email") || "").trim()
    const message = String(data.get("message") || "").trim()
    const problem =
      name.length < 4 ? "Please enter your name (at least 4 characters)."
      : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address) ? "Please enter a valid email address."
      : message.length < 10 ? "Please write a message of at least 10 characters."
      : ""
    if (problem) { setFailed(false); setError(problem); return }
    setError(""); setFailed(false)
    if (data.get("_honey")) { form.reset(); setSentTo({ name, address }); return } // bot: pretend success
    setSending(true)
    try {
      const response = await fetch(contactEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: web3formsKey, subject: `Portfolio: new message from ${name}`, from_name: "Abraham Shiferaw — Portfolio", name, email: address, replyto: address, message }),
      })
      const result = await response.json().catch(() => ({})) as { success?: string | boolean; message?: string }
      if (!response.ok || String(result.success) !== "true") throw new Error(result.message || `HTTP ${response.status}`)
      form.reset()
      setSentTo({ name, address })
    } catch (reason) {
      console.warn("Contact form delivery failed:", reason instanceof Error ? reason.message : reason)
      setFailed(true)
      setError("Your message couldn't be sent right now. Please try again, or email me directly at")
    } finally {
      setSending(false)
    }
  }
  return <section id="contact" className="section-shell contact-section"><div className="section-top"><Eyebrow index="06">LET&apos;S TALK</Eyebrow><span className="section-caption">GOOD THINGS START WITH A NOTE</span></div><div className="ct-layout"><div className="ct-intro"><span className="micro-label">OPEN TO ROLES &amp; REMOTE PROJECTS</span><h2 className="ct-title">Have a challenge<em>in mind? Let&apos;s make it happen.</em></h2><p className="ct-deck">Whether you have an idea to explore, a problem to solve, or an opportunity to discuss, I&apos;m always open to meaningful conversations and new possibilities. Feel free to reach out — I&apos;d be happy to connect.</p></div><div className="ct-form-card"><div className="ct-form-head"><span className="micro-label">YOUR NOTE</span><p>What are you working on?</p></div><form className="ct-form" onSubmit={submit} noValidate><div className="ct-fields"><label>Name<input name="name" placeholder="Your name" autoComplete="name" minLength={4} required/></label><label>Email<input name="email" type="email" placeholder="you@example.com" autoComplete="email" required/></label></div><label>Message<textarea name="message" placeholder="A few details about the idea, challenge, or opportunity…" rows={4} required/></label><input className="ct-honey" type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true"/>{error && <p className="form-error" role="alert">{error}{failed && <> <a href={`mailto:${email}`}>{email}</a>.</>}</p>}<div className="ct-submit">{sending && <span role="status">Sending…</span>}<button className="button button-primary" type="submit" disabled={sending} aria-busy={sending}>{sending ? "Sending…" : "Send a note"} <ArrowUpRight/></button></div></form></div><aside className="ct-details" aria-label="Contact details"><button type="button" className="ct-row" onClick={copyEmail} aria-live="polite"><span className="ct-icon"><Mail/></span><span className="ct-text"><small>{copied ? "COPIED" : "EMAIL · CLICK TO COPY"}</small><b>{email}</b></span>{copied ? <Check/> : <ArrowUpRight/>}</button><a className="ct-row" href={profile.phoneHref}><span className="ct-icon"><Phone/></span><span className="ct-text"><small>PHONE</small><b>{phone}</b></span><ArrowUpRight/></a><a className="ct-row" href={profile.whatsapp} target="_blank" rel="noreferrer"><span className="ct-icon"><MessageCircle/></span><span className="ct-text"><small>WHATSAPP</small><b>Chat with me</b></span><ArrowUpRight/></a><a className="ct-row" href={profile.linkedin} target="_blank" rel="noreferrer"><span className="ct-icon"><BriefcaseBusiness/></span><span className="ct-text"><small>LINKEDIN</small><b>in/abrahamshiferaw</b></span><ArrowUpRight/></a>{profile.github ? <a className="ct-row" href={profile.github} target="_blank" rel="noreferrer"><span className="ct-icon"><Code2/></span><span className="ct-text"><small>GITHUB</small><b>abrahamshiferaw</b></span><ArrowUpRight/></a> : null}</aside></div><footer className="site-footer"><a className="footer-mark" href="/" aria-label="Abraham Shiferaw, home"><b>ABRAHAM</b><span>SHIFERAW</span></a><span>DESIGNED &amp; BUILT BY ABRAHAM SHIFERAW <i>·</i> {new Date().getFullYear()}</span><a href="/" className="back-top">BACK TO TOP <ArrowUp/></a></footer><AnimatePresence>{sentTo && <motion.div className="sent-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => event.target === event.currentTarget && setSentTo(null)}><motion.div className="sent-modal" role="dialog" aria-modal="true" aria-labelledby="sent-title" aria-describedby="sent-text" initial={{ opacity: 0, y: 16, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: .98 }} transition={{ duration: .3, ease }}><span className="sent-icon"><Check aria-hidden="true"/></span><h3 id="sent-title">Message sent</h3><p id="sent-text">Thanks, {sentTo.name}. Your note is in my inbox — I&apos;ll reply to <b>{sentTo.address}</b> soon.</p><button type="button" className="button button-primary" onClick={() => setSentTo(null)} autoFocus>Done</button></motion.div></motion.div>}</AnimatePresence><AnimatePresence>{copied && <motion.div className="toast" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}><Check/> Email copied to clipboard</motion.div>}</AnimatePresence></section>
}

/** DevGenie-style square cursor: a gold ring that trails the pointer and a dot that sits on it exactly. */
function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)
  const [enabled, setEnabled] = useState(false)
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return
    setEnabled(true)
  }, [])
  useEffect(() => {
    if (!enabled) return
    const ring = ringRef.current
    const dot = dotRef.current
    if (!ring || !dot) return
    const interactive = "a,button,input,textarea,label,select,[role='button'],.project-card,.project-open,.filter-chip,.skill-pill,.ct-row,.article-row,.offscreen-chip,.resume-chip,.dock-link,.email-copy,.text-link,.palette>button,.mobile-menu>button"
    let targetX = window.innerWidth / 2
    let targetY = window.innerHeight / 2
    let ringX = targetX
    let ringY = targetY
    let frame = 0
    const render = () => {
      ringX += (targetX - ringX) * 0.22
      ringY += (targetY - ringY) * 0.22
      dot.style.left = `${targetX}px`
      dot.style.top = `${targetY}px`
      ring.style.left = `${ringX}px`
      ring.style.top = `${ringY}px`
      frame = window.requestAnimationFrame(render)
    }
    const handleMove = (event: MouseEvent) => {
      targetX = event.clientX
      targetY = event.clientY
      ring.classList.add("is-live")
      dot.classList.add("is-live")
    }
    const handleOver = (event: MouseEvent) => {
      const node = event.target as HTMLElement | null
      const hot = !!(node && node.closest?.(interactive))
      ring.classList.toggle("cursor-hover", hot)
    }
    const setDown = (down: boolean) => ring.classList.toggle("cursor-down", down)
    const hide = () => { ring.classList.remove("is-live"); dot.classList.remove("is-live") }
    window.addEventListener("mousemove", handleMove, { passive: true })
    document.addEventListener("mouseover", handleOver, { passive: true })
    document.addEventListener("mousedown", () => setDown(true), { passive: true })
    document.addEventListener("mouseup", () => setDown(false), { passive: true })
    document.documentElement.addEventListener("mouseleave", hide)
    frame = window.requestAnimationFrame(render)
    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      window.removeEventListener("mousemove", handleMove)
      document.removeEventListener("mouseover", handleOver)
      document.removeEventListener("mousedown", () => setDown(true))
      document.removeEventListener("mouseup", () => setDown(false))
      document.documentElement.removeEventListener("mouseleave", hide)
    }
  }, [enabled])
  if (!enabled) return null
  return <>
    <div ref={ringRef} className="custom-cursor" aria-hidden="true" />
    <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
  </>
}

export function GridBackground({ page }: { page: string }) {
  const backgroundRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const background = backgroundRef.current
    if (!background || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    let frame = 0
    let pointerX = 0
    let pointerY = 0
    const update = () => {
      frame = 0
      background.style.setProperty("--space-back-x", `${pointerX * -5}px`)
      background.style.setProperty("--space-back-y", `${pointerY * -5}px`)
      background.style.setProperty("--space-mid-x", `${pointerX * -9}px`)
      background.style.setProperty("--space-mid-y", `${pointerY * -9}px`)
      background.style.setProperty("--space-front-x", `${pointerX * -12}px`)
      background.style.setProperty("--space-front-y", `${pointerY * -12}px`)
      background.style.setProperty("--space-pointer-x", `${(pointerX + 0.5) * 100}%`)
      background.style.setProperty("--space-pointer-y", `${(pointerY + 0.5) * 100}%`)
      background.style.setProperty("--space-scroll-y", `${Math.min(window.scrollY * 0.018, 44)}px`)
    }
    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }
    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return
      pointerX = event.clientX / window.innerWidth - 0.5
      pointerY = event.clientY / window.innerHeight - 0.5
      scheduleUpdate()
    }
    const handleVisibilityChange = () => background.classList.toggle("is-paused", document.hidden)

    window.addEventListener("pointermove", handlePointerMove, { passive: true })
    window.addEventListener("scroll", scheduleUpdate, { passive: true })
    document.addEventListener("visibilitychange", handleVisibilityChange)
    scheduleUpdate()

    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      window.removeEventListener("pointermove", handlePointerMove)
      window.removeEventListener("scroll", scheduleUpdate)
      document.removeEventListener("visibilitychange", handleVisibilityChange)
    }
  }, [])

  return <div ref={backgroundRef} className="space-background" data-page={page} aria-hidden="true"><div className="space-nebula space-nebula-one"/><div className="space-nebula space-nebula-two"/><div className="space-nebula space-nebula-three"/><div className="space-grid"/><div className="space-stars space-stars-back"/><div className="space-stars space-stars-middle"/><div className="space-stars space-stars-front"/><div className="shooting-star"/></div>
}

export function PortfolioShell({ children }: { children: React.ReactNode }) {
  const [dark, setDark] = useState(true)
  // The inline script in <head> already applied the saved/system theme; sync React with it.
  useEffect(() => {
    setDark(document.documentElement.dataset.theme !== "light")
    const media = window.matchMedia("(prefers-color-scheme: light)")
    const followSystem = (event: MediaQueryListEvent) => {
      let saved: string | null = null
      try { saved = localStorage.getItem("theme") } catch {}
      if (saved) return
      document.documentElement.dataset.theme = event.matches ? "light" : "dark"
      setDark(!event.matches)
    }
    media.addEventListener("change", followSystem)
    return () => media.removeEventListener("change", followSystem)
  }, [])
  // Apply synchronously (works inside view transitions) and remember the choice.
  const applyTheme = (nextDark: boolean) => {
    document.documentElement.dataset.theme = nextDark ? "dark" : "light"
    try { localStorage.setItem("theme", nextDark ? "dark" : "light") } catch {}
    setDark(nextDark)
  }
  const pathname = usePathname()
  const page = pathname.split("/")[1] || "home"
  const activeIndex = Math.max(0, navItems.findIndex((item) => item.href === pathname))
  return <div className="portfolio" data-page={page}><a className="skip-link" href="#main-content">Skip to content</a><div className="progress-bar"/><CustomCursor /><GridBackground page={page}/><div className="grain" aria-hidden="true"/><Navigation pathname={pathname} dark={dark} setDark={applyTheme}/><aside className="blueprint-index" aria-hidden="true"><span className="index-line"/>{navItems.map((item, index) => <b key={item.href} className={index === activeIndex ? "active" : undefined}>{`0${index + 1}`}</b>)}</aside><main id="main-content" className="portfolio-main">{children}</main><div className="page-coordinates" aria-hidden="true">ETHIOPIA · {profile.timeZoneLabel}<br/>UTC+03:00<span>_</span></div></div>
}

export function HomePage() { return <Hero /> }
export function AboutPage() { return <About /> }
export function ProjectsPage() { return <Projects /> }
export function SkillsPage() { return <Skills /> }
export function ExperiencePage() { return <Experience /> }
export function EducationPage() { return <Education /> }
export function ContactPage() { return <Contact /> }
