import { useEffect, useRef, useState } from "react";
import { profile, skills, projects, education, certifications } from "./data";

const Section = ({ id, title, eyebrow, children }) => (
  <section id={id} className="section">
    {eyebrow && <span className="eyebrow">{eyebrow}</span>}
    <h2>{title}</h2>
    {children}
  </section>
);

/* Fades and slides an element in when it scrolls into view */
function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${shown ? "in" : ""} ${className}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

const skillIcons = {
  Languages: "💻",
  Web: "🌐",
  "ML & Data": "📊",
  "Hardware / IoT": "🔌",
  DevOps: "🐳",
  Tools: "🛠️",
};

function Projects() {
  const categories = ["All", ...new Set(projects.map((p) => p.category))];
  const [active, setActive] = useState("All");
  const shown = projects.filter((p) => active === "All" || p.category === active);

  return (
    <Section id="projects" title="Projects" eyebrow="03 · What I've built">
      <div className="filters">
        {categories.map((c) => (
          <button
            key={c}
            className={c === active ? "chip active" : "chip"}
            onClick={() => setActive(c)}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="grid">
        {shown.map((p) => (
          <article key={p.title} className="card">
            {p.image && (
              <img
                src={p.image}
                alt={`Screenshot of ${p.title}`}
                loading="lazy"
                onError={(e) => (e.currentTarget.style.display = "none")}
              />
            )}
            <div className="card-body">
              <h3>{p.title}</h3>
              <p>{p.summary}</p>
              <p className="muted">{p.role}</p>
              <div className="tags">
                {p.stack.map((s) => (
                  <span key={s} className="tag">{s}</span>
                ))}
              </div>
              <div className="links">
                {p.demo && <a href={p.demo} target="_blank" rel="noreferrer">Live demo →</a>}
                {p.repo && <a href={p.repo} target="_blank" rel="noreferrer">GitHub →</a>}
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

export default function App() {
  return (
    <>
      <header className="nav">
        <a href="#top" className="brand">{profile.name}</a>
        <nav>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#certifications">Certifications</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      {/* LANDING: full-width photo on the left, greeting on the right */}
      <section id="top" className="landing">
        <div className="landing-photo">
          <img src={profile.photo} alt={`Portrait of ${profile.name}`} />
        </div>
        <div className="landing-text">
          <h1>
            Hi, I'm
            <br />
            {profile.name}!
          </h1>
          <p className="landing-sub">
            {profile.title}
            <br />
            Majored in {education[0].major}
          </p>
          <a href="#about" className="pill">Discover more</a>
        </div>
      </section>

      <main>
        <Section id="about" title="About me" eyebrow="01 · Who I am">
          <div className="about-grid">
            <Reveal className="about-text">
              <p className="lead">{profile.about[0]}</p>
              {profile.about.slice(1).map((t, i) => <p key={i}>{t}</p>)}
              <div className="buttons">
                <a className="btn primary" href={profile.cv} download>Download CV</a>
                <a className="btn" href="#projects">View Projects</a>
              </div>
            </Reveal>

            <Reveal className="facts" delay={120}>
              {[
                { icon: "🎓", label: "Degree", value: education[0].title },
                { icon: "⚙️", label: "Major", value: education[0].major },
                { icon: "📍", label: "Based in", value: profile.location },
                { icon: "🚀", label: "Open to", value: "Graduate roles · Internships · Freelance" },
              ].map((f) => (
                <div key={f.label} className="fact">
                  <span className="fact-icon">{f.icon}</span>
                  <div>
                    <p className="fact-label">{f.label}</p>
                    <p className="fact-value">{f.value}</p>
                  </div>
                </div>
              ))}
            </Reveal>
          </div>

          <Reveal className="focus" delay={200}>
            <p className="focus-title">Focus areas</p>
            <div className="tags">
              {profile.subtitle.split(",").map((a) => (
                <span key={a} className="tag big">{a.trim()}</span>
              ))}
            </div>
          </Reveal>
        </Section>

        <Section id="skills" title="Skills" eyebrow="02 · What I work with">
          <div className="skills">
            {Object.entries(skills).map(([group, items], i) => (
              <Reveal key={group} className="skill-card" delay={i * 80}>
                <div className="skill-head">
                  <span className="skill-icon">{skillIcons[group] || "✨"}</span>
                  <h3>{group}</h3>
                </div>
                <div className="tags">
                  {items.map((s) => <span key={s} className="tag">{s}</span>)}
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        <Projects />

        <Section id="education" title="Education" eyebrow="04 · Where I studied">
          {education.map((e) => (
            <div key={e.title} className="edu">
              <h3>{e.title}</h3>
              {e.major && <p><strong>Major:</strong> {e.major}</p>}
              <p>{e.place} · <span className="muted">{e.period}</span></p>
              <p className="muted">{e.note}</p>
            </div>
          ))}
        </Section>

        {certifications.length > 0 && (
          <Section id="certifications" title="Certifications" eyebrow="05 · What I've earned">
            <div className="certs">
              {certifications.map((c, i) => (
                <Reveal key={c.title + i} className="cert-card" delay={i * 80}>
                  <span className="cert-icon">{c.icon || "🏅"}</span>
                  <div className="cert-body">
                    <h3>{c.title}</h3>
                    <p className="muted">
                      {c.issuer}
                      {c.date && ` · ${c.date}`}
                    </p>
                    {c.url && (
                      <a href={c.url} target="_blank" rel="noreferrer">View credential →</a>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          </Section>
        )}

        <Section id="contact" title="Get in touch" eyebrow="06 · Let's talk">
          <p>I'm open to opportunities. The best way to reach me is by email.</p>
          <div className="buttons">
            <a className="btn primary" href={`mailto:${profile.email}`}>Email me</a>
            <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="btn" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          </div>
        </Section>
      </main>

      <footer className="footer">
        © {new Date().getFullYear()} {profile.name} ·{" "}
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
      </footer>
    </>
  );
}