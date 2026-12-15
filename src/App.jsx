import { useEffect } from 'react';
import { Link, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom';
import Lenis from 'lenis';
import { more, person, projects, roles } from './content/site.js';
import Visual, { Demo, Media } from './Visual.jsx';

const bySlug = (slug) => projects.find((p) => p.slug === slug);

// Entrance animations are CSS so the name and titles never depend on JS timing.
function Rise({ text, delay = 0 }) {
  return (
    <span className="rise-mask">
      <span className="rise" style={{ animationDelay: `${delay}s` }}>{text}</span>
    </span>
  );
}

function Arrow({ down = false }) {
  return (
    <span className="arrow" aria-hidden="true">
      <svg viewBox="0 0 16 16" width="14" height="14" style={down ? { transform: 'rotate(90deg)' } : undefined}>
        <path d="M2.5 8h10M8.5 3.8 12.7 8l-4.2 4.2" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

// Links to homepage sections keep the chosen role in the URL.
function useSection() {
  const { pathname, search } = useLocation();
  return (hash) => ({ pathname: '/', search: pathname === '/' ? search : '', hash });
}

function Nav() {
  const to = useSection();
  return (
    <header className="nav">
      <nav className="nav-pill nav-links" aria-label="Main">
        <Link to="/">Home</Link>
        <Link to={to('#work')}>Work</Link>
        <Link to={to('#about')}>About</Link>
        <a href={person.resume} target="_blank" rel="noreferrer" className="nav-resume">Resume</a>
      </nav>
      <a href="#contact" className="btn small">Get in touch <Arrow /></a>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero">
      <div className="hero-copy">
        <p className="hero-role">{person.role}</p>
        <h1>
          <Rise text="Sarthak" delay={0.05} />{' '}
          <Rise text="Viche" delay={0.15} />
        </h1>
        <p className="hero-intro">{person.intro}</p>
        <div className="actions">
          <Link to={`/?role=${roles[0].id}#work`} className="btn">I’m a recruiter <Arrow down /></Link>
          <Link to="/#work" className="btn ghost">I’m just browsing <Arrow down /></Link>
        </div>
        <p className="hero-status">{person.status}.</p>
      </div>
      <img className="hero-photo" src="/photos/reading.webp" alt="Sarthak Viche reading a travel magazine in an armchair beside a brass lamp" width="840" height="1050" />
    </section>
  );
}

function useRole() {
  const { search, hash } = useLocation();
  const navigate = useNavigate();
  const id = new URLSearchParams(search).get('role');
  const role = roles.find((r) => r.id === id);
  // Keeping the hash means choosing a role never moves the page.
  const choose = (next) => navigate({ search: next ? `?role=${next}` : '', hash }, { replace: true });
  return [role, choose];
}

// Only recruiters see this: one quiet line to switch the role the work is picked for.
function RolePicker({ role, choose }) {
  return (
    <div className="roles" role="group" aria-label="Role you are hiring for">
      <p aria-live="polite">You’re seeing projects tailored for <strong>{role.roles}</strong>.</p>
      {roles.map((r) => (
        <button key={r.id} type="button" aria-pressed={role.id === r.id} onClick={() => choose(r.id)}>{r.label}</button>
      ))}
      <button type="button" className="roles-all" onClick={() => choose(null)}>Show everything</button>
    </div>
  );
}

function Title({ project: p }) {
  if (p.logoFull) return <img className="logo-full" src={p.logoFull.src} alt={p.logoFull.alt} />;
  if (p.logo) return <span className="logo"><img src={p.logo.mark} alt="" /><img src={p.logo.word} alt={p.logo.alt} /></span>;
  if (p.logoMark) return <span className="logo"><img src={p.logoMark} alt="" />{p.name}</span>;
  return p.name;
}

function Card({ project: p, role }) {
  const live = p.links.find((l) => !l.label.startsWith('Source'));
  return (
    <article className={`card card-${p.slug}`} style={{ background: p.color, color: p.ink }}>
      <div className="card-copy">
        <div>
          <h3><Title project={p} /></h3>
          <p className="card-space">{p.space}</p>
        </div>
        <p className="card-line">{p.line}</p>
        <div>
          <p className="card-proof">
            <strong>{role ? `Picked for ${role.roles}` : 'What it does'}</strong>
            {role ? p.proof[role.id] : p.does}
          </p>
          <div className="actions">
            <Link to={`/work/${p.slug}`} className="btn small ink" aria-label={`Know more about ${p.name}`}>Know more <Arrow /></Link>
            {live && <a href={live.url} target="_blank" rel="noreferrer" className="text-link">{live.label}</a>}
          </div>
        </div>
      </div>
      <Visual project={p} />
    </article>
  );
}

function Work({ role, choose }) {
  const list = role ? role.order.slice(0, 3).map(bySlug) : projects;
  return (
    <section id="work" className="work">
      <div className="head">
        <h2>Selected <em>work</em></h2>
        <p>{role ? role.body : 'Switch a card to “Try the logic” to test the rule behind it.'}</p>
      </div>
      {role && <RolePicker role={role} choose={choose} />}
      <div className="deck">
        {list.map((p) => <Card key={p.slug} project={p} role={role} />)}
      </div>
      <h3 className="more-title">Also <em>built</em></h3>
      <ul className="more">
        {more.map((m) => (
          <li key={m.name}>
            <a href={m.url} target="_blank" rel="noreferrer">
              <span className="more-img"><img src={m.image} alt="" loading="lazy" /></span>
              <span className="more-field">{m.field}</span>
              <strong>{m.name}</strong>
              <span>{m.line}</span>
              <small>{m.stack}</small>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="paper">
      <p className="statement">{person.statement.split(' ').map((w, i) => <span className="word" key={i}>{w} </span>)}</p>
      <div className="about">
        <figure>
          <img src="/photos/presenting.webp" alt="Sarthak Viche presenting a slide on KPI strategy at VIT Pune" width="960" height="1280" loading="lazy" />
          <figcaption>Presenting at VIT Pune</figcaption>
        </figure>
        <div>
          <h2>Behind <em>the work</em></h2>
          {person.about.map((t) => <p key={t}>{t}</p>)}
          <h3>Tools I reach for</h3>
          <p className="stack">{person.stack.join(', ')}</p>
        </div>
      </div>
    </section>
  );
}

const clamp = (v) => Math.min(1, Math.max(0, v));

// Words darken as you read; pinned cards ease back as the next one covers them.
// Content is always visible without this: it only dims and scales.
function useHomeScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const statement = document.querySelector('.statement');
    const words = [...statement.children];
    const deck = document.querySelector('.deck');
    let queued = false;
    const run = () => {
      queued = false;
      const vh = window.innerHeight;
      const r = statement.getBoundingClientRect();
      const p = clamp((vh * 0.85 - r.top) / (r.height + vh * 0.3)) * words.length;
      words.forEach((w, i) => { w.style.opacity = 0.2 + 0.8 * clamp(p - i); });
      const cards = [...deck.children];
      const tops = cards.map((c) => c.getBoundingClientRect().top);
      cards.forEach((c, i) => {
        const pinned = getComputedStyle(c).position === 'sticky' && i < cards.length - 1;
        c.style.setProperty('--back', pinned ? clamp(1 - (tops[i + 1] - tops[i]) / c.offsetHeight) : 0);
      });
    };
    const queue = () => {
      if (!queued) { queued = true; requestAnimationFrame(run); }
    };
    run();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => {
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
    };
  }, []);
}

function Home() {
  const [role, choose] = useRole();
  useHomeScroll();
  return (
    <>
      <Hero />
      <Work role={role} choose={choose} />
      <About />
    </>
  );
}

function Missing() {
  return (
    <section className="missing">
      <h1>Page <em>not found</em></h1>
      <Link to="/" className="btn">Back home <Arrow /></Link>
    </section>
  );
}

function Case() {
  const { slug } = useParams();
  const p = bySlug(slug);
  if (!p) return <Missing />;
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <article className={`case case-${p.slug}`}>
      <header className="case-hero" style={{ background: p.color, color: p.ink }}>
        <p className="card-space">{p.space}</p>
        <h1><Rise text={p.name} /></h1>
        <p className="case-line">{p.line}</p>
        <div className="actions">
          {p.links.map((l, i) => (
            <a key={l.url} href={l.url} target="_blank" rel="noreferrer" className={i ? 'text-link' : 'btn small ink'}>{l.label}{i ? null : <> <Arrow /></>}</a>
          ))}
        </div>
        {p.media && <Media media={p.media} slug={p.slug} />}
      </header>
      <div className="case-body">
        <p className="case-summary">{p.summary}</p>
        <dl className="facts">
          <div><dt>My role</dt><dd>{p.role}</dd></div>
          <div><dt>Status</dt><dd>{p.status}</dd></div>
          <div><dt>Built with</dt><dd>{p.stack.join(', ')}</dd></div>
        </dl>
        <section className="split">
          <div>
            <h2>The <em>problem</em></h2>
            <p className="case-text">{p.problem}</p>
          </div>
          <Demo slug={p.slug} />
        </section>
        <h2>How it’s <em>built</em></h2>
        <ul className="decisions">
          {p.approach.map((a) => <li key={a.title}><h3>{a.title}</h3><p>{a.body}</p></li>)}
        </ul>
        <h2>What it shows, <em>by role</em></h2>
        <dl className="facts proof">
          {roles.map((r) => (
            <div key={r.id}><dt><Link to={`/?role=${r.id}#work`}>{r.label}</Link></dt><dd>{p.proof[r.id]}</dd></div>
          ))}
        </dl>
      </div>
      <Link to={`/work/${next.slug}`} className="next" style={{ background: next.color, color: next.ink }}>
        <span>Next project</span>
        <strong>{next.name}</strong>
        <span>{next.line}</span>
      </Link>
    </article>
  );
}

function Footer() {
  return (
    <footer id="contact" className="contact">
      <h2>Got a system that can’t afford to be <em>wrong?</em></h2>
      <div className="actions">
        <a href={`mailto:${person.email}`} className="btn">{person.email} <Arrow /></a>
        <a href={person.resume} target="_blank" rel="noreferrer" className="btn ghost">Resume <Arrow /></a>
      </div>
      <div className="base">
        <span>© 2026 {person.name}, {person.location}</span>
        <span className="base-links">
          <a href={person.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={person.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={person.instagram} target="_blank" rel="noreferrer">Instagram</a>
          <a href="/llms.txt">For AI agents</a>
        </span>
      </div>
    </footer>
  );
}

const lenisRef = { current: null };

function scrollToEl(el) {
  if (lenisRef.current) lenisRef.current.scrollTo(el);
  else el.scrollIntoView();
}

function useSmoothScroll() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    lenisRef.current = lenis;
    let id = requestAnimationFrame(function raf(t) {
      lenis.raf(t);
      id = requestAnimationFrame(raf);
    });
    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);
  useEffect(() => {
    const target = hash ? document.querySelector(hash) : null;
    if (target) scrollToEl(target);
    else if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
    const p = projects.find((x) => pathname === `/work/${x.slug}`);
    document.title = p ? `${p.name}: ${p.line} | ${person.name}` : `${person.name} | ${person.role}`;
  }, [pathname, hash]);
}

// A link to the section already in the URL changes nothing in the router, so scroll by hand.
function rescroll(e) {
  const a = e.target.closest('a[href*="#"]');
  if (!a) return;
  const url = new URL(a.href);
  const here = window.location;
  const inPage = a.getAttribute('href').startsWith('#');
  if (url.pathname !== here.pathname || (!inPage && url.hash !== here.hash)) return;
  const target = document.querySelector(url.hash);
  if (!target) return;
  if (inPage) e.preventDefault();
  scrollToEl(target);
}

export default function App() {
  useSmoothScroll();
  return (
    <div onClickCapture={rescroll}>
      <a href="#main" className="skip">Skip to content</a>
      <Nav />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work/:slug" element={<Case />} />
          <Route path="*" element={<Missing />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
