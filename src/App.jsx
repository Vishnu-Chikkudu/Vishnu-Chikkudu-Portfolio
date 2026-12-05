import { useEffect, useRef, useState } from "react";
import { profile, links, skills, education, projects, roles } from "./data";
import Icon from "./Icons.jsx";
import { logos } from "./logos";

const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

function useTyped(words) {
  const [text, setText] = useState(words[0]);
  useEffect(() => {
    if (reduced()) return;
    let w = 0, i = words[0].length, del = true, id;
    const tick = () => {
      const word = words[w];
      i += del ? -1 : 1;
      setText(word.slice(0, i));
      let d = del ? 35 : 70;
      if (!del && i === word.length) { del = true; d = 1600; }
      else if (del && i === 0) { del = false; w = (w + 1) % words.length; d = 300; }
      id = setTimeout(tick, d);
    };
    id = setTimeout(tick, 1800);
    return () => clearTimeout(id);
  }, []);
  return text;
}

function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add("in"); io.disconnect(); }
    }, { threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

function Section({ id, title, icon, children }) {
  const ref = useReveal();
  return (
    <section id={id} className="section reveal" ref={ref} aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`}><span className="h-icon"><Icon name={icon} size={22} /></span>{title}</h2>
      {children}
    </section>
  );
}

const sections = ["About", "Skills", "Education", "Projects", "Contact"];
const navItems = [
  { label: "Home", href: "#top", id: "top" },
  ...sections.map((s) => ({ label: s, href: `#${s.toLowerCase()}`, id: s.toLowerCase() })),
  { label: "Resume", href: links.resume, resume: true },
];

function Navbar({ active }) {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState(document.documentElement.dataset.theme || "light");
  const toggle = (e) => {
    const next = theme === "dark" ? "light" : "dark";
    const apply = () => { document.documentElement.dataset.theme = next; };
    try { localStorage.setItem("theme", next); } catch (err) {}
    setTheme(next);
    if (!document.startViewTransition || reduced()) { apply(); return; }
    const r = e.currentTarget.getBoundingClientRect();
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    const end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document.startViewTransition(apply).ready.then(() =>
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${end}px at ${x}px ${y}px)`] },
        { duration: 650, easing: "ease-in-out", pseudoElement: "::view-transition-new(root)" }
      )
    );
  };
  return (
    <header className="nav">
      <a href="#top" className="logo" aria-label="Home">VC</a>
      <nav aria-label="Main">
        <ul className={open ? "open" : ""}>
          {navItems.map((n) => (
            <li key={n.label}>
              {n.resume ? (
                <a className="nav-resume" href={n.href} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>{n.label}</a>
              ) : (
                <a href={n.href} aria-current={active === n.id ? "true" : undefined} onClick={() => setOpen(false)}>{n.label}</a>
              )}
            </li>
          ))}
        </ul>
      </nav>
      <div className="nav-actions">
        <button className="icon-btn" onClick={toggle} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}>
          <Icon name={theme === "dark" ? "sun" : "moon"} />
        </button>
        <button className="icon-btn burger" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">
          <Icon name={open ? "close" : "menu"} />
        </button>
      </div>
    </header>
  );
}

const Letters = ({ text, start = 0 }) =>
  [...text].map((ch, i) => <span key={i} className="ltr" style={{ "--i": start + i }} aria-hidden="true">{ch}</span>);

function Hero() {
  const typed = useTyped(roles);
  const stats = [
    { icon: "cap", big: "B.Tech", small: "AI & ML, 2026" },
    { icon: "spark", big: profile.cgpa, small: "Aggregate CGPA" },
    { icon: "code", big: projects.length, small: "Live projects" },
  ];
  return (
    <section id="top" className="hero">
      <div className="hero-text">
        <p className="status"><span className="dot" />Open to full-time roles</p>
        <h1 aria-label="Vishnu Chikkudu"><span><Letters text="Vishnu" /></span><span><Letters text="Chikkudu" start={6} /></span></h1>
        <p className="typed">I'm {typed}<span className="caret" aria-hidden="true" /></p>
        <p className="hero-intro">{profile.intro}</p>
        <div className="cta">
          <a className="btn primary" href={links.resume} target="_blank" rel="noreferrer"><Icon name="eye" size={18} />View resume</a>
          <a className="btn" href={links.resume} download><Icon name="download" size={18} />Download resume</a>
        </div>
        <ul className="socials" aria-label="Social links">
          <li><a href={links.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Icon name="github" /></a></li>
          <li><a href={links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icon name="linkedin" /></a></li>
          <li><a href={links.gmail} target="_blank" rel="noreferrer" aria-label="Email"><Icon name="mail" /></a></li>
        </ul>
      </div>
      <div className="hero-side">
        <div className="avatar">
          <img src="/profile.jpg" alt="Portrait of Vishnu Chikkudu in a black blazer and white shirt" width="240" height="240" />
        </div>
      <ul className="stats" aria-label="At a glance">
        {stats.map((s, i) => (
          <li key={s.small} style={{ "--i": i }}>
            <span className="stat-icon"><Icon name={s.icon} /></span>
            <strong>{s.big}</strong>
            <span>{s.small}</span>
          </li>
        ))}
      </ul>
      </div>
    </section>
  );
}

function About() {
  const ed = education[1];
  return (
    <Section id="about" title="About" icon="spark">
      <div className="two-col">
        <p className="lead">{profile.summary}</p>
        <div className="card edu c-blue">
          <span className="stat-icon"><Icon name="cap" /></span>
          <h3>{ed.title}</h3>
          <p>{ed.org}</p>
          <p>{ed.period} · {ed.detail}</p>
        </div>
      </div>
    </Section>
  );
}

function SkillLogo({ name }) {
  const l = logos[name];
  if (!l) return null;
  if (l.icon) return <Icon name={l.icon} size={16} color={l.color} />;
  return (
    <svg className="brand-logo" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={l.path} fill={l.fill} />
    </svg>
  );
}

const skillIcons = { Languages: "code", Frontend: "layout", "Backend & Database": "server", Tools: "terminal" };
const skillColor = { Languages: "c-teal", Frontend: "c-blue", "Backend & Database": "c-indigo", Tools: "c-amber" };

function Skills() {
  return (
    <Section id="skills" title="Skills" icon="code">
      <div className="skill-grid">
        {Object.entries(skills).map(([group, items], i) => (
          <div key={group} className={`card skill stagger ${skillColor[group] || "c-teal"}`} style={{ "--i": i }}>
            <span className="stat-icon"><Icon name={skillIcons[group] || "code"} /></span>
            <h3>{group}</h3>
            <ul className="chips">{items.map((s) => <li key={s}><SkillLogo name={s} />{s}</li>)}</ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

const eduColor = ["c-teal", "c-blue"];

function Education() {
  return (
    <Section id="education" title="Education" icon="cap">
      <ol className="timeline">
        {education.map((e, i) => (
          <li key={e.title} className={`stagger ${eduColor[i % eduColor.length]}`} style={{ "--i": i }}>
            <span className="node" style={{ "--i": i }}><Icon name="cap" size={16} /></span>
            <div className="card">
              <h3>{e.title}</h3>
              <p className="muted">{e.org} · {e.period}</p>
              <p className="edu-detail">{e.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

function Project({ p, i, swap }) {
  const spot = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };
  return (
    <article className={`card project stagger${swap ? " swap" : ""}`} style={{ "--i": i }} onMouseMove={spot}>
      <div className="thumb">
        {p.image ? <img src={p.image} alt={p.alt || p.title} loading="lazy" /> : <span aria-hidden="true">{p.title.split(" ").map((w) => w[0]).join("")}</span>}
      </div>
      <h3>{p.title}</h3>
      <p>{p.description}</p>
      <ul className="chips small">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
      <div className="cta">
        <a className="btn sm primary" href={p.live} target="_blank" rel="noreferrer">Live demo <Icon name="external" size={16} /></a>
        <a className="btn sm" href={p.github} target="_blank" rel="noreferrer"><Icon name="github" size={16} />Code</a>
      </div>
    </article>
  );
}

function Projects() {
  const tags = ["All", ...new Set(projects.flatMap((p) => p.tags))];
  const [tag, setTag] = useState("All");
  const [swap, setSwap] = useState(false);
  const [more, setMore] = useState(false);
  const shown = projects.filter((p) => tag === "All" || p.tags.includes(tag));
  return (
    <Section id="projects" title="Projects" icon="layout">
      <div className="filters" role="group" aria-label="Filter projects by technology">
        {tags.map((t) => (
          <button key={t} className={t === tag ? "on" : ""} aria-pressed={t === tag} onClick={() => { setTag(t); setSwap(true); }}>{t}</button>
        ))}
      </div>
      <div className="project-list">{shown.map((p, i) => <Project key={tag + p.title} p={p} i={i} swap={swap} />)}</div>
      <div className="more">
        <button className="btn" aria-expanded={more} aria-controls="more-projects" onClick={() => setMore(!more)}>
          {more ? "Show less" : "View more projects"} <Icon name={more ? "up" : "down"} size={18} />
        </button>
        <div id="more-projects" className={`more-note${more ? " open" : ""}`} role="status">
          <div>
            <div className="card more-card c-indigo">
              <span className="stat-icon"><Icon name="spark" /></span>
              <h3>More projects are on the way</h3>
              <p>I'm working on new projects and I'll add them here as soon as they're ready. Until then, you can browse my code on GitHub.</p>
              <a className="btn sm" href={links.github} target="_blank" rel="noreferrer"><Icon name="github" size={16} />Visit my GitHub</a>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}


const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function Calendar({ days }) {
  const scroller = useRef(null);
  const lead = new Date(days[0].date + "T00:00:00Z").getUTCDay();
  const cells = [...Array(lead).fill(null), ...days];
  const weeks = Math.ceil(cells.length / 7);
  const labels = [];
  let last = -1;
  for (let w = 0; w < weeks; w++) {
    const d = cells.slice(w * 7, w * 7 + 7).find(Boolean);
    if (!d) continue;
    const m = new Date(d.date + "T00:00:00Z").getUTCMonth();
    if (m !== last) { labels.push({ w, name: MONTHS[m] }); last = m; }
  }
  useEffect(() => { const el = scroller.current; if (el) el.scrollLeft = el.scrollWidth; }, [days]);
  return (
    <div className="cal-scroll" ref={scroller}>
      <div className="cal" style={{ "--weeks": weeks }}>
        <div className="cal-months" aria-hidden="true">
          {labels.map((l) => <span key={l.w} style={{ gridColumn: l.w + 1 }}>{l.name}</span>)}
        </div>
        <div className="cal-grid" role="img" aria-label="GitHub contribution calendar for the last year">
          {cells.map((c, i) => c ? (
            <span key={i} className={`cell l${c.level}`} style={{ "--w": Math.floor(i / 7) }}
              title={`${c.count} contribution${c.count === 1 ? "" : "s"} on ${new Date(c.date + "T00:00:00Z").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })}`} />
          ) : <span key={i} className="cell empty" />)}
        </div>
      </div>
    </div>
  );
}

function GitHubActivity() {
  const [data, setData] = useState({ status: "loading" });
  useEffect(() => {
    let off = false;
    const u = links.githubUser;
    const key = `gh-${u}`;
    try {
      const hit = JSON.parse(sessionStorage.getItem(key) || "null");
      if (hit && Date.now() - hit.t < 3600e3) { setData({ status: "done", ...hit.d }); return; }
    } catch (e) {}
    const get = (url) => fetch(url).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); });
    Promise.allSettled([
      get(`https://api.github.com/users/${u}`),
      get(`https://api.github.com/users/${u}/repos?per_page=100`),
      get(`https://github-contributions-api.jogruber.de/v4/${u}?y=last`),
    ]).then(([p, r, c]) => {
      if (off) return;
      const d = { profile: p.value, repos: r.value, cal: c.value };
      if (!d.profile && !d.repos && !d.cal) { setData({ status: "error" }); return; }
      try { sessionStorage.setItem(key, JSON.stringify({ t: Date.now(), d })); } catch (e) {}
      setData({ status: "done", ...d });
    });
    return () => { off = true; };
  }, []);

  const { status, profile: p, repos, cal } = data;
  const days = cal && cal.contributions;
  const stats = [];
  if (p) stats.push({ icon: "repo", n: p.public_repos, label: "Repositories", c: "c-teal" });
  if (repos) stats.push({ icon: "star", n: repos.reduce((s, r) => s + r.stargazers_count, 0), label: "Stars earned", c: "c-amber" });
  if (days) stats.push({ icon: "pulse", n: days.reduce((s, d) => s + d.count, 0), label: "Contributions, last year", c: "c-blue" });
  if (p) stats.push({ icon: "users", n: p.followers, label: "Followers", c: "c-indigo" });

  return (
    <Section id="github" title="GitHub activity" icon="github">
      {status === "loading" && <p className="muted" role="status">Loading GitHub activity...</p>}
      {status === "error" && (
        <p className="muted">GitHub activity can't be loaded right now. <a href={links.github} target="_blank" rel="noreferrer">View my profile on GitHub</a>.</p>
      )}
      {status === "done" && (
        <>
          {stats.length > 0 && (
            <div className="gh-stats">
              {stats.map((s, i) => (
                <div key={s.label} className={`card skill gh-stat ${s.c}`} style={{ "--i": i }}>
                  <span className="stat-icon"><Icon name={s.icon} /></span>
                  <strong>{s.n.toLocaleString("en-US")}</strong>
                  <span className="gh-label">{s.label}</span>
                </div>
              ))}
            </div>
          )}
          {days && days.length > 0 && (
            <div className="card cal-card">
              <Calendar days={days} />
              <div className="cal-foot">
                <a href={links.github} target="_blank" rel="noreferrer">@{links.githubUser} on GitHub</a>
                <span className="legend" aria-hidden="true">Less <i className="cell l0" /><i className="cell l1" /><i className="cell l2" /><i className="cell l3" /><i className="cell l4" /> More</span>
              </div>
            </div>
          )}
        </>
      )}
    </Section>
  );
}

