import { useState, useEffect, useRef } from "react";

// ── DATA ─────────────────────────────────────────────────────────────────────

const NAV_LINKS = ["about", "skills", "projects", "certifications", "contact"];

const STATS = [
  { num: "3+", label: "Projects Completed" },
  { num: "7.7", label: "CGPA (5th Semester)" },
  { num: "5+", label: "Certifications" },
  { num: "10+", label: "Technologies Used" },
];

const SKILL_GROUPS = [
  {
    title: "// Core Languages",
    skills: [
      { name: "Python", highlight: true },
      { name: "JavaScript", highlight: true },
      { name: "HTML / CSS", highlight: true },
      { name: "SQL", highlight: true },
      { name: "C", highlight: false },
      { name: "Arduino", highlight: false },
    ],
  },
  {
    title: "// Frameworks & Libraries",
    skills: [
      { name: "React.js", highlight: true },
      { name: "Python Flask", highlight: true },
      { name: "PyTorch", highlight: false },
      { name: "TensorFlow", highlight: false },
      { name: "NumPy", highlight: false },
      { name: "Pandas", highlight: false },
      { name: "OpenCV", highlight: false },
      { name: "SciPy", highlight: false },
    ],
  },
  {
    title: "// Tools & Platforms",
    skills: [
      { name: "Git / GitHub", highlight: true },
      { name: "MySQL", highlight: true },
      { name: "Firebase", highlight: true },
      { name: "PostgreSQL", highlight: false },
      { name: "Linux", highlight: false },
      { name: "Raspberry Pi", highlight: false },
      { name: "XAMPP", highlight: false },
      { name: "CVAT", highlight: false },
      { name: "Fusion 360", highlight: false },
      { name: "NASA CEA", highlight: false },
    ],
  },
  {
    title: "// Core Subjects",
    skills: [
      { name: "Full Stack Dev", highlight: true },
      { name: "Artificial Intelligence", highlight: true },
      { name: "OOP", highlight: false },
      { name: "Cloud Computing", highlight: false },
      { name: "IoT", highlight: false },
      { name: "Cybersecurity", highlight: false },
    ],
  },
  {
    title: "// Currently Exploring",
    wide: true,
    skills: [
      { name: "Self-Supervised Learning", highlight: true },
      { name: "Computer Vision", highlight: true },
      { name: "Deep Learning", highlight: false },
      { name: "Space AI", highlight: false },
      { name: "ISRO Pradan", highlight: false },
      { name: "Ansys Fluent", highlight: false },
    ],
  },
];

const PROJECTS = [
  {
    year: "2026 — Ongoing",
    name: "Luna Surface AI",
    desc: "An AI-based planetary terrain analysis system designed for space exploration. Uses a novel self-supervised learning approach to classify surface features from unlabeled image datasets — combining deep learning with real-world environmental intelligence. Built with NASA and ISRO integration tools in mind.",
    tech: ["Python", "OpenCV", "PyTorch", "Self-Supervised Learning", "Computer Vision"],
  },
  {
    year: "2024 — 2025",
    name: "Smart Printer Project",
    desc: "An IoT-powered remote printing system where users upload documents via a web interface, select print preferences, and complete payment — all triggering a Raspberry Pi to automate the physical printer. Includes a full admin dashboard for managing print requests and transactions in real time.",
    tech: ["Python Flask", "Raspberry Pi", "IoT", "Payment Integration", "Admin Dashboard"],
  },
  {
    year: "2024 — 2025",
    name: "Student Management System",
    desc: "A full-featured DBMS-driven platform to manage student records — covering registration, academic performance, attendance tracking, and analysis. Built with session handling for secure multi-user access, a clean frontend, and a robust MySQL backend managed through XAMPP.",
    tech: ["HTML/CSS/JS", "PHP / Flask", "MySQL", "XAMPP", "Session Handling"],
  },
];

const CERTS = [
  { icon: "🐍", name: "Python Programming", issuer: "// Certified" },
  { icon: "🗄️", name: "Databases & SQL for Data Science with Python", issuer: "// Coursera" },
  { icon: "🤖", name: "Python for Data Science, AI & Development", issuer: "// Coursera" },
  { icon: "🔐", name: "Cybersecurity & the Internet of Things", issuer: "// Coursera" },
  { icon: "🌐", name: "Getting Started with Front-End & Web Development", issuer: "// Coursera" },
];

