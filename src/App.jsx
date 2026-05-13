import { useState, useEffect, useRef } from "react";

const SKILLS = [
  { name: "Python", level: 95, cat: "Language" },
  { name: "TensorFlow", level: 88, cat: "Framework" },
  { name: "PyTorch", level: 85, cat: "Framework" },
  { name: "Scikit-learn", level: 90, cat: "ML" },
  { name: "NLP", level: 87, cat: "Domain" },
  { name: "Deep Learning", level: 84, cat: "Domain" },
  { name: "Transformers", level: 82, cat: "Architecture" },
  { name: "CNN / ResNet", level: 86, cat: "Architecture" },
  { name: "Pandas / NumPy", level: 92, cat: "Library" },
  { name: "SQL", level: 80, cat: "Language" },
  { name: "Git", level: 85, cat: "Tool" },
  { name: "Streamlit", level: 78, cat: "Tool" },
];

const TIMELINE = [
  {
    role: "AI / NLP Intern",
    company: "RETECH Solutions",
    period: "Jun – Jul 2024",
    desc: "Developed and optimized Transformer-based multilingual NLP models using TensorFlow & PyTorch. Measured translation quality improvements via BLEU and ROUGE metrics.",
    tags: ["NLP", "Transformers", "PyTorch", "TensorFlow", "BLEU/ROUGE"],
    icon: "🧠",
  },
  {
    role: "Artificial Intelligence Intern",
    company: "Zynku",
    period: "Current",
    desc: "Working as an Artificial Intelligence intern at Zynku, contributing to AI model development and applied machine learning projects.",
    tags: ["AI", "Machine Learning", "Internship"],
    icon: "🤖",
  },
  {
    role: "ML Intern",
    company: "Aadhyaa Skills & Research Centre",
    period: "Jun – Jul 2023",
    desc: "Built and fine-tuned disease prediction models using Logistic Regression, Random Forest, and SVM with feature engineering and hyperparameter tuning.",
    tags: ["Scikit-learn", "Random Forest", "SVM", "Feature Engineering"],
    icon: "⚕️",
  },
  {
    role: "B.Tech — AI & Data Science",
    company: "Hindustan University, Chennai",
    period: "Current · CGPA 8.74/10",
    desc: "Pursuing Bachelor of Technology in Artificial Intelligence and Data Science with distinction in AI, ML, and applied data science coursework.",
    tags: ["AI", "Data Science", "Research"],
    icon: "🎓",
  },
];

const PROJECTS = [
  {
    icon: "🌿",
    title: "AI-Powered Medicinal Plant Identification",
    desc: "CNN-based multi-class classification system using ResNet & EfficientNet for identifying Indian medicinal plants in real-time via a Streamlit web app.",
    tags: ["CNN", "ResNet", "EfficientNet", "Streamlit", "Python"],
    highlight: "High multi-class accuracy",
  },
  {
    icon: "🏥",
    title: "Disease Prediction System",
    desc: "End-to-end ML pipeline for disease prediction with Logistic Regression, Random Forest, and SVM. Optimized through feature engineering and hyperparameter tuning.",
    tags: ["Scikit-learn", "Random Forest", "SVM", "Python"],
    highlight: "Healthcare ML",
  },
];

const CERTS = [
  { icon: "🏆", name: "Python for Data Science", issuer: "NPTEL · IIT Madras", badge: "Elite", year: "2025" },
  { icon: "🤖", name: "Artificial Intelligence: Concepts & Techniques", issuer: "NPTEL · IISc Bangalore", badge: "", year: "2025" },
  { icon: "🧬", name: "Deep Learning", issuer: "NPTEL · IIT Ropar", badge: "", year: "2025" },
];

// Animated neural net canvas background
function NeuralCanvas() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let raf;
    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
    resize();
    window.addEventListener("resize", resize);

    const N = 38;
    const nodes = Array.from({ length: N }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 2 + 1,
      pulse: Math.random() * Math.PI * 2,
    }));

    let t = 0;
    const draw = () => {
      t += 0.012;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      nodes.forEach(n => {
        n.x += n.vx; n.y += n.vy; n.pulse += 0.02;
        if (n.x < 0 || n.x > canvas.width) n.vx *= -1;
        if (n.y < 0 || n.y > canvas.height) n.vy *= -1;
      });
      // edges
      for (let i = 0; i < N; i++) {
        for (let j = i + 1; j < N; j++) {
          const dx = nodes[i].x - nodes[j].x, dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130) {
            const alpha = (1 - dist / 130) * 0.22;
            ctx.beginPath();
            ctx.strokeStyle = `rgba(99,102,241,${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }
      // nodes
      nodes.forEach(n => {
        const glow = (Math.sin(n.pulse) + 1) / 2;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r + glow, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(99,102,241,${0.4 + glow * 0.5})`;
        ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }} />;
}

