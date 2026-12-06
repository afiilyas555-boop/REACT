import React, { useEffect, useState } from "react";
import GlobalStyles from "./GlobalStyles";
import { images } from "./assets";
import { projects, skills, services, learning, languages, interests } from "./data";

const navItems = ["Home", "About", "Skills", "Services", "Projects", "Contact"];
const whatsappNumber = "212625001113";
const messages = [
  "Hello! I would like to know more about your projects.",
  "Are you available for freelance work?",
  "I would like to discuss a collaboration.",
];

function SectionTitle({ kicker, title, text }) {
  return <div className="section-head reveal"><div className="section-kicker">{kicker}</div><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}

function App() {
  const [light, setLight] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [message, setMessage] = useState(messages[0]);
  const [loaded, setLoaded] = useState(false);
  const [typed, setTyped] = useState("");
  const fullText = "Software Developer";

  useEffect(() => {
    const loadTimer = setTimeout(() => setLoaded(true), 1450);
    let index = 0;
    const typingTimer = setInterval(() => {
      index += 1;
      setTyped(fullText.slice(0, index));
      if (index >= fullText.length) clearInterval(typingTimer);
    }, 105);
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => {
      clearTimeout(loadTimer);
      clearInterval(typingTimer);
      observer.disconnect();
    };
  }, []);

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  return (
    <div className={`site ${light ? "light" : ""}`}>
      <GlobalStyles />
      <div className={`loader ${loaded ? "done" : ""}`} aria-hidden={loaded}>
        <div><div className="loader-name">ILiAS <span>AFI</span></div><div className="loader-line" /></div>
      </div>

      <header className="nav">
        <div className="container nav-inner">
          <a className="logo" href="#home">ILiAS<span>.</span></a>
          <nav className={`navlinks ${menuOpen ? "open" : ""}`}>
            {navItems.map((item) => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}</a>)}
          </nav>
          <div className="nav-actions">
            <button className="theme-btn" onClick={() => setLight(!light)} aria-label="Toggle light and dark theme">{light ? "☾" : "☼"}</button>
            <a className="btn btn-primary" href="#contact">Let's Talk ↗</a>
            <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">☰</button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="container hero-grid">
            <div>
              <div className="eyebrow"><i /> AVAILABLE TO CONNECT · MEKNES, MOROCCO</div>
              <h1>Turning Ideas<br />Into <span>Digital</span><br />Experiences.</h1>
              <h2>{typed}<span style={{color:"#b47aff"}}>|</span></h2>
              <p>I build modern, scalable, and user-focused web applications by combining creativity, problem-solving, and technology.</p>
              <div className="hero-buttons">
                <a className="btn btn-primary" href="#projects">Explore My Work ↗</a>
                <a className="btn btn-outline" href="#contact">Contact Me</a>
              </div>
              <div className="hero-meta"><span>⌖ Meknes, Morocco</span><span>✦ Digital Development Student</span></div>
            </div>
            <div className="photo-wrap">
              <img src={images.profile} alt="Portrait of Ilias Afi" />
              <div className="photo-tag"><strong>ILiAS AFI</strong>Software Developer</div>
            </div>
          </div>
        </section>

        <section id="about">
          <div className="container">
            <SectionTitle kicker="GET TO KNOW ME" title="About Me" text="A little introduction, my education, and the direction I'm working toward." />
            <div className="about-grid">
              <article className="panel reveal">
                <h3>Who I Am</h3>
                <p>I am a passionate Software Developer focused on building modern, responsive, and user-friendly web applications. I enjoy solving problems, exploring new technologies, and transforming ideas into practical digital solutions. My goal is to grow as a Software Developer and contribute to impactful projects.</p>
                <div className="info-grid">
                  <div className="info"><small>LOCATION</small><strong>Meknes, Morocco</strong></div>
                  <div className="info"><small>FOCUS</small><strong>Web Development</strong></div>
                  <div className="info"><small>EDUCATION</small><strong>Digital Development</strong></div>
                  <div className="info"><small>CAREER GOAL</small><strong>Software Developer</strong></div>
                </div>
              </article>
              <article className="panel reveal">
                <h3>Education</h3>
                <div className="timeline">
                  <div className="timeline-item"><small>2025 — PRESENT</small><h4>2nd Year · Digital Development</h4><p>ISTA BAB TIZIMI — Morocco</p></div>
                  <div className="timeline-item"><small>2023</small><h4>Baccalaureate</h4><p>Sciences Physiques</p></div>
                </div>
                <h3 style={{marginTop:28}}>My Goals</h3>
                <p>Grow as a Software Developer, strengthen my technical skills, build useful digital products, and gain experience through real-world projects.</p>
              </article>
            </div>
          </div>
        </section>

        <section id="skills">
          <div className="container">
            <SectionTitle kicker="MY TOOLKIT" title="Skills & Technologies" text="Technologies and tools I use while learning and building digital projects." />
            <div className="panel reveal">
              <div className="skills-grid">
                {skills.map(([name, level, value]) => <div key={name}>
                  <div className="skill-top"><strong>{name}</strong><span>{level}</span></div>
                  <div className="skill-track"><div className="skill-fill" style={{width:`${value}%`}} /></div>
                </div>)}
              </div>
            </div>
          </div>
        </section>

        <section id="services">
          <div className="container">
            <SectionTitle kicker="WHAT I CAN DO" title="Services" text="Areas of development and design that I am focused on." />
            <div className="cards">
              {services.map(([icon, title, description]) => <article className="service-card reveal" key={title}>
                <div className="service-icon">{icon}</div><h3>{title}</h3><p>{description}</p>
              </article>)}
            </div>
          </div>
        </section>

        <section id="projects">
          <div className="container">
            <SectionTitle kicker="SELECTED WORK" title="My Projects" text="A selection of projects I'm building and improving as I grow as a developer." />
            <div className="projects-grid">
              {projects.map((project) => <article className="project-card reveal" key={project.title}>
                <div className="project-image"><img src={project.image} alt={`${project.title} project screenshot`} loading="lazy" /></div>
                <div className="project-content">
                  <div className="project-title-row"><div><div className="section-kicker" style={{fontSize:10,letterSpacing:1}}>{project.category}</div><h3>{project.title}</h3></div><span className="status">{project.status}</span></div>
                  <p>{project.description}</p>
                  <div className="tags">{project.stack.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
                  <div className="project-links"><a href={project.github} target="_blank" rel="noreferrer">GitHub ↗</a>{project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live Demo ↗</a>}</div>
                </div>
              </article>)}
            </div>
          </div>
        </section>

        <section id="learning">
          <div className="container">
            <SectionTitle kicker="GROWING EVERY DAY" title="Currently Learning" text="Topics I'm actively exploring to expand my knowledge." />
            <div className="learning-grid">{learning.map((item) => <span className="learning-pill reveal" key={item}>✦ {item}</span>)}</div>
          </div>
        </section>

        <section id="journey">
          <div className="container">
            <SectionTitle kicker="MY JOURNEY" title="Experience & Achievements" text="Learning through collaboration, challenges, and practical programming." />
            <div className="panel achievement reveal">
              <div className="achievement-icon">🏆</div>
              <div><div className="sub">2026 · PROGRAMMING COMPETITION</div><h3>Orange Digital Center Champions 2026</h3><p>Participated in a programming competition as a member of <strong>Team Phoenix-4</strong>, gaining experience in problem-solving, programming, and teamwork.</p></div>
            </div>
          </div>
        </section>

        <section id="github">
          <div className="container">
            <SectionTitle kicker="OPEN SOURCE & ACTIVITY" title="GitHub Statistics" text="Explore my public coding profile and repositories." />
            <div className="panel github-panel reveal">
              <a className="btn btn-outline" href="https://github.com/afiilyas555-boop" target="_blank" rel="noreferrer">Visit My GitHub ↗</a>
              <div className="github-stats">
                <img src="https://github-readme-stats.vercel.app/api?username=afiilyas555-boop&show_icons=true&theme=transparent&hide_border=true&title_color=bd8cff&icon_color=bd8cff&text_color=aaa2b9" alt="GitHub profile statistics" loading="lazy" />
                <img src="https://github-readme-stats.vercel.app/api/top-langs/?username=afiilyas555-boop&layout=compact&theme=transparent&hide_border=true&title_color=bd8cff&text_color=aaa2b9" alt="Most used GitHub languages" loading="lazy" />
              </div>
              <img src="https://ghchart.rshah.org/9b5cff/afiilyas555-boop" alt="GitHub contribution graph" loading="lazy" />
              <p style={{fontSize:11}}>Statistics are provided by public GitHub profile services and may occasionally be unavailable.</p>
            </div>
          </div>
        </section>

        <section id="more">
          <div className="container">
            <SectionTitle kicker="A BIT MORE" title="Languages & Interests" />
            <div className="two-col">
              <article className="panel reveal"><h3>Languages</h3><div className="simple-list">{languages.map(([name, level]) => <div className="simple-row" key={name}><strong>{name}</strong><span>{level}</span></div>)}</div></article>
              <article className="panel reveal"><h3>Interests</h3><div className="learning-grid" style={{justifyContent:"flex-start",marginTop:18}}>{interests.map((item) => <span className="learning-pill" key={item}>{item}</span>)}</div></article>
            </div>
          </div>
        </section>

        <section id="contact">
          <div className="container">
            <SectionTitle kicker="LET'S CONNECT" title="Contact Me" text="Have a question, an idea, or a possible collaboration? Feel free to reach out." />
            <div className="contact-grid">
              <article className="panel reveal">
                <h3>Get in Touch</h3>
                <a className="contact-method" href="mailto:afiilyas555@gmail.com"><div className="service-icon">✉</div><div><b>Email</b><small>afiilyas555@gmail.com</small></div></a>
                <a className="contact-method" href="https://wa.me/212625001113" target="_blank" rel="noreferrer"><div className="service-icon">☏</div><div><b>WhatsApp</b><small>+212 625 001 113</small></div></a>
                <a className="contact-method" href="https://www.linkedin.com/in/ilias-afi-4818653b3" target="_blank" rel="noreferrer"><div className="service-icon">in</div><div><b>LinkedIn</b><small>Connect with me</small></div></a>
                <a className="contact-method" href="https://github.com/afiilyas555-boop" target="_blank" rel="noreferrer"><div className="service-icon">⌘</div><div><b>GitHub</b><small>Explore my repositories</small></div></a>
              </article>
              <article className="panel reveal">
                <h3>Send a WhatsApp Message</h3>
                <p style={{color:"var(--muted,#aaa2b9)",fontSize:13,lineHeight:1.7}}>Choose a message below and open a WhatsApp conversation with me.</p>
                <div className="message-list">{messages.map((item) => <button className="message-choice" key={item} onClick={() => setMessage(item)} aria-pressed={message === item}>{message === item ? "✓ " : ""}{item}</button>)}</div>
                <div style={{padding:16,borderRadius:13,background:"#ffffff0b",color:"inherit",fontSize:13,lineHeight:1.7,marginBottom:20}}>{message}</div>
                <a className="btn btn-primary" href={whatsappLink} target="_blank" rel="noreferrer">Open WhatsApp ↗</a>
              </article>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer"><div className="container">Designed & built by <strong>ILiAS AFI</strong> · {new Date().getFullYear()} · Keep learning, keep building.</div></footer>
    </div>
  );
}

export default App;