const EDUCATION = [
  {
    year: "2023 — 2027",
    degree: "B.Tech. Computer Science & Engineering",
    school: "SRM Institute of Science and Technology, Irungalur, Tiruchirappalli",
    badge: "CGPA: 7.7 (5th Semester)",
  },
  {
    year: "2023",
    degree: "Higher Secondary Education",
    school: "Thanthai Hans Roever Hr. Sec. School, Perambalur",
    badge: "63%",
  },
];

const CONTACTS = [
  { icon: "✉", label: "Email", value: "rathanmaran@gmail.com", href: "mailto:rathanmaran@gmail.com" },
  { icon: "📞", label: "Phone", value: "+91 80725 31436", href: "tel:+918072531436" },
  { icon: "⌥", label: "GitHub", value: "github.com/TamilrathanT", href: "https://github.com/TamilrathanT" },
  { icon: "in", label: "LinkedIn", value: "linkedin.com/in/tamilrathan-t", href: "https://linkedin.com/in/tamilrathan-t" },
];

// ── STYLES ───────────────────────────────────────────────────────────────────

const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Mono:ital,wght@0,400;0,700;1,400&family=Syne:wght@400;600;700;800&display=swap');

  *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
  html { scroll-behavior: smooth; }

  :root {
    --bg: #0a0a0f;
    --bg2: #12121a;
    --accent: #00e5ff;
    --accent2: #7c3aed;
    --accent3: #10b981;
    --text: #f0f0f8;
    --muted: #8888aa;
    --border: rgba(255,255,255,0.08);
    --card: rgba(255,255,255,0.04);
    --mono: 'Space Mono', monospace;
    --sans: 'Syne', sans-serif;
  }

  body {
    background: var(--bg);
    color: var(--text);
    font-family: var(--sans);
    overflow-x: hidden;
    cursor: none;
  }

  body::before {
    content: '';
    position: fixed; inset: 0;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E");
    pointer-events: none; z-index: 1; opacity: 0.5;
  }

  @keyframes pulse { 0%,100%{transform:scale(1);opacity:1} 50%{transform:scale(1.1);opacity:0.7} }
  @keyframes fadeUp { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
  @keyframes fadeIn { from{opacity:0} to{opacity:1} }

  .anim-tag  { animation: fadeUp 0.8s 0.2s both; }
  .anim-name { animation: fadeUp 0.8s 0.4s both; }
  .anim-desc { animation: fadeUp 0.8s 0.6s both; }
  .anim-cta  { animation: fadeUp 0.8s 0.8s both; }
  .anim-scroll { animation: fadeIn 1s 1.2s both; }

  .reveal { opacity: 0; transform: translateY(40px); transition: opacity 0.7s ease, transform 0.7s ease; }
  .reveal.visible { opacity: 1; transform: translateY(0); }

  @media (max-width: 900px) {
    body { cursor: auto; }
    .cursor, .cursor-ring { display: none !important; }
  }
`;

// ── HOOKS ────────────────────────────────────────────────────────────────────

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setTimeout(() => e.target.classList.add("visible"), 80);
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

function useCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const mouse = useRef({ x: 0, y: 0 });
  const ring = useRef({ x: 0, y: 0 });
  const raf = useRef(null);

  useEffect(() => {
    const onMove = (e) => { mouse.current = { x: e.clientX, y: e.clientY }; };
    window.addEventListener("mousemove", onMove);

    const animate = () => {
      if (dotRef.current) {
        dotRef.current.style.left = mouse.current.x - 5 + "px";
        dotRef.current.style.top = mouse.current.y - 5 + "px";
      }
      if (ringRef.current) {
        ring.current.x += (mouse.current.x - ring.current.x) * 0.18;
        ring.current.y += (mouse.current.y - ring.current.y) * 0.18;
        ringRef.current.style.left = ring.current.x - 18 + "px";
        ringRef.current.style.top = ring.current.y - 18 + "px";
      }
      raf.current = requestAnimationFrame(animate);
    };
    raf.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  return { dotRef, ringRef };
}

// ── SUB-COMPONENTS ───────────────────────────────────────────────────────────

function SectionHeader({ index, label, title }) {
  return (
    <>
      <div style={s.sectionLabel}>
        <span style={s.sectionLabelLine} />
        {index} / {label}
      </div>
      <h2 className="reveal" style={s.sectionTitle}>{title}</h2>
    </>
  );
}

function ProjectCard({ project }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        ...s.projectItem,
        background: hovered ? "rgba(0,229,255,0.03)" : "var(--card)",
        borderColor: hovered ? "rgba(0,229,255,0.2)" : "var(--border)",
      }}
    >
      <div style={{ ...s.projectBar, transform: hovered ? "scaleY(1)" : "scaleY(0)" }} />
      <div style={{ flex: 1 }}>
        <div style={s.projectYear}>{project.year}</div>
        <div style={s.projectName}>{project.name}</div>
        <div style={s.projectDesc}>{project.desc}</div>
        <div style={s.projectTech}>
          {project.tech.map((t) => <span key={t} style={s.techBadge}>{t}</span>)}
        </div>
      </div>
      <div style={{ ...s.projectArrow, color: hovered ? "var(--accent)" : "var(--border)", transform: hovered ? "translate(4px,-4px)" : "none" }}>↗</div>
    </div>
  );
}

function ContactLink({ item }) {
  const [hovered, setHovered] = useState(false);
  return (
    <a
      href={item.href}
      target={item.href.startsWith("http") ? "_blank" : undefined}
      rel="noreferrer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        ...s.contactLink,
        borderColor: hovered ? "var(--accent)" : "var(--border)",
        background: hovered ? "rgba(0,229,255,0.05)" : "var(--card)",
      }}
    >
      <div style={s.contactIcon}>{item.icon}</div>
      <div style={{ flex: 1 }}>
        <div style={s.contactLabel}>{item.label}</div>
        <div style={s.contactVal}>{item.value}</div>
      </div>
      <span style={{ ...s.contactArrow, color: hovered ? "var(--accent)" : "var(--border)", transform: hovered ? "translate(3px,-3px)" : "none", transition: "all 0.2s" }}>↗</span>
    </a>
  );
}

// ── SECTIONS ─────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section id="home" style={s.hero}>
      <div style={s.heroGrid} />
      <div style={s.heroGlow1} />
      <div style={s.heroGlow2} />

      <p className="anim-tag" style={s.heroTag}>// Full Stack Web Developer</p>
      <h1 className="anim-name" style={s.heroName}>
        Tamilrathan<br /><span style={{ color: "var(--accent)" }}>T.</span>
      </h1>
      <p className="anim-desc" style={s.heroDesc}>
        Building scalable, secure, and innovative web applications. Passionate about AI integration,
        IoT systems, and the intersection of software & space.
      </p>
      <div className="anim-cta" style={s.heroCta}>
        <a href="#projects" style={s.btnPrimary}
          onMouseEnter={e => e.target.style.background = "#fff"}
          onMouseLeave={e => e.target.style.background = "var(--accent)"}
        >View Projects →</a>
        <a href="#contact" style={s.btnOutline}
          onMouseEnter={e => { e.target.style.borderColor = "var(--accent)"; e.target.style.color = "var(--accent)"; }}
          onMouseLeave={e => { e.target.style.borderColor = "var(--border)"; e.target.style.color = "var(--muted)"; }}
        >Get in Touch</a>
      </div>

      <div className="anim-scroll" style={s.heroScroll}>
        Scroll Down
        <span style={s.heroScrollLine} />
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" style={s.section}>
      <SectionHeader index="01" label="About" title="Who I Am" />
      <div className="reveal" style={s.aboutGrid}>
        <div>
          {[
            <p key="1" style={s.aboutP}>I'm a <strong style={s.strong}>Computer Science & Engineering student</strong> at SRM Institute of Science and Technology, Tiruchirappalli, currently in my second year (2023–2027). I work across the full stack — from pixel-perfect interfaces to robust backend systems.</p>,
            <p key="2" style={s.aboutP}>My journey spans <strong style={s.strong}>IoT-based smart systems</strong>, <strong style={s.strong}>database-driven applications</strong>, and now cutting-edge <strong style={s.strong}>AI for space exploration</strong> — building the Luna Surface AI project to classify planetary terrain using self-supervised deep learning.</p>,
            <p key="3" style={s.aboutP}>I thrive on solving complex problems and building things that actually work in the real world. I'm actively seeking internship opportunities to collaborate with high-impact teams.</p>,
          ]}
        </div>
        <div style={s.statsGrid}>
          {STATS.map((stat) => (
            <div key={stat.label} style={s.statCard}>
              <div style={s.statBar} />
              <div style={s.statNum}>{stat.num}</div>
              <div style={s.statLabel}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" style={{ ...s.section, background: "var(--bg2)" }}>
      <SectionHeader index="02" label="Skills" title="Technical Arsenal" />
      <div className="reveal" style={s.skillsGrid}>
        {SKILL_GROUPS.map((group) => (
          <div key={group.title} style={{ ...s.skillGroup, ...(group.wide ? { gridColumn: "span 2" } : {}) }}>
            <div style={s.skillGroupTitle}>{group.title}</div>
            <div style={s.skillTags}>
              {group.skills.map((sk) => (
                <SkillTag key={sk.name} name={sk.name} highlight={sk.highlight} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function SkillTag({ name, highlight }) {
  const [hovered, setHovered] = useState(false);
  return (
    <span
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        ...s.skillTag,
        borderColor: hovered ? "var(--accent)" : highlight ? "rgba(0,229,255,0.3)" : "var(--border)",
        color: hovered ? "var(--accent)" : highlight ? "var(--text)" : "var(--muted)",
        background: hovered ? "rgba(0,229,255,0.05)" : "transparent",
      }}
    >{name}</span>
  );
}

function Projects() {
  return (
    <section id="projects" style={s.section}>
      <SectionHeader index="03" label="Projects" title="What I've Built" />
      <div className="reveal" style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
        {PROJECTS.map((p) => <ProjectCard key={p.name} project={p} />)}
      </div>
    </section>
  );
}

function Certifications() {
  return (
    <section id="certifications" style={{ ...s.section, background: "var(--bg2)" }}>
      <SectionHeader index="04" label="Certifications" title="Credentials" />
      <div className="reveal" style={s.certGrid}>
        {CERTS.map((cert) => (
          <CertCard key={cert.name} cert={cert} />
        ))}
      </div>
    </section>
  );
}

function CertCard({ cert }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ ...s.certCard, borderColor: hovered ? "rgba(16,185,129,0.3)" : "var(--border)" }}
    >
      <div style={s.certIcon}>{cert.icon}</div>
      <div>
        <div style={s.certName}>{cert.name}</div>
        <div style={s.certIssuer}>{cert.issuer}</div>
      </div>
    </div>
  );
}

function Education() {
  return (
    <section id="education" style={s.section}>
      <SectionHeader index="05" label="Education" title="Academic Background" />
      <div className="reveal" style={s.eduTimeline}>
        {EDUCATION.map((edu) => (
          <div key={edu.degree} style={s.eduItem}>
            <div style={s.eduDot} />
            <div style={s.eduYear}>{edu.year}</div>
            <div>
              <div style={s.eduDegree}>{edu.degree}</div>
              <div style={s.eduSchool}>{edu.school}</div>
              <span style={s.eduBadge}>{edu.badge}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" style={{ ...s.section, background: "var(--bg2)" }}>
      <SectionHeader index="06" label="Contact" title="Let's Connect" />
      <div className="reveal" style={s.contactGrid}>
        <div>
          <p style={{ ...s.contactText, marginBottom: "2rem" }}>
            I'm actively looking for internship opportunities in full stack development, AI/ML, and IoT. If you're building something exciting — let's talk.
          </p>
          <p style={s.contactText}>
            Based in Perambalur, Tamil Nadu. Open to remote and on-site opportunities across India.
          </p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {CONTACTS.map((c) => <ContactLink key={c.label} item={c} />)}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={s.footer}>
      <span>© 2026 Tamilrathan T</span>
      <span>Full Stack Developer — Perambalur, TN</span>
    </footer>
  );
}

// ── MAIN APP ─────────────────────────────────────────────────────────────────

export default function App() {
  const { dotRef, ringRef } = useCursor();
  useReveal();

  return (
    <>
      <style>{globalStyles}</style>

      {/* Custom cursor */}
      <div ref={dotRef} className="cursor" style={s.cursorDot} />
      <div ref={ringRef} className="cursor-ring" style={s.cursorRing} />

      {/* Navbar */}
      <nav style={s.nav}>
        <span style={s.navLogo}>TR // Portfolio</span>
        <ul style={s.navLinks}>
          {NAV_LINKS.map((link) => (
            <li key={link}>
              <a
                href={`#${link}`}
                style={s.navLink}
                onMouseEnter={e => e.target.style.color = "var(--accent)"}
                onMouseLeave={e => e.target.style.color = "var(--muted)"}
              >{link}</a>
            </li>
          ))}
        </ul>
      </nav>

      <Hero />
      <About />
      <Skills />
      <Projects />
      <Certifications />
      <Education />
      <Contact />
      <Footer />
    </>
  );
}

