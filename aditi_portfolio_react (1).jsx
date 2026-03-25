import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["Skills", "Projects", "About", "Contact"];

const SKILLS = [
  { cat: "Frontend", items: ["React.js", "Vue.js", "HTML5", "CSS3", "Bootstrap", "Tailwind"] },
  { cat: "Backend", items: ["Node.js", "Express.js", "REST APIs", "JWT Auth", "MVC"] },
  { cat: "Data & BI", items: ["Python", "Pandas", "Power BI", "Tableau", "Excel"] },
  { cat: "Databases", items: ["MongoDB", "MySQL", "PostgreSQL", "SQL"] },
  { cat: "Languages", items: ["JavaScript", "TypeScript", "Python", "Java", "C++"] },
  { cat: "Tools", items: ["Git", "GitHub", "AWS EC2", "Postman", "Agile"] },
];

const PROJECTS = [
  {
    num: "01", tag: "MERN Stack",
    title: "SaaS Task Management Platform",
    desc: "Full dashboard with JWT auth, role-based access, real-time API updates. Optimized re-renders with React.memo and useCallback.",
    stack: ["React.js", "Node.js", "MongoDB", "JWT"],
    link: "https://github.com/AditiGupta2412/saas-task-management-platform",
    color: "#e8f4fd",
  },
  {
    num: "02", tag: "Python + ML",
    title: "Stock Intelligence Dashboard",
    desc: "ML-powered price prediction on historical data. Interactive visualizations with Matplotlib & Seaborn.",
    stack: ["Python", "Scikit-learn", "Matplotlib", "Seaborn"],
    link: "https://github.com/AditiGupta2412/stock_dashboard",
    color: "#fdf4e8",
  },
  {
    num: "03", tag: "AI / Agents",
    title: "AutoML Agentic Model",
    desc: "Automated ML pipeline — preprocessing, model selection and evaluation, fully hands-free.",
    stack: ["Python", "ML", "Agents"],
    link: "https://github.com/AditiGupta2412/Aut-ML-Agentic-Model",
    color: "#f0fdf4",
  },
  {
    num: "04", tag: "Python",
    title: "Bug Tracking Tool",
    desc: "Log, categorize and resolve bugs. Structured MongoDB schema for filtering by severity and status.",
    stack: ["Python", "MongoDB"],
    link: "https://github.com/AditiGupta2412/Bug_Tracking_Tool",
    color: "#fdf0f8",
  },
  {
    num: "05", tag: "MERN Stack",
    title: "Library Management System",
    desc: "Book search, issue/return tracking, admin and student dashboards with full role-based access.",
    stack: ["React.js", "Node.js", "MongoDB", "Express.js"],
    link: "https://github.com/AditiGupta2412",
    color: "#f4f0fd",
  },
  {
    num: "06", tag: "PHP + MySQL",
    title: "Courier Tracking System",
    desc: "End-to-end parcel tracking with responsive dashboards and role-based auth.",
    stack: ["PHP", "MySQL", "JavaScript", "CSS"],
    link: "https://github.com/AditiGupta2412",
    color: "#fdf8e8",
  },
];

const TIMELINE = [
  { year: "2026", title: "B.Tech CSE Graduate", sub: "Shivalik College of Engineering, Dehradun" },
  { year: "2025", title: "Published Research Paper", sub: "Advancing NLP: Evolution of LLMs" },
  { year: "2024", title: "Backend Developer Intern", sub: "Flexoryx — APIs, MongoDB, AWS EC2" },
  { year: "2024", title: "IBM Python Certification", sub: "Data Analysis Using Python" },
  { year: "2024", title: "Accenture Data Analytics", sub: "Virtual Experience — Forage" },
  { year: "2022", title: "Started B.Tech CSE", sub: "Computer Science & Engineering" },
];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

function FadeUp({ children, delay = 0, className = "" }) {
  const [ref, visible] = useInView();
  return (
    <div ref={ref} className={className} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(36px)",
      transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
    }}>
      {children}
    </div>
  );
}

function Cursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [follow, setFollow] = useState({ x: -100, y: -100 });
  const [hovered, setHovered] = useState(false);
  const animRef = useRef();
  const mouse = useRef({ x: -100, y: -100 });
  const followRef = useRef({ x: -100, y: -100 });

  useEffect(() => {
    const onMove = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY };
      setPos({ x: e.clientX, y: e.clientY });
    };
    const onEnter = () => setHovered(true);
    const onLeave = () => setHovered(false);
    document.addEventListener("mousemove", onMove);
    document.querySelectorAll("a,button").forEach(el => {
      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("mouseleave", onLeave);
    });
    const tick = () => {
      followRef.current.x += (mouse.current.x - followRef.current.x) * 0.1;
      followRef.current.y += (mouse.current.y - followRef.current.y) * 0.1;
      setFollow({ x: followRef.current.x, y: followRef.current.y });
      animRef.current = requestAnimationFrame(tick);
    };
    animRef.current = requestAnimationFrame(tick);
    return () => { document.removeEventListener("mousemove", onMove); cancelAnimationFrame(animRef.current); };
  }, []);

  return (
    <>
      <div style={{
        position: "fixed", left: pos.x - 5, top: pos.y - 5,
        width: 10, height: 10, borderRadius: "50%",
        background: "#c0522a", pointerEvents: "none", zIndex: 9999,
        transition: "transform 0.1s",
        transform: hovered ? "scale(2.5)" : "scale(1)",
        mixBlendMode: "multiply",
      }} />
      <div style={{
        position: "fixed", left: follow.x - 20, top: follow.y - 20,
        width: 40, height: 40, borderRadius: "50%",
        border: "1.5px solid rgba(192,82,42,0.4)",
        pointerEvents: "none", zIndex: 9998,
        transform: hovered ? "scale(1.5)" : "scale(1)",
        transition: "transform 0.3s",
      }} />
    </>
  );
}

function Nav({ active }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      padding: "1.3rem 5vw",
      display: "flex", justifyContent: "space-between", alignItems: "center",
      background: scrolled ? "rgba(250,247,242,0.92)" : "transparent",
      backdropFilter: scrolled ? "blur(14px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(26,20,16,0.1)" : "1px solid transparent",
      transition: "all 0.4s ease",
    }}>
      <a href="#home" style={{
        fontFamily: "'Instrument Serif', serif",
        fontSize: "1.3rem", fontStyle: "italic",
        color: "#1a1410", textDecoration: "none",
        letterSpacing: "-0.01em",
      }}>
        Aditi Gupta
      </a>
      <div style={{ display: "flex", alignItems: "center", gap: "2.5rem" }}>
        {NAV_LINKS.map(l => (
          <a key={l} href={`#${l.toLowerCase()}`} style={{
            fontSize: "0.78rem", fontWeight: 500,
            color: active === l.toLowerCase() ? "#c0522a" : "#8a7d6e",
            textDecoration: "none", letterSpacing: "0.05em",
            textTransform: "uppercase", transition: "color 0.2s",
          }}>{l}</a>
        ))}
        <a href="mailto:aditigupta3789@gmail.com" style={{
          padding: "0.5rem 1.2rem",
          border: "1.5px solid #1a1410", borderRadius: "100px",
          color: "#1a1410", textDecoration: "none",
          fontSize: "0.78rem", fontWeight: 600,
          letterSpacing: "0.04em",
          transition: "all 0.2s",
        }}
          onMouseEnter={e => { e.target.style.background = "#1a1410"; e.target.style.color = "#faf7f2"; }}
          onMouseLeave={e => { e.target.style.background = "transparent"; e.target.style.color = "#1a1410"; }}
        >
          Hire Me
        </a>
      </div>
    </nav>
  );
}