function SkillBar({ skill, i }) {
  const [w, setW] = useState(0);
  useEffect(() => { const t = setTimeout(() => setW(skill.level), 300 + i * 60); return () => clearTimeout(t); }, [skill.level, i]);
  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
        <span style={{ fontSize: 13, fontWeight: 600, color: "#e2e8f0", fontFamily: "'Space Mono', monospace" }}>{skill.name}</span>
        <span style={{ fontSize: 11, color: "#6366f1", fontFamily: "'Space Mono', monospace" }}>{skill.level}%</span>
      </div>
      <div style={{ height: 5, background: "#1e293b", borderRadius: 99, overflow: "hidden" }}>
        <div style={{
          height: "100%", borderRadius: 99,
          background: "linear-gradient(90deg, #6366f1, #22d3ee)",
          width: `${w}%`, transition: "width 1s cubic-bezier(.4,0,.2,1)",
          boxShadow: "0 0 8px rgba(99,102,241,0.6)"
        }} />
      </div>
    </div>
  );
}

export default function Portfolio() {
  const [active, setActive] = useState("hero");
  const [typing, setTyping] = useState("");
  const titles = ["AI Engineer", "NLP Specialist", "Deep Learning Dev", "ML Practitioner"];
  const [ti, setTi] = useState(0);

  useEffect(() => {
    let idx = 0, deleting = false, frame;
    const tick = () => {
      const full = titles[ti];
      if (!deleting) {
        setTyping(full.slice(0, idx + 1));
        idx++;
        if (idx === full.length) { deleting = true; frame = setTimeout(tick, 1800); return; }
      } else {
        setTyping(full.slice(0, idx - 1));
        idx--;
        if (idx === 0) { deleting = false; setTi(t => (t + 1) % titles.length); frame = setTimeout(tick, 400); return; }
      }
      frame = setTimeout(tick, deleting ? 55 : 85);
    };
    frame = setTimeout(tick, 500);
    return () => clearTimeout(frame);
  }, [ti]);

  const navItems = ["About", "Skills", "Experience", "Projects", "Certifications", "Contact"];

  const s = {
    root: { fontFamily: "'Syne', 'Space Mono', monospace", background: "#060912", color: "#e2e8f0", minHeight: "100vh", position: "relative" },
    nav: {
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      display: "flex", justifyContent: "space-between", alignItems: "center",
      padding: "0 40px", height: 60,
      background: "rgba(6,9,18,0.85)", backdropFilter: "blur(14px)",
      borderBottom: "1px solid rgba(99,102,241,0.15)",
    },
    logo: { fontFamily: "'Space Mono', monospace", fontSize: 14, color: "#22d3ee", letterSpacing: 3, fontWeight: 700 },
    navLinks: { display: "flex", gap: 32, listStyle: "none" },
    navLink: { fontSize: 12, color: "#64748b", textDecoration: "none", letterSpacing: 2, textTransform: "uppercase", transition: "color .2s", cursor: "pointer" },
    hero: {
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      textAlign: "center", padding: "80px 24px 40px", position: "relative", overflow: "hidden",
    },
    heroInner: { position: "relative", zIndex: 2, maxWidth: 700 },
    badge: {
      display: "inline-flex", alignItems: "center", gap: 8,
      background: "rgba(99,102,241,0.1)", border: "1px solid rgba(99,102,241,0.3)",
      color: "#a5b4fc", padding: "6px 18px", borderRadius: 999, fontSize: 11,
      letterSpacing: 3, textTransform: "uppercase", marginBottom: 28, fontFamily: "'Space Mono', monospace",
    },
    h1: {
      fontSize: "clamp(2.8rem,6vw,5rem)", fontWeight: 900, lineHeight: 1.05,
      marginBottom: 12, color: "#fff", letterSpacing: -1,
    },
    typeRow: { fontSize: "clamp(1.1rem,2.5vw,1.5rem)", marginBottom: 24, height: 40, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 },
    typeLabel: { color: "#64748b", fontFamily: "'Space Mono', monospace", fontSize: 13 },
    typedText: { color: "#22d3ee", fontFamily: "'Space Mono', monospace", fontWeight: 700, fontSize: "clamp(1rem,2vw,1.3rem)" },
    cursor: { color: "#6366f1", animation: "blink 1s step-end infinite" },
    heroSub: { color: "#64748b", fontSize: 15, maxWidth: 500, margin: "0 auto 36px", lineHeight: 1.8 },
    ctaRow: { display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" },
    btnPrimary: {
      padding: "12px 32px", background: "linear-gradient(135deg,#6366f1,#4f46e5)", color: "#fff",
      border: "none", borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: "pointer",
      letterSpacing: 1, textTransform: "uppercase", fontFamily: "'Space Mono', monospace",
      boxShadow: "0 0 24px rgba(99,102,241,0.4)", transition: "all .2s",
    },
    btnOutline: {
      padding: "12px 32px", background: "transparent", color: "#94a3b8",
      border: "1px solid rgba(99,102,241,0.3)", borderRadius: 8, fontSize: 13, fontWeight: 700,
      cursor: "pointer", letterSpacing: 1, textTransform: "uppercase", fontFamily: "'Space Mono', monospace", transition: "all .2s",
    },
    section: { maxWidth: 900, margin: "0 auto", padding: "80px 24px" },
    sectionLabel: { fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 4, textTransform: "uppercase", color: "#6366f1", marginBottom: 8 },
    sectionTitle: { fontSize: "clamp(1.8rem,3vw,2.6rem)", fontWeight: 900, marginBottom: 8, color: "#f1f5f9", letterSpacing: -1 },
    divider: { width: 40, height: 2, background: "linear-gradient(90deg,#6366f1,#22d3ee)", borderRadius: 99, marginBottom: 48, boxShadow: "0 0 10px rgba(99,102,241,0.5)" },
    grid2: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 },
    card: {
      background: "rgba(17,24,39,0.7)", border: "1px solid rgba(99,102,241,0.12)",
      borderRadius: 16, padding: 28, backdropFilter: "blur(8px)",
      transition: "border-color .25s, transform .25s",
    },
    tag: {
      display: "inline-block", fontSize: 10, padding: "3px 10px", borderRadius: 999,
      background: "rgba(99,102,241,0.12)", color: "#a5b4fc", border: "1px solid rgba(99,102,241,0.2)",
      fontFamily: "'Space Mono', monospace", marginRight: 6, marginTop: 4,
    },
    statGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 },
    statCard: {
      background: "rgba(17,24,39,0.8)", border: "1px solid rgba(34,211,238,0.15)",
      borderRadius: 12, padding: "24px 16px", textAlign: "center",
    },
    statNum: { fontSize: "2.2rem", fontWeight: 900, color: "#22d3ee", fontFamily: "'Space Mono', monospace", lineHeight: 1 },
    statLbl: { fontSize: 11, color: "#64748b", marginTop: 6, letterSpacing: 2, textTransform: "uppercase" },
    tlItem: { display: "flex", gap: 20, marginBottom: 32 },
    tlLine: { display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0 },
    tlDot: { width: 44, height: 44, borderRadius: "50%", background: "rgba(99,102,241,0.15)", border: "1px solid rgba(99,102,241,0.35)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 },
    tlVert: { width: 1, flex: 1, background: "linear-gradient(180deg,rgba(99,102,241,0.3),transparent)", margin: "4px 0" },
    contactBox: {
      background: "linear-gradient(135deg, rgba(99,102,241,0.08), rgba(34,211,238,0.05))",
      border: "1px solid rgba(99,102,241,0.2)", borderRadius: 20, padding: "56px 40px", textAlign: "center",
    },
  };

  return (
    <div style={s.root}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Syne:wght@700;800;900&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }
        @keyframes glow { 0%,100%{box-shadow:0 0 20px rgba(99,102,241,0.3)} 50%{box-shadow:0 0 40px rgba(99,102,241,0.6)} }
        .card-hover:hover { border-color: rgba(99,102,241,0.5) !important; transform: translateY(-4px) !important; }
        .nav-link-hover:hover { color: #22d3ee !important; }
        .btn-primary-hover:hover { transform: translateY(-2px); box-shadow: 0 0 36px rgba(99,102,241,0.6) !important; }
        .scroll-section { animation: fadeUp .6s ease both; }
        ::-webkit-scrollbar { width: 6px; } ::-webkit-scrollbar-track { background: #060912; } ::-webkit-scrollbar-thumb { background: #1e293b; border-radius: 99px; }
      `}</style>

      {/* NAV */}
      <nav style={s.nav}>
        <div style={s.logo}>NSE.AI</div>
        <ul style={s.navLinks}>
          {navItems.map(n => (
            <li key={n}><a href={`#${n.toLowerCase()}`} className="nav-link-hover" style={s.navLink}>{n}</a></li>
          ))}
        </ul>
      </nav>

      {/* HERO */}
      <section style={s.hero}>
        <NeuralCanvas />
        {/* radial glow */}
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 55% 45% at 50% 45%, rgba(99,102,241,0.1), transparent)", pointerEvents: "none" }} />
        <div style={s.heroInner}>
          <div style={s.badge}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#22d3ee", display: "inline-block", boxShadow: "0 0 8px #22d3ee", animation: "glow 2s ease-in-out infinite" }} />
            Available for Opportunities
          </div>
          <h1 style={s.h1}>Nishanth S E</h1>
          <div style={s.typeRow}>
            <span style={s.typeLabel}>//</span>
            <span style={s.typedText}>{typing}<span style={s.cursor}>|</span></span>
          </div>
          <p style={s.heroSub}>AI & Data Science undergraduate building intelligent systems with NLP, Deep Learning, and Machine Learning. Based in Chennai, India.</p>
          <div style={s.ctaRow}>
            <button className="btn-primary-hover" style={s.btnPrimary} onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}>View Projects</button>
            <button style={s.btnOutline} onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}>Get In Touch</button>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" style={s.section} className="scroll-section">
        <div style={s.sectionLabel}>01 — Who I Am</div>
        <div style={s.sectionTitle}>About Me</div>
        <div style={s.divider} />
        <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 40, alignItems: "start" }}>
          <div>
            <p style={{ color: "#94a3b8", lineHeight: 1.85, marginBottom: 16, fontSize: 14 }}>
              I'm an <span style={{ color: "#e2e8f0", fontWeight: 700 }}>AI & Data Science undergraduate</span> at Hindustan University, Chennai — passionate about building systems that think, learn, and solve real problems.
            </p>
            <p style={{ color: "#94a3b8", lineHeight: 1.85, marginBottom: 16, fontSize: 14 }}>
              My work spans <span style={{ color: "#22d3ee" }}>Natural Language Processing</span>, <span style={{ color: "#22d3ee" }}>Deep Learning</span>, and <span style={{ color: "#22d3ee" }}>Machine Learning</span> — from Transformer-based multilingual translation to CNN plant identification systems.
            </p>
            <p style={{ color: "#94a3b8", lineHeight: 1.85, fontSize: 14 }}>
              Earned <span style={{ color: "#a5b4fc", fontWeight: 700 }}>3 NPTEL certifications</span> from IIT Madras, IISc Bangalore, and IIT Ropar in 2025. Consistently maintaining <span style={{ color: "#a5b4fc", fontWeight: 700 }}>8.74 CGPA</span>.
            </p>
          </div>
          <div style={s.statGrid}>
            {[["2+","Internships"],["8.74","CGPA / 10"],["3","NPTEL Certs"],["2+","AI Projects"]].map(([n, l]) => (
              <div key={l} style={s.statCard}>
                <div style={s.statNum}>{n}</div>
                <div style={s.statLbl}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" style={{ ...s.section, paddingTop: 0 }} className="scroll-section">
        <div style={s.sectionLabel}>02 — Capabilities</div>
        <div style={s.sectionTitle}>Technical Skills</div>
        <div style={s.divider} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {SKILLS.map((sk, i) => <SkillBar key={sk.name} skill={sk} i={i} />)}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" style={{ ...s.section, paddingTop: 0 }} className="scroll-section">
        <div style={s.sectionLabel}>03 — Journey</div>
        <div style={s.sectionTitle}>Experience</div>
        <div style={s.divider} />
        {TIMELINE.map((item, i) => (
          <div key={i} style={s.tlItem}>
            <div style={s.tlLine}>
              <div style={s.tlDot}>{item.icon}</div>
              {i < TIMELINE.length - 1 && <div style={s.tlVert} />}
            </div>
            <div className="card-hover" style={{ ...s.card, flex: 1, marginBottom: 0 }}>
              <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8, marginBottom: 8 }}>
                <div>
                  <div style={{ fontWeight: 800, fontSize: 15, color: "#f1f5f9", marginBottom: 2 }}>{item.role}</div>
                  <div style={{ color: "#22d3ee", fontSize: 12, fontFamily: "'Space Mono', monospace" }}>{item.company}</div>
                </div>
                <span style={{ ...s.tag, alignSelf: "flex-start", color: "#94a3b8", background: "rgba(30,41,59,0.8)" }}>{item.period}</span>
              </div>
              <p style={{ color: "#64748b", fontSize: 13, lineHeight: 1.75, marginBottom: 12 }}>{item.desc}</p>
              <div>{item.tags.map(t => <span key={t} style={s.tag}>{t}</span>)}</div>
            </div>
          </div>
        ))}
      </section>

      {/* PROJECTS */}
      <section id="projects" style={{ ...s.section, paddingTop: 0 }} className="scroll-section">
        <div style={s.sectionLabel}>04 — Built Things</div>
        <div style={s.sectionTitle}>Projects</div>
        <div style={s.divider} />
        <div style={s.grid2}>
          {PROJECTS.map((p, i) => (
            <div key={i} className="card-hover" style={s.card}>
              <div style={{ fontSize: 36, marginBottom: 16 }}>{p.icon}</div>
              <div style={{ display: "inline-block", fontSize: 9, padding: "3px 10px", borderRadius: 999, background: "rgba(34,211,238,0.1)", color: "#22d3ee", border: "1px solid rgba(34,211,238,0.2)", fontFamily: "'Space Mono', monospace", letterSpacing: 1, marginBottom: 10 }}>{p.highlight}</div>
              <h3 style={{ fontSize: 15, fontWeight: 800, color: "#f1f5f9", marginBottom: 10, lineHeight: 1.4 }}>{p.title}</h3>
              <p style={{ color: "#64748b", fontSize: 13, lineHeight: 1.75, marginBottom: 16 }}>{p.desc}</p>
              <div>{p.tags.map(t => <span key={t} style={s.tag}>{t}</span>)}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CERTS */}
      <section id="certifications" style={{ ...s.section, paddingTop: 0 }} className="scroll-section">
        <div style={s.sectionLabel}>05 — Credentials</div>
        <div style={s.sectionTitle}>Certifications</div>
        <div style={s.divider} />
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {CERTS.map((c, i) => (
            <div key={i} className="card-hover" style={{ ...s.card, display: "flex", alignItems: "center", gap: 20, padding: "20px 24px" }}>
              <span style={{ fontSize: 32 }}>{c.icon}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 800, fontSize: 14, color: "#f1f5f9", marginBottom: 4 }}>{c.name}</div>
                <div style={{ color: "#22d3ee", fontSize: 12, fontFamily: "'Space Mono', monospace" }}>{c.issuer}</div>
              </div>
              {c.badge && <span style={{ ...s.tag, background: "rgba(34,197,94,0.1)", color: "#4ade80", border: "1px solid rgba(34,197,94,0.25)" }}>{c.badge}</span>}
              <span style={{ ...s.tag }}>{c.year}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ ...s.section, paddingTop: 0 }} className="scroll-section">
        <div style={s.sectionLabel}>06 — Let's Connect</div>
        <div style={s.sectionTitle}>Contact</div>
        <div style={s.divider} />
        <div style={s.contactBox}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>🚀</div>
          <h3 style={{ fontSize: "1.6rem", fontWeight: 900, color: "#f1f5f9", marginBottom: 12 }}>Open to AI Engineering Roles</h3>
          <p style={{ color: "#64748b", maxWidth: 440, margin: "0 auto 36px", fontSize: 14, lineHeight: 1.8 }}>Looking for opportunities in AI Engineering, ML research, and NLP projects. Let's build something intelligent.</p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            {[
              { icon: "✉️", label: "nishanthofficial11@gmail.com", href: "mailto:nishanthofficial11@gmail.com" },
              { icon: "📞", label: "+91-9677904627", href: "tel:+919677904627" },
              { icon: "💼", label: "LinkedIn", href: "https://linkedin.com/in/nishanth-s-e-7b4024283" },
            ].map(l => (
              <a key={l.label} href={l.href} target="_blank" rel="noreferrer" style={{
                display: "flex", alignItems: "center", gap: 8,
                background: "rgba(17,24,39,0.9)", border: "1px solid rgba(99,102,241,0.2)",
                borderRadius: 8, padding: "10px 20px", textDecoration: "none", color: "#94a3b8",
                fontSize: 13, fontFamily: "'Space Mono', monospace", transition: "all .2s",
              }}
              onMouseOver={e => { e.currentTarget.style.borderColor = "rgba(99,102,241,0.6)"; e.currentTarget.style.color = "#a5b4fc"; }}
              onMouseOut={e => { e.currentTarget.style.borderColor = "rgba(99,102,241,0.2)"; e.currentTarget.style.color = "#94a3b8"; }}
              >{l.icon} {l.label}</a>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ textAlign: "center", padding: "24px", borderTop: "1px solid rgba(99,102,241,0.1)", color: "#1e293b", fontSize: 12, fontFamily: "'Space Mono', monospace" }}>
        <span style={{ color: "#334155" }}>Nishanth S E · AI Engineer · Chennai, India · {new Date().getFullYear()}</span>
      </footer>
    </div>
  );
}