// ── STYLE OBJECTS ─────────────────────────────────────────────────────────────

const s = {
  cursorDot: {
    width: 10, height: 10,
    background: "var(--accent)",
    borderRadius: "50%",
    position: "fixed", top: 0, left: 0,
    pointerEvents: "none", zIndex: 9999,
    mixBlendMode: "difference",
  },
  cursorRing: {
    width: 36, height: 36,
    border: "1.5px solid var(--accent)",
    borderRadius: "50%",
    position: "fixed", top: 0, left: 0,
    pointerEvents: "none", zIndex: 9998,
    opacity: 0.4, mixBlendMode: "difference",
  },
  nav: {
    position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
    display: "flex", justifyContent: "space-between", alignItems: "center",
    padding: "1.2rem 5vw",
    borderBottom: "1px solid var(--border)",
    background: "rgba(10,10,15,0.85)",
    backdropFilter: "blur(20px)",
  },
  navLogo: {
    fontFamily: "var(--mono)", fontSize: "0.85rem",
    color: "var(--accent)", letterSpacing: "0.1em",
  },
  navLinks: {
    display: "flex", gap: "2.5rem", listStyle: "none",
  },
  navLink: {
    fontSize: "0.8rem", color: "var(--muted)",
    textDecoration: "none", letterSpacing: "0.12em",
    textTransform: "uppercase", transition: "color 0.2s",
    fontFamily: "var(--mono)",
  },
  hero: {
    minHeight: "100vh",
    display: "flex", flexDirection: "column", justifyContent: "flex-end",
    padding: "0 5vw 6rem",
    position: "relative", overflow: "hidden",
  },
  heroGrid: {
    position: "absolute", inset: 0,
    backgroundImage: "linear-gradient(rgba(0,229,255,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(0,229,255,0.03) 1px,transparent 1px)",
    backgroundSize: "60px 60px",
    maskImage: "radial-gradient(ellipse 70% 70% at 50% 50%,black,transparent)",
  },
  heroGlow1: {
    position: "absolute", width: 600, height: 600,
    background: "radial-gradient(circle,rgba(124,58,237,0.12) 0%,transparent 70%)",
    top: -100, right: -100,
    animation: "pulse 6s ease-in-out infinite",
  },
  heroGlow2: {
    position: "absolute", width: 400, height: 400,
    background: "radial-gradient(circle,rgba(0,229,255,0.07) 0%,transparent 70%)",
    bottom: 50, left: "10%",
    animation: "pulse 8s ease-in-out infinite reverse",
  },
  heroTag: {
    fontFamily: "var(--mono)", fontSize: "0.75rem",
    color: "var(--accent)", letterSpacing: "0.2em",
    textTransform: "uppercase", marginBottom: "1.5rem",
  },
  heroName: {
    fontSize: "clamp(3.5rem,9vw,8rem)",
    fontWeight: 800, lineHeight: 0.92,
    letterSpacing: "-0.03em", marginBottom: "1.5rem",
  },
  heroDesc: {
    fontSize: "1rem", color: "var(--muted)",
    maxWidth: 480, lineHeight: 1.7,
    marginBottom: "3rem", fontWeight: 400,
  },
  heroCta: {
    display: "flex", gap: "1rem", alignItems: "center",
  },
  btnPrimary: {
    fontFamily: "var(--mono)", fontSize: "0.75rem",
    letterSpacing: "0.12em", textTransform: "uppercase",
    padding: "0.85rem 2rem", background: "var(--accent)",
    color: "#000", border: "none", cursor: "none",
    fontWeight: 700, transition: "all 0.2s",
    textDecoration: "none", display: "inline-block",
  },
  btnOutline: {
    fontFamily: "var(--mono)", fontSize: "0.75rem",
    letterSpacing: "0.12em", textTransform: "uppercase",
    padding: "0.85rem 2rem", background: "transparent",
    color: "var(--muted)", border: "1px solid var(--border)",
    cursor: "none", transition: "all 0.2s",
    textDecoration: "none", display: "inline-block",
  },
  heroScroll: {
    position: "absolute", bottom: "2rem", right: "5vw",
    fontFamily: "var(--mono)", fontSize: "0.65rem",
    color: "var(--muted)", letterSpacing: "0.15em",
    writingMode: "vertical-rl",
    display: "flex", alignItems: "center", gap: "0.8rem",
  },
  heroScrollLine: {
    display: "block", width: 1, height: 60,
    background: "linear-gradient(to bottom,var(--muted),transparent)",
  },
  section: {
    padding: "7rem 5vw", position: "relative", zIndex: 2,
  },
  sectionLabel: {
    fontFamily: "var(--mono)", fontSize: "0.7rem",
    color: "var(--accent)", letterSpacing: "0.25em",
    textTransform: "uppercase", marginBottom: "1rem",
    display: "flex", alignItems: "center", gap: "1rem",
  },
  sectionLabelLine: {
    display: "inline-block", width: 30, height: 1,
    background: "var(--accent)",
  },
  sectionTitle: {
    fontSize: "clamp(2rem,4vw,3.5rem)",
    fontWeight: 800, letterSpacing: "-0.03em",
    marginBottom: "4rem", lineHeight: 1.1,
  },
  aboutGrid: {
    display: "grid", gridTemplateColumns: "1fr 1fr",
    gap: "5rem", alignItems: "start",
  },
  aboutP: {
    fontSize: "1rem", lineHeight: 1.8,
    color: "var(--muted)", marginBottom: "1.2rem", fontWeight: 400,
  },
  strong: { color: "var(--text)", fontWeight: 600 },
  statsGrid: {
    display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem",
  },
  statCard: {
    background: "var(--card)", border: "1px solid var(--border)",
    padding: "1.5rem", position: "relative", overflow: "hidden",
  },
  statBar: {
    position: "absolute", top: 0, left: 0, right: 0, height: 2,
    background: "linear-gradient(90deg,var(--accent2),var(--accent))",
  },
  statNum: {
    fontSize: "2.5rem", fontWeight: 800, color: "var(--accent)",
    fontFamily: "var(--mono)", lineHeight: 1, marginBottom: "0.5rem",
  },
  statLabel: { fontSize: "0.8rem", color: "var(--muted)", fontWeight: 400 },
  skillsGrid: {
    display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "1.5rem",
  },
  skillGroup: {
    background: "var(--card)", border: "1px solid var(--border)", padding: "1.8rem",
  },
  skillGroupTitle: {
    fontFamily: "var(--mono)", fontSize: "0.65rem",
    letterSpacing: "0.2em", textTransform: "uppercase",
    color: "var(--accent)", marginBottom: "1.2rem",
  },
  skillTags: { display: "flex", flexWrap: "wrap", gap: "0.5rem" },
  skillTag: {
    fontFamily: "var(--mono)", fontSize: "0.7rem",
    padding: "0.35rem 0.8rem", border: "1px solid",
    transition: "all 0.2s", cursor: "default",
  },
  projectItem: {
    border: "1px solid var(--border)", padding: "2rem 2.5rem",
    display: "grid", gridTemplateColumns: "1fr auto",
    gap: "2rem", alignItems: "start",
    transition: "all 0.3s", position: "relative", overflow: "hidden",
  },
  projectBar: {
    position: "absolute", left: 0, top: 0, bottom: 0, width: 2,
    background: "var(--accent)", transformOrigin: "top",
    transition: "transform 0.3s",
  },
  projectYear: {
    fontFamily: "var(--mono)", fontSize: "0.7rem",
    color: "var(--accent)", marginBottom: "0.6rem",
  },
  projectName: { fontSize: "1.3rem", fontWeight: 700, marginBottom: "0.8rem" },
  projectDesc: {
    fontSize: "0.88rem", color: "var(--muted)",
    lineHeight: 1.7, marginBottom: "1.2rem", fontWeight: 400,
  },
  projectTech: { display: "flex", flexWrap: "wrap", gap: "0.5rem" },
  techBadge: {
    fontFamily: "var(--mono)", fontSize: "0.65rem",
    padding: "0.25rem 0.65rem",
    background: "rgba(124,58,237,0.15)",
    border: "1px solid rgba(124,58,237,0.3)",
    color: "#a78bfa",
  },
  projectArrow: {
    fontSize: "1.5rem", transition: "all 0.3s",
    marginTop: "0.3rem", fontFamily: "var(--mono)",
  },
  certGrid: {
    display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: "1.5rem",
  },
  certCard: {
    background: "var(--card)", border: "1px solid",
    padding: "1.8rem", display: "flex", gap: "1.2rem",
    alignItems: "flex-start", transition: "border-color 0.2s",
  },
  certIcon: {
    width: 40, height: 40, flexShrink: 0,
    background: "rgba(16,185,129,0.1)",
    border: "1px solid rgba(16,185,129,0.2)",
    display: "flex", alignItems: "center",
    justifyContent: "center", fontSize: "1rem",
  },
  certName: { fontSize: "0.9rem", fontWeight: 600, marginBottom: "0.3rem" },
  certIssuer: {
    fontFamily: "var(--mono)", fontSize: "0.65rem",
    color: "var(--accent3)", letterSpacing: "0.1em",
  },
  eduTimeline: { display: "flex", flexDirection: "column", maxWidth: 700 },
  eduItem: {
    display: "grid", gridTemplateColumns: "120px 1fr",
    gap: "2rem", padding: "2rem 0",
    borderBottom: "1px solid var(--border)",
    position: "relative",
  },
  eduDot: {
    position: "absolute", left: 113, top: "2.6rem",
    width: 8, height: 8, background: "var(--accent)", borderRadius: "50%",
  },
  eduYear: {
    fontFamily: "var(--mono)", fontSize: "0.7rem",
    color: "var(--muted)", paddingTop: "0.2rem",
  },
  eduDegree: { fontSize: "1rem", fontWeight: 700, marginBottom: "0.3rem" },
  eduSchool: {
    fontSize: "0.85rem", color: "var(--muted)",
    marginBottom: "0.5rem", fontWeight: 400,
  },
  eduBadge: {
    display: "inline-block",
    fontFamily: "var(--mono)", fontSize: "0.65rem",
    padding: "0.25rem 0.65rem",
    background: "rgba(0,229,255,0.08)",
    border: "1px solid rgba(0,229,255,0.2)",
    color: "var(--accent)",
  },
  contactGrid: {
    display: "grid", gridTemplateColumns: "1fr 1fr",
    gap: "5rem", alignItems: "start",
  },
  contactText: {
    fontSize: "1rem", color: "var(--muted)", lineHeight: 1.8, fontWeight: 400,
  },
  contactLink: {
    display: "flex", alignItems: "center", gap: "1.2rem",
    padding: "1.2rem 1.5rem",
    background: "var(--card)", border: "1px solid",
    textDecoration: "none", color: "var(--text)",
    transition: "all 0.2s",
  },
  contactIcon: {
    width: 36, height: 36, flexShrink: 0,
    background: "rgba(0,229,255,0.08)",
    border: "1px solid rgba(0,229,255,0.15)",
    display: "flex", alignItems: "center",
    justifyContent: "center", fontSize: "0.9rem",
  },
  contactLabel: {
    fontFamily: "var(--mono)", fontSize: "0.6rem",
    color: "var(--muted)", letterSpacing: "0.15em",
    textTransform: "uppercase", marginBottom: "0.2rem",
  },
  contactVal: { fontSize: "0.85rem", fontWeight: 600 },
  contactArrow: { fontSize: "1rem" },
  footer: {
    padding: "2rem 5vw",
    borderTop: "1px solid var(--border)",
    display: "flex", justifyContent: "space-between", alignItems: "center",
    fontFamily: "var(--mono)", fontSize: "0.65rem",
    color: "var(--muted)", letterSpacing: "0.1em",
  },
};