function Hero() {
  const [typed, setTyped] = useState("");
  const roles = ["Full-Stack Developer", "Data Analyst", "MERN Stack Dev", "React Developer"];
  const [roleIdx, setRoleIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIdx];
    const timeout = setTimeout(() => {
      if (!deleting) {
        setTyped(current.slice(0, typed.length + 1));
        if (typed.length + 1 === current.length) setTimeout(() => setDeleting(true), 1600);
      } else {
        setTyped(current.slice(0, typed.length - 1));
        if (typed.length - 1 === 0) { setDeleting(false); setRoleIdx((roleIdx + 1) % roles.length); }
      }
    }, deleting ? 45 : 80);
    return () => clearTimeout(timeout);
  }, [typed, deleting, roleIdx]);

  return (
    <section id="home" style={{
      minHeight: "100vh", padding: "9rem 5vw 5rem",
      display: "grid", gridTemplateColumns: "1.1fr 0.9fr",
      gap: "4rem", alignItems: "center",
      position: "relative", overflow: "hidden",
      background: `
        repeating-linear-gradient(transparent, transparent 39px, rgba(200,169,126,0.15) 39px, rgba(200,169,126,0.15) 40px),
        #faf7f2
      `,
    }}>
      {/* Left red margin line */}
      <div style={{
        position: "absolute", left: "calc(5vw - 1.5rem)", top: 0, bottom: 0,
        width: "2px", background: "rgba(192,82,42,0.2)",
      }} />

      <div style={{ position: "relative", zIndex: 2 }}>
        <div style={{
          display: "inline-block",
          fontFamily: "'Caveat', cursive", fontSize: "1.05rem",
          color: "#c0522a", marginBottom: "1rem",
          transform: "rotate(-1.2deg)",
        }}>
          hey, I'm —
        </div>

        <h1 style={{
          fontFamily: "'Instrument Serif', serif",
          fontSize: "clamp(3rem, 7vw, 6rem)",
          lineHeight: 0.95, letterSpacing: "-0.03em",
          color: "#1a1410", marginBottom: "0.8rem",
          fontStyle: "italic",
        }}>
          Aditi Gupta
        </h1>

        <div style={{
          fontFamily: "'Epilogue', sans-serif",
          fontSize: "clamp(1.1rem, 2.5vw, 1.5rem)",
          fontWeight: 300, color: "#8a7d6e",
          marginBottom: "1.8rem", minHeight: "2rem",
          display: "flex", alignItems: "center", gap: "0.4rem",
        }}>
          <span style={{ color: "#c0522a", fontWeight: 500 }}>&gt;</span>
          <span>{typed}</span>
          <span style={{
            display: "inline-block", width: "2px", height: "1.2em",
            background: "#c0522a", animation: "blink 1s infinite",
            verticalAlign: "middle",
          }} />
        </div>

        <p style={{
          fontSize: "0.98rem", lineHeight: 1.8,
          color: "#8a7d6e", maxWidth: "440px", marginBottom: "2.2rem",
        }}>
          Final-year CSE student building <strong style={{ color: "#1a1410", fontWeight: 500 }}>MERN stack apps</strong> and{" "}
          <strong style={{ color: "#1a1410", fontWeight: 500 }}>data dashboards</strong>. Based in HP, open to opportunities anywhere.
        </p>

        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "3rem" }}>
          <a href="#projects" style={{
            padding: "0.85rem 2rem", background: "#1a1410", color: "#faf7f2",
            textDecoration: "none", borderRadius: "6px",
            fontSize: "0.88rem", fontWeight: 500,
            border: "1.5px solid #1a1410", transition: "all 0.2s",
          }}
            onMouseEnter={e => { e.target.style.background = "#c0522a"; e.target.style.borderColor = "#c0522a"; }}
            onMouseLeave={e => { e.target.style.background = "#1a1410"; e.target.style.borderColor = "#1a1410"; }}
          >See my work</a>
          <a href="https://github.com/AditiGupta2412" target="_blank" rel="noreferrer" style={{
            padding: "0.85rem 2rem", background: "transparent", color: "#1a1410",
            textDecoration: "none", borderRadius: "6px",
            fontSize: "0.88rem", fontWeight: 500,
            border: "1.5px solid rgba(26,20,16,0.2)", transition: "all 0.2s",
          }}
            onMouseEnter={e => { e.target.style.borderColor = "#1a1410"; }}
            onMouseLeave={e => { e.target.style.borderColor = "rgba(26,20,16,0.2)"; }}
          >GitHub Profile</a>
        </div>

        <div style={{ display: "flex", gap: "3rem" }}>
          {[["500+", "DSA Problems"], ["4+", "Projects Built"], ["2", "Domains"]].map(([n, l]) => (
            <div key={l}>
              <div style={{ fontFamily: "'Caveat', cursive", fontSize: "2.4rem", fontWeight: 600, color: "#c0522a", lineHeight: 1 }}>{n}</div>
              <div style={{ fontSize: "0.7rem", color: "#8a7d6e", textTransform: "uppercase", letterSpacing: "0.07em", marginTop: "0.2rem" }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right: sticky notes */}
      <div style={{ display: "flex", flexDirection: "column", gap: "1.2rem", position: "relative", zIndex: 2 }}>
        {[
          { bg: "#fff9e6", rot: "1deg", label: "currently working with", content: ["React.js", "Node.js", "MongoDB", "Python", "Power BI"] },
          { bg: "#f0f7f0", rot: "-0.8deg", label: "open to", content: null, text: "Frontend, Full-Stack, Data Analyst roles — remote or Dehradun/HP" },
          { bg: "#f5f0fa", rot: "0.5deg", label: "fun fact", content: null, text: "Published a research paper on LLMs while still in third year" },
        ].map((note, i) => (
          <div key={i} style={{
            background: note.bg,
            border: "1px solid rgba(200,169,126,0.3)",
            borderRadius: "2px 10px 10px 2px",
            padding: "1.4rem 1.6rem",
            boxShadow: "3px 5px 14px rgba(0,0,0,0.07)",
            transform: `rotate(${note.rot})`,
            transition: "transform 0.3s",
            position: "relative",
            cursor: "default",
          }}
            onMouseEnter={e => e.currentTarget.style.transform = "rotate(0deg) scale(1.02)"}
            onMouseLeave={e => e.currentTarget.style.transform = `rotate(${note.rot})`}
          >
            {/* tape */}
            <div style={{
              position: "absolute", top: -9, left: "50%", transform: "translateX(-50%)",
              width: 42, height: 17, background: "rgba(200,169,126,0.32)", borderRadius: 3,
            }} />
            <div style={{ fontFamily: "'Caveat', cursive", fontSize: "0.83rem", color: "#8a7d6e", marginBottom: "0.5rem" }}>{note.label} →</div>
            {note.content ? (
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.3rem" }}>
                {note.content.map(c => (
                  <span key={c} style={{
                    padding: "0.15rem 0.55rem", background: "rgba(0,0,0,0.06)",
                    borderRadius: 4, fontSize: "0.78rem", fontFamily: "'Epilogue', sans-serif",
                  }}>{c}</span>
                ))}
              </div>
            ) : (
              <div style={{ fontSize: "0.9rem", lineHeight: 1.6, color: "#1a1410" }}>{note.text}</div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

function SectionDivider({ label }) {
  return (
    <div style={{
      textAlign: "center", padding: "0.8rem 0", position: "relative",
    }}>
      <div style={{ position: "absolute", top: "50%", left: 0, right: 0, height: 1, background: "rgba(26,20,16,0.1)" }} />
      <span style={{
        position: "relative", background: "#faf7f2",
        padding: "0 1.5rem",
        fontFamily: "'Caveat', cursive", fontSize: "0.95rem", color: "#8a7d6e",
      }}>{label}</span>
    </div>
  );
}

function Skills() {
  return (
    <section id="skills" style={{ padding: "6rem 5vw", background: "#f5f0e8" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "4rem", alignItems: "start" }}>
        <FadeUp>
          <div style={{ position: "sticky", top: "7rem" }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: "0.8rem", marginBottom: "1.5rem" }}>
              <span style={{ fontFamily: "'Caveat', cursive", fontSize: "0.95rem", color: "#c0522a", opacity: 0.7 }}>01</span>
              <h2 style={{ fontFamily: "'Instrument Serif', serif", fontSize: "clamp(1.8rem, 3vw, 2.6rem)", fontStyle: "italic", letterSpacing: "-0.02em" }}>Things I know</h2>
            </div>
            <p style={{ fontSize: "0.95rem", lineHeight: 1.8, color: "#8a7d6e", marginBottom: "0.8rem" }}>
              Started with frontend, got curious about backend, fell in love with data. Now I do all three.
            </p>
            <p style={{ fontSize: "0.95rem", lineHeight: 1.8, color: "#8a7d6e" }}>
              Currently sharpening skills in ML and system design.
            </p>
            <div style={{
              fontFamily: "'Caveat', cursive", fontSize: "1.1rem",
              color: "#c0522a", display: "block",
              marginTop: "1.5rem", transform: "rotate(-1deg)",
            }}>still learning, always curious</div>
          </div>
        </FadeUp>

        <div>
          {SKILLS.map((s, i) => (
            <FadeUp key={s.cat} delay={i * 60}>
              <div style={{
                padding: "1.3rem 0",
                borderTop: i === 0 ? "1px solid rgba(26,20,16,0.12)" : "none",
                borderBottom: "1px solid rgba(26,20,16,0.12)",
                display: "grid", gridTemplateColumns: "150px 1fr",
                gap: "1.5rem", alignItems: "center",
                transition: "padding-left 0.2s",
              }}
                onMouseEnter={e => e.currentTarget.style.paddingLeft = "0.6rem"}
                onMouseLeave={e => e.currentTarget.style.paddingLeft = "0"}
              >
                <div style={{ fontSize: "0.75rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "#8a7d6e" }}>{s.cat}</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                  {s.items.map(item => (
                    <span key={item} style={{
                      padding: "0.28rem 0.75rem",
                      border: "1.5px solid rgba(26,20,16,0.15)",
                      borderRadius: "100px", fontSize: "0.78rem",
                      background: "#faf7f2", color: "#1a1410",
                      cursor: "default", transition: "all 0.18s",
                    }}
                      onMouseEnter={e => { e.target.style.borderColor = "#c0522a"; e.target.style.color = "#c0522a"; e.target.style.background = "rgba(192,82,42,0.04)"; }}
                      onMouseLeave={e => { e.target.style.borderColor = "rgba(26,20,16,0.15)"; e.target.style.color = "#1a1410"; e.target.style.background = "#faf7f2"; }}
                    >{item}</span>
                  ))}
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" style={{ padding: "6rem 5vw", background: "#faf7f2" }}>
      <FadeUp>
        <div style={{ display: "flex", alignItems: "baseline", gap: "0.8rem", marginBottom: "3rem" }}>
          <span style={{ fontFamily: "'Caveat', cursive", fontSize: "0.95rem", color: "#c0522a", opacity: 0.7 }}>02</span>
          <h2 style={{ fontFamily: "'Instrument Serif', serif", fontSize: "clamp(1.8rem, 3vw, 2.6rem)", fontStyle: "italic", letterSpacing: "-0.02em" }}>Things I've built</h2>
        </div>
      </FadeUp>
      <div style={{
        display: "grid", gridTemplateColumns: "repeat(3, 1fr)",
        border: "1px solid rgba(26,20,16,0.12)", borderRadius: 14, overflow: "hidden",
      }}>
        {PROJECTS.map((p, i) => (
          <FadeUp key={p.num} delay={i * 80}>
            <a href={p.link} target="_blank" rel="noreferrer" style={{
              display: "flex", flexDirection: "column",
              padding: "2rem",
              borderRight: (i + 1) % 3 !== 0 ? "1px solid rgba(26,20,16,0.12)" : "none",
              borderBottom: i < 3 ? "1px solid rgba(26,20,16,0.12)" : "none",
              textDecoration: "none", color: "inherit",
              background: "#faf7f2",
              transition: "background 0.3s",
              minHeight: 240,
            }}
              onMouseEnter={e => e.currentTarget.style.background = p.color}
              onMouseLeave={e => e.currentTarget.style.background = "#faf7f2"}
            >
              <div style={{ fontFamily: "'Caveat', cursive", fontSize: "0.82rem", color: "#8a7d6e", marginBottom: "0.8rem" }}>{p.num} / {p.tag}</div>
              <div style={{ fontFamily: "'Instrument Serif', serif", fontSize: "1.1rem", fontStyle: "italic", marginBottom: "0.6rem", lineHeight: 1.3, color: "#1a1410" }}>{p.title}</div>
              <div style={{ fontSize: "0.8rem", lineHeight: 1.65, color: "#8a7d6e", flex: 1, marginBottom: "1rem" }}>{p.desc}</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.3rem", marginBottom: "0.9rem" }}>
                {p.stack.map(t => (
                  <span key={t} style={{
                    fontSize: "0.66rem", padding: "0.18rem 0.5rem",
                    border: "1px solid rgba(26,20,16,0.15)", borderRadius: 3,
                    color: "#8a7d6e", fontFamily: "monospace",
                  }}>{t}</span>
                ))}
              </div>
              <span style={{ fontSize: "0.76rem", color: "#c0522a", fontWeight: 500 }}>View on GitHub →</span>
            </a>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" style={{ padding: "6rem 5vw", background: "#f5f0e8" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "5rem", alignItems: "start" }}>
        <FadeUp>
          <div style={{ display: "flex", alignItems: "baseline", gap: "0.8rem", marginBottom: "2rem" }}>
            <span style={{ fontFamily: "'Caveat', cursive", fontSize: "0.95rem", color: "#c0522a", opacity: 0.7 }}>03</span>
            <h2 style={{ fontFamily: "'Instrument Serif', serif", fontSize: "clamp(1.8rem, 3vw, 2.6rem)", fontStyle: "italic", letterSpacing: "-0.02em" }}>A bit about me</h2>
          </div>
          <p style={{ fontSize: "0.98rem", lineHeight: 1.85, color: "#8a7d6e", marginBottom: "1.2rem" }}>
            I'm <strong style={{ color: "#1a1410", fontWeight: 500 }}>Aditi</strong> — a final-year CSE student from Paonta Sahib, currently at Shivalik College of Engineering, Dehradun.
          </p>
          <blockquote style={{
            fontFamily: "'Instrument Serif', serif", fontSize: "1.5rem",
            fontStyle: "italic", color: "#1a1410", lineHeight: 1.4,
            borderLeft: "3px solid #c0522a", paddingLeft: "1.5rem",
            margin: "2rem 0",
          }}>
            "I like figuring out how things work — then building my own version."
          </blockquote>
          <p style={{ fontSize: "0.98rem", lineHeight: 1.85, color: "#8a7d6e", marginBottom: "1.2rem" }}>
            Started with frontend, got a backend internship at <strong style={{ color: "#1a1410", fontWeight: 500 }}>Flexoryx</strong> where I built REST APIs and worked on AWS, then got really into data analysis too.
          </p>
          <p style={{ fontSize: "0.98rem", lineHeight: 1.85, color: "#8a7d6e" }}>
            Outside code — I run the <strong style={{ color: "#1a1410", fontWeight: 500 }}>Brainiacs Club</strong> (50+ members), serve as NSS Secretary, and somehow published a research paper on LLMs in my third year.
          </p>
        </FadeUp>

        <div style={{ display: "flex", flexDirection: "column" }}>
          {TIMELINE.map((t, i) => (
            <FadeUp key={i} delay={i * 80}>
              <div style={{
                padding: "1.3rem 0 1.3rem 2rem",
                borderLeft: "1.5px solid rgba(26,20,16,0.15)",
                position: "relative",
                transition: "border-color 0.2s",
              }}
                onMouseEnter={e => e.currentTarget.style.borderColor = "#c0522a"}
                onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(26,20,16,0.15)"}
              >
                <div style={{
                  position: "absolute", left: -5, top: "1.6rem",
                  width: 8, height: 8, borderRadius: "50%",
                  background: "#f5f0e8", border: "1.5px solid #8a7d6e",
                  transition: "all 0.2s",
                }} />
                <div style={{ fontFamily: "'Caveat', cursive", fontSize: "0.85rem", color: "#c0522a", marginBottom: "0.2rem" }}>{t.year}</div>
                <div style={{ fontWeight: 500, fontSize: "0.9rem", marginBottom: "0.15rem" }}>{t.title}</div>
                <div style={{ fontSize: "0.78rem", color: "#8a7d6e" }}>{t.sub}</div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" style={{ padding: "7rem 5vw", background: "#faf7f2", textAlign: "center" }}>
      <FadeUp>
        <div style={{ maxWidth: 580, margin: "0 auto" }}>
          <h2 style={{
            fontFamily: "'Instrument Serif', serif",
            fontSize: "clamp(2.2rem, 5vw, 3.8rem)",
            fontStyle: "italic", lineHeight: 1.1,
            color: "#1a1410", marginBottom: "1rem",
          }}>
            Let's build something<br /><em style={{ color: "#c0522a" }}>together?</em>
          </h2>
          <p style={{ fontSize: "0.98rem", color: "#8a7d6e", marginBottom: "2.5rem", lineHeight: 1.7 }}>
            Actively looking for frontend, full-stack, or data analyst roles. I reply fast!
          </p>
          <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "0.9rem" }}>
            {[
              { href: "mailto:aditigupta3789@gmail.com", label: "aditigupta3789@gmail.com", icon: "✉️" },
              { href: "https://www.linkedin.com/in/aditi-gupta-0a5b74284/", label: "LinkedIn", icon: "💼" },
              { href: "https://github.com/AditiGupta2412", label: "GitHub", icon: "🐙" },
              { href: "tel:+917018334067", label: "+91-7018334067", icon: "📞" },
            ].map(c => (
              <a key={c.label} href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" style={{
                display: "flex", alignItems: "center", gap: "0.5rem",
                padding: "0.8rem 1.4rem",
                border: "1.5px solid rgba(26,20,16,0.15)",
                borderRadius: 8, textDecoration: "none", color: "#1a1410",
                fontSize: "0.85rem", fontWeight: 400,
                background: "#faf7f2", transition: "all 0.2s",
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "#c0522a"; e.currentTarget.style.color = "#c0522a"; e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(192,82,42,0.1)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(26,20,16,0.15)"; e.currentTarget.style.color = "#1a1410"; e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}
              >
                <span>{c.icon}</span> {c.label}
              </a>
            ))}
          </div>
        </div>
      </FadeUp>
    </section>
  );
}

export default function App() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Epilogue:wght@300;400;500;700&family=Caveat:wght@400;600&display=swap');
        * { margin:0; padding:0; box-sizing:border-box; cursor:none; }
        html { scroll-behavior:smooth; }
        body { background:#faf7f2; overflow-x:hidden; }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        ::-webkit-scrollbar { width:3px; }
        ::-webkit-scrollbar-thumb { background:#c0522a; border-radius:2px; }
        @media(max-width:900px){
          * { cursor:auto !important; }
        }
      `}</style>
      <Cursor />
      <Nav />
      <Hero />
      <SectionDivider label="skills" />
      <Skills />
      <SectionDivider label="projects" />
      <Projects />
      <SectionDivider label="about" />
      <About />
      <Contact />
      <footer style={{
        padding: "1.8rem 5vw",
        borderTop: "1px solid rgba(26,20,16,0.1)",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        fontSize: "0.78rem", color: "#8a7d6e",
        background: "#faf7f2",
      }}>
        <span>© 2026 Aditi Gupta</span>
        <span style={{ fontFamily: "'Caveat', cursive", fontSize: "1.05rem", color: "#c0522a" }}>made with chai & curiosity</span>
        <span>Paonta Sahib, HP</span>
      </footer>
    </>
  );
}
