import React from "react";
import { createRoot } from "react-dom/client";
import { ArrowDownRight, ArrowUpRight, Code2, Github, Linkedin, Mail, Menu, X, Terminal, Layers3, Database, Globe2, ExternalLink, Download } from "lucide-react";
import "./style.css";
import profilePhoto from "./assets/mahmudullah-profile.webp";

const skills = [
  { name: "HTML5", type: "Frontend" }, { name: "CSS3", type: "Frontend" },
  { name: "JavaScript", type: "Frontend" }, { name: "React", type: "Frontend" },
  { name: "Node.js", type: "Backend" }, { name: "Express.js", type: "Backend" },
  { name: "TypeScript", type: "Language" }, { name: "MongoDB", type: "Database" }
];

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const closeMenu = () => setMenuOpen(false);

  React.useEffect(() => {
    const revealItems = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="site-shell">
      <div className="scroll-progress" aria-hidden="true" />
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">M70</span><span>MAHMUDULLAH</span></a>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#about" onClick={closeMenu}>About</a><a href="#skills" onClick={closeMenu}>Skills</a><a href="#projects" onClick={closeMenu}>Projects</a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15}/></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability"><span className="pulse" /> AVAILABLE FOR OPPORTUNITIES</div>
            <p className="eyebrow">HELLO, WORLD. I'M</p>
            <h1>Mahmudullah<span className="accent">.</span></h1>
            <h2>Full-stack web developer<span className="accent">_</span></h2>
            <p className="hero-description">I build modern, responsive web experiences — from thoughtful interfaces to reliable backend systems.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
              <a className="button button-quiet" href="/Mahmudullah_Resume.pdf" target="_blank" rel="noreferrer">View resume <ExternalLink size={16}/></a>
              <a className="button button-quiet" href="/Mahmudullah_Resume.pdf" download>Download resume <Download size={16}/></a>
            </div>
            <div className="hero-meta"><span><Code2 size={15}/> FRONTEND + BACKEND</span><span><Globe2 size={15}/> BANGLADESH</span></div>
          </div>
          <div className="hero-visual">
            <div className="profile-photo-wrap"><img className="profile-photo" src={profilePhoto} alt="Mahmudullah — Full-stack web developer" /><span className="photo-caption"><i /> MAHMUDULLAH / DEVELOPER</span></div>
            <div className="orbit orbit-a" /><div className="orbit orbit-b" />
            <div className="code-card">
              <div className="code-top"><div className="window-dots"><i/><i/><i/></div><span>developer.js</span><span className="code-lang">JS</span></div>
              <div className="code-body">
                <div><span className="line-no">01</span><span className="syntax-purple">const</span> <span className="syntax-blue">developer</span> = {"{"}</div>
                <div><span className="line-no">02</span>&nbsp;&nbsp;name: <span className="syntax-green">'Mahmudullah'</span>,</div>
                <div><span className="line-no">03</span>&nbsp;&nbsp;role: <span className="syntax-green">'Web Developer'</span>,</div>
                <div><span className="line-no">04</span>&nbsp;&nbsp;stack: [</div>
                <div><span className="line-no">05</span>&nbsp;&nbsp;&nbsp;&nbsp;<span className="syntax-green">'React'</span>, <span className="syntax-green">'Node.js'</span>,</div>
                <div><span className="line-no">06</span>&nbsp;&nbsp;&nbsp;&nbsp;<span className="syntax-green">'TypeScript'</span>, <span className="syntax-green">'MongoDB'</span></div>
                <div><span className="line-no">07</span>&nbsp;&nbsp;],</div>
                <div><span className="line-no">08</span>&nbsp;&nbsp;building: <span className="syntax-orange">true</span></div>
                <div><span className="line-no">09</span>{"}"};</div>
                <div className="code-cursor"><span className="line-no">10</span><span className="syntax-comment">// always learning, always building.</span></div>
              </div>
              <div className="code-footer"><span><span className="status-dot"/> SYSTEM READY</span><span>UTF-8&nbsp;&nbsp; JavaScript</span></div>
            </div>
            <div className="float-tag tag-top"><Terminal size={14}/> clean code</div>
            <div className="float-tag tag-bottom"><Layers3 size={14}/> full-stack mindset</div>
          </div>
          <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><div><ArrowDownRight size={16}/></div></a>
        </section>

        <section className="about section-wrap reveal" id="about">
          <div className="section-kicker"><span>01 / ABOUT</span><span className="kicker-line"/></div>
          <div className="about-grid">
            <h2>Curious by nature.<br/><span className="muted">Developer by craft.</span></h2>
            <div className="about-text">
              <p className="large-copy">I’m a web developer who enjoys turning ideas into useful digital products.</p>
              <p>I work across the stack, creating responsive user interfaces and building server-side functionality. I care about clean code, practical problem-solving, and making the experience feel right on every screen.</p>
              <p>My current toolkit includes React, Node.js, Express, TypeScript, and MongoDB — and I’m always exploring ways to get better.</p>
            </div>
          </div>
          <div className="stats-row"><div><strong>08</strong><span>CORE TECHNOLOGIES</span></div><div><strong>01</strong><span>FEATURED LIVE PROJECT</span></div><div><strong>∞</strong><span>THINGS TO LEARN</span></div></div>
        </section>

        <section className="skills section-wrap reveal" id="skills">
          <div className="section-kicker"><span>02 / TOOLKIT</span><span className="kicker-line"/></div>
          <div className="section-heading"><h2>Tools I work with<span className="accent">.</span></h2><p>A growing toolkit for building across the modern web.</p></div>
          <div className="skill-grid">{skills.map((skill, i) => <div className="skill-card" key={skill.name}><span className="skill-index">0{i+1}</span><strong>{skill.name}</strong><span className="skill-type">{skill.type}</span><ArrowUpRight className="skill-arrow" size={16}/></div>)}</div>
        </section>

        <section className="projects section-wrap reveal" id="projects">
          <div className="section-kicker"><span>03 / SELECTED WORK</span><span className="kicker-line"/></div>
          <div className="section-heading project-heading"><h2>Featured project<span className="accent">.</span></h2><p>A real project currently available on the web.</p></div>
          <article className="project-card">
            <div className="project-preview">
              <div className="preview-bar"><span className="preview-logo"><span className="preview-logo-icon">N</span> NigerToday</span><span className="preview-lock">PRIVATE DASHBOARD</span></div>
              <div className="preview-content">
                <span className="preview-label">CUSTOMER MANAGEMENT</span>
                <h3>Know who to<br/><em>call today.</em></h3>
                <p>Subscription tracking made simpler.</p>
                <div className="preview-metrics"><div><b>24</b><small>Active customers*</small></div><div><b>04</b><small>Expiring soon*</small></div><div><b>02</b><small>Need follow-up*</small></div></div>
                <div className="preview-note">*Example figures shown on the live login page.</div>
              </div>
              <div className="preview-orb"/>
            </div>
            <div className="project-info">
              <div className="project-topline"><span className="project-number">PROJECT / 001</span><span className="live-label"><i/> LIVE WEBSITE</span></div>
              <h3>NigerToday</h3>
              <p className="project-summary">A customer subscription management dashboard designed to help track active customers, monitor upcoming expirations, and follow up on renewals from one place.</p>
              <div className="project-tags"><span>Customer Dashboard</span><span>Subscription Tracking</span><span>Renewal Reminders</span></div>
              <div className="project-links"><a className="button button-primary" href="https://nigertoday-frontend.vercel.app/" target="_blank" rel="noreferrer">Visit live project <ExternalLink size={16}/></a><span className="login-note">Login required for dashboard access</span></div>
            </div>
          </article>
          <div className="project-grid">
            <article className="project-card project-card-small">
              <div className="small-project-top"><span>PROJECT / 002</span><span className="live-label"><i/> GITHUB</span></div>
              <h3>Donation Website</h3>
              <p>A responsive donation-focused web project built to present causes and provide an organized donor experience.</p>
              <div className="project-tags"><span>Web UI</span><span>Responsive</span><span>Donation</span></div>
              <a className="button button-primary" href="https://github.com/mahmudullahm70/donation-website" target="_blank" rel="noreferrer">View repository <ExternalLink size={16}/></a>
            </article>
            <article className="project-card project-card-small">
              <div className="small-project-top"><span>PROJECT / 003</span><span className="live-label"><i/> GITHUB</span></div>
              <h3>Login &amp; Register UI</h3>
              <p>A clean authentication interface with login and registration layouts, designed for modern web applications.</p>
              <div className="project-tags"><span>Authentication</span><span>Forms</span><span>UI Design</span></div>
              <a className="button button-primary" href="https://github.com/mahmudullahm70/Login-Register-UI" target="_blank" rel="noreferrer">View repository <ExternalLink size={16}/></a>
            </article>
            <article className="project-card project-card-small">
              <div className="small-project-top"><span>PROJECT / 004</span><span className="live-label"><i/> GITHUB</span></div>
              <h3>Construction Website</h3>
              <p>A professional construction company website concept for showcasing services, projects, and business details.</p>
              <div className="project-tags"><span>Business Website</span><span>Responsive</span><span>Landing Page</span></div>
              <a className="button button-primary" href="https://github.com/mahmudullahm70/Construction-Website-" target="_blank" rel="noreferrer">View repository <ExternalLink size={16}/></a>
            </article>
          </div>
        </section>

        <section className="contact section-wrap reveal" id="contact">
          <div className="section-kicker"><span>04 / CONTACT</span><span className="kicker-line"/></div>
          <div className="contact-panel">
            <div className="contact-copy"><span className="eyebrow">HAVE A PROJECT IN MIND?</span><h2>Let’s build<br/>something <span className="accent">useful.</span></h2><p>Have an idea, a project, or an opportunity? I’d be glad to hear about it.</p></div>
            <div className="contact-side"><a className="contact-link" href="mailto:memahmudullaha@gmail.com">memahmudullaha@gmail.com <ArrowUpRight size={18}/></a><span className="replace-hint">Available for freelance work and opportunities.</span><div className="social-row"><a href="https://github.com/memahmudullaha" target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a><a href="https://www.linkedin.com/in/mahmudullahm70/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a><a href="mailto:memahmudullaha@gmail.com" aria-label="Email"><Mail/></a></div></div>
          </div>
        </section>
      </main>
      <footer className="footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">M70</span><span>MAHMUDULLAH</span></a><span>DESIGNED & BUILT WITH CARE · © {new Date().getFullYear()}</span><a href="#home" className="back-top">BACK TO TOP ↑</a></footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<React.StrictMode><App /></React.StrictMode>);