function Contact() {
  const [status, setStatus] = useState("idle");
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(links.email); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch (e) {}
  };
  const submit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch(links.formEndpoint, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(e.target) });
      if (!res.ok) throw new Error();
      e.target.reset();
      setStatus("sent");
    } catch { setStatus("error"); }
  };
  return (
    <Section id="contact" title="Contact" icon="mail">
      <div className="two-col">
        <div>
          <p className="lead">Have a role or project in mind? Send a message and I'll reply within a couple of days.</p>
          <ul className="contact-links">
            <li><span className="stat-icon"><Icon name="pin" size={18} /></span><span>{profile.location}</span></li>
            <li><span className="stat-icon"><Icon name="phone" size={18} /></span><a href={`tel:${links.phone.replace(/\s/g, "")}`}>{links.phone}</a></li>
            <li><span className="stat-icon"><Icon name="mail" size={18} /></span><a href={links.gmail} target="_blank" rel="noreferrer">{links.email}</a>
              <button className="icon-btn" onClick={copy} aria-label="Copy email address"><Icon name={copied ? "check" : "copy"} size={16} /></button></li>
            <li><span className="stat-icon"><Icon name="linkedin" size={18} /></span><a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
            <li><span className="stat-icon"><Icon name="github" size={18} /></span><a href={links.github} target="_blank" rel="noreferrer">GitHub</a></li>
            <li><span className="stat-icon"><Icon name="leetcode" size={18} /></span><a href={links.leetcode} target="_blank" rel="noreferrer">LeetCode</a></li>
          </ul>
        </div>
        <form className="card" onSubmit={submit}>
          <input type="hidden" name="_subject" value="New message from your portfolio" />
          <input type="hidden" name="_captcha" value="false" />
          <input type="text" name="_honey" style={{ display: "none" }} tabIndex="-1" autoComplete="off" />
          <label>Name<input name="name" required autoComplete="name" /></label>
          <label>Email<input name="email" type="email" required autoComplete="email" /></label>
          <label>Message<textarea name="message" rows="5" required /></label>
          <button className="btn primary" disabled={status === "sending"}>
            <Icon name="send" size={18} />{status === "sending" ? "Sending..." : "Send message"}
          </button>
          <p role="status" className={`form-status ${status}`}>
            {status === "sent" && "Message sent. Thank you!"}
            {status === "error" && "Could not send. Please email me directly."}
          </p>
        </form>
      </div>
    </Section>
  );
}

export default function App() {
  const [active, setActive] = useState("top");
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      setProgress(h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight));
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" });
    navItems.forEach((n) => { const el = n.id && document.getElementById(n.id); el && io.observe(el); });
    return () => { removeEventListener("scroll", onScroll); io.disconnect(); };
  }, []);
  return (
    <>
      <a className="skip" href="#about">Skip to content</a>
      <div className="progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
      <Navbar active={active} />
      <main>
        <Hero /><About /><Skills /><Education /><Projects /><GitHubActivity /><Contact />
      </main>
      <footer className="footer">
        <p>© {new Date().getFullYear()} Vishnu Chikkudu</p>
        <a href={links.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Icon name="github" size={18} /></a>
        <a href={links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icon name="linkedin" size={18} /></a>
      </footer>
      <a href="#top" className={`to-top ${progress > 0.15 ? "show" : ""}`} aria-label="Back to top"><Icon name="up" /></a>
    </>
  );
}
