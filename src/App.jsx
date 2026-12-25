import React, { useEffect } from 'react';
import profilePhoto from './assets/profile-photo.jpeg';
import heroDesk from './assets/hero-desk.png';
import { ArrowUpRight, Github, Linkedin, Mail, MoveUpRight, ShieldCheck, Layers3, Menu, GraduationCap, Trophy, Award, Download, Workflow, Database, Laptop, FileCode2 } from 'lucide-react';

const profile = {
  name: 'Nithin Varma',
  email: 'nithinvarma411@gmail.com',
  github: 'https://github.com/nithinvarma411',
  linkedin: 'https://www.linkedin.com/in/nithinvarma411',
};

const skills = [
  { group: 'Languages', items: ['JavaScript', 'TypeScript', 'Python', 'Go', 'Java', 'Rust'] },
  { group: 'Frameworks & technologies', items: ['React', 'Node.js', 'Express.js', 'FastAPI', 'Go', 'Tauri', 'Tokio', 'HTML', 'CSS', 'Tailwind'] },
  { group: 'Databases & tools', items: ['PostgreSQL', 'MongoDB', 'Git', 'GitHub', 'Codex', 'Claude', 'Cursor', 'n8n'] },
  { group: 'Cloud & DevOps', items: ['AWS', 'Docker', 'GitHub Actions', 'Jenkins', 'Cloudflare', 'CI/CD'] },
];

const projects = [
  {
    n: '01', title: 'Waft', subtitle: 'Cross-platform peer-to-peer file transfer', period: 'JUN 2026 — PRESENT',
    desc: 'An AirDrop-style file transfer system designed for Linux, macOS and Windows. Built for fast local discovery, secure peer communication and resilient transfers across networks.',
    highlights: [
      'Zero-configuration LAN peer discovery using UDP multicast and broadcast.',
      'Secured peer communication with Ed25519 identities, signed metadata, access control, filename sanitization and BLAKE3 integrity verification.',
      'Added cross-network transfer paths using iroh QUIC, Cloudflare Durable Objects and WebRTC fallback.',
      'Optimized large-file transfers with zero-copy I/O, memory mapping and concurrent hashing — achieving 446.67 MB/s throughput.',
    ],
    tags: ['Rust', 'Tokio', 'Tauri', 'TCP / UDP', 'Ed25519', 'BLAKE3', 'WebRTC', 'Cloudflare'], icon: Workflow, link: 'https://github.com/itisrohit/waft',
  },
  {
    n: '02', title: 'DhanaPathrika', subtitle: 'Business management & invoicing platform', period: 'MAR 2025 — JUN 2025',
    desc: 'A centralized platform for invoicing, inventory, billing and financial management, built to simplify everyday business operations.',
    highlights: [
      'Brought invoicing, inventory, billing and financial workflows into one platform.',
      'Visualized real-time income and expense insights, reducing analysis time by 60%.',
      'Automated invoice generation and delivery through email and WhatsApp.',
      'Streamlined inventory and expense workflows to reduce repetitive tasks and improve accuracy.',
    ],
    tags: ['Node.js', 'Express.js', 'React', 'MongoDB', 'Electron.js', 'Go'], icon: Database, link: 'https://github.com/nithinvarma411/DhanaPathrika',
  },
];

function SectionLabel({ children }) { return <div className="section-label"><span />{children}</div>; }
function App() {
  useEffect(() => {
    const targets = document.querySelectorAll('.section:not(.hero), .contact, .project-card');
    const showAll = () => targets.forEach(target => target.classList.add('is-visible'));

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      showAll();
      return;
    }

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });

    targets.forEach(target => {
      target.classList.add('scroll-reveal');
      observer.observe(target);
    });

    return () => observer.disconnect();
  }, []);

  return <div className="site-shell">
    <header className="topbar"><a className="brand brand-avatar" href="#home" aria-label="Nithin Varma, home"><img src={profilePhoto} alt="Nithin Varma" /></a><nav><a href="#about">About</a><a href="#experience">Experience</a><a href="#projects">Projects</a><a href="#skills">Skills</a><a href="#education">Education</a><a href="https://drive.google.com/file/d/1kmkQswbiVsYVMzwSEcvXblG8-qHS-sMT/view?usp=sharing" target="_blank" rel="noreferrer">Resume</a></nav><a className="nav-cta" href={`mailto:${profile.email}`}>Let's talk <ArrowUpRight size={15}/></a><button className="mobile-menu" aria-label="Menu" onClick={() => document.querySelector('.mobile-nav')?.classList.toggle('open')}><Menu/></button></header>
    <nav className="mobile-nav"><a href="#about">About</a><a href="#experience">Experience</a><a href="#projects">Projects</a><a href="#skills">Skills</a><a href="#education">Education</a><a href="https://drive.google.com/file/d/1kmkQswbiVsYVMzwSEcvXblG8-qHS-sMT/view?usp=sharing" target="_blank" rel="noreferrer">Resume</a></nav>
    <main>
      <section className="hero" id="home"><div className="hero-glow"/><div className="hero-copy"><div className="eyebrow"><span className="status-dot"/> SOFTWARE ENGINEER · BUILDER · PROBLEM SOLVER</div><h1>Building useful<br/>things for the <em>real world.</em></h1><p className="hero-sub">I'm Nithin — a Computer Science student and software engineer who enjoys building practical products, exploring systems and solving challenging problems.</p><div className="hero-actions"><a className="primary-btn" href="#projects">Explore my projects <ArrowUpRight size={17}/></a><a className="text-btn" href={`mailto:${profile.email}`}>Get in touch <MoveUpRight size={15}/></a></div><div className="hero-meta"><span><i/> Andhra Pradesh, India</span><span>B.Tech CSE · 2024—2028</span><span>CGPA 9.74 / 10</span></div></div><div className="hero-art"><img className="hero-image" src={heroDesk} alt="Nithin working at a desk with a laptop and coffee" /></div></section>
      <div className="ticker" aria-label="Software engineering, product development, systems thinking, and problem solving"><div className="ticker-track"><span>SOFTWARE ENGINEERING</span><b aria-hidden="true">✳</b><span>PRODUCT DEVELOPMENT</span><b aria-hidden="true">✳</b><span>SYSTEMS THINKING</span><b aria-hidden="true">✳</b><span>PROBLEM SOLVING</span></div></div>
      <section className="section about" id="about"><div><SectionLabel>01 / ABOUT ME</SectionLabel><h2>Curious by nature.<br/><span>Engineer by practice.</span></h2></div><div className="about-copy"><p>I'm a Computer Science and Engineering student at Lovely Professional University who enjoys building reliable software and understanding how technology works under the hood.</p><p>At StackGuard, I work on cloud and identity security and NHI detection. I've also contributed across the development lifecycle, from backend services and user-facing features to testing and deployment.</p><p>I'm curious by nature, take ownership of challenging problems and enjoy building useful solutions while learning along the way.</p><div className="about-facts"><div><strong>9.74 / 10</strong><small>Current CGPA</small></div><div><strong>Full-stack</strong><small>Engineering interests</small></div><div><strong>2024—28</strong><small>B.Tech CSE</small></div></div></div></section>
      <section className="section experience" id="experience"><SectionLabel>02 / EXPERIENCE</SectionLabel><div className="experience-card"><div className="exp-date">NOV 2025 — PRESENT</div><div className="exp-main"><div className="exp-heading"><div><h3>Software Engineer Intern</h3><p>StackGuard <span>·</span> AI-powered Non-Human Identity Security Platform</p></div></div><p className="exp-desc">Contributing to a cloud security platform, building security capabilities and product workflows across backend, AI, frontend and DevOps.</p><ul className="exp-bullets"><li>Built cloud security and NHI detection across 15+ cloud and SaaS platforms.</li><li>Developed identity security detections for Active Directory to identify privilege risks and misconfigurations.</li><li>Engineered RESTful APIs across backend, AI, frontend and DevOps to improve performance and reliability.</li><li>Implemented AI-powered NHI workflows to detect exposed credentials and automate risk mitigation.</li></ul><div className="tag-row"><span>Go</span><span>Python</span><span>React</span><span>Docker</span><span>AWS</span><span>Jenkins</span><span>Identity Security</span><span>NHI Detection</span></div></div></div></section>
      <section className="section work" id="projects"><div className="section-head"><div><SectionLabel>03 / PROJECTS</SectionLabel><h2>Personal projects.<br/><span>Real engineering.</span></h2></div><p>Things I've designed and built — from secure peer-to-peer systems to business productivity software.</p></div><div className="project-list">{projects.map(project => {const Icon=project.icon; return <article className="project-card" key={project.n}><div className="project-aside"><span className="project-number">{project.n} / 02</span><div className="project-icon"><Icon size={25}/></div><span className="project-period">{project.period}</span></div><div className="project-content"><div className="work-type">{project.subtitle}</div><div className="project-title-row"><h3>{project.title}</h3><a href={project.link} target="_blank" rel="noreferrer" aria-label={`${project.title} GitHub profile`}><Github size={18}/><ArrowUpRight size={14}/></a></div><p className="project-desc">{project.desc}</p><ul className="project-highlights">{project.highlights.map(line=><li key={line}>{line}</li>)}</ul><div className="tag-row">{project.tags.map(tag=><span key={tag}>{tag}</span>)}</div></div></article>})}</div></section>
      <section className="section skills" id="skills"><div><SectionLabel>04 / CORE SKILLS</SectionLabel><h2>Tools I use to<br/><span>make things work.</span></h2><p className="skills-intro">A broad and growing toolkit shaped by building, debugging and shipping software.</p></div><div className="skills-panel">{skills.map((group,i)=><div className="skill-group" key={group.group}><div className="skills-caption"><span>0{i+1}</span> {group.group.toUpperCase()}</div><div className="skill-tags">{group.items.map(item=><span key={item}>{item}</span>)}</div></div>)}</div></section>
      <section className="section extras" id="education"><div className="extra-column"><SectionLabel>05 / EDUCATION</SectionLabel><div className="timeline-item"><div className="timeline-icon"><GraduationCap/></div><div><h3>Bachelor of Technology</h3><p>Computer Science and Engineering</p><strong>Lovely Professional University</strong><small>Aug 2024 — Present · Phagwara, Punjab</small><small>CGPA: 9.74 / 10</small></div></div><div className="timeline-item"><div className="timeline-icon"><GraduationCap/></div><div><h3>Intermediate</h3><p>Resonance · Secunderabad, Telangana</p><small>Jun 2022 — Apr 2024 · 92.4%</small></div></div><div className="timeline-item"><div className="timeline-icon"><GraduationCap/></div><div><h3>Matriculation</h3><p>Sri Chaitanya School · Secunderabad, Telangana</p><small>Jun 2021 — May 2022 · 93%</small></div></div></div><div className="extra-column"><SectionLabel>06 / ACHIEVEMENTS & CERTIFICATES</SectionLabel><div className="recognition-item"><Award/><div><h3>Oracle Agentic AI Foundations Associate</h3><p>Oracle</p><small>DEC 2026</small></div></div><div className="recognition-item"><Award/><div><h3>AWS Services Fundamentals</h3><p>Simplilearn</p><small>AUG 2026</small></div></div><div className="recognition-item"><Award/><div><h3>University Honor Roll</h3><p>Vice-Chancellor's Roll of Honour for outstanding academic performance at LPU.</p><small>MAY 2025</small></div></div></div></section>
      <section className="contact" id="contact"><SectionLabel>07 / GET IN TOUCH</SectionLabel><h2>Have something<br/>good in <em>mind?</em></h2><p>I'm always up for thoughtful conversations, interesting problems and opportunities to build.</p><a className="contact-link" href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight/></a><div className="contact-bottom"><span>LET'S MAKE IT REAL.</span><span>ANDHRA PRADESH · INDIA</span></div></section>
    </main>
    <footer><a className="brand" href="#home">NV<span>.</span></a><div className="socials"><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a><a href={`mailto:${profile.email}`} aria-label="Email"><Mail/></a></div><span>© 2026 Nithin Varma</span></footer>
  </div>;
}
export default App;
