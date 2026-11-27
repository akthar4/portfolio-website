import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Copy, Check, Play, Search, X } from 'lucide-react';
import { CATEGORIES, PROJECTS, TOOLS } from './data.js';

const FEATURED = ['order-bot', 'medisafe', 'cancer-model', 'autopilot'];
const EMAIL = 'shoaibakthar041108@gmail.com';

const STATIONS = [
  { app: 'Microsoft Forms', does: 'Reads the newest response by its stable QuestionId, retries if the page is slow, and checks all four answers and the email format' },
  { app: 'Excel', does: 'Looks up the price by flavour and size from the price list, then appends the order to the tracking sheet' },
  { app: 'Word', does: 'Fills the receipt template with the order and price, then exports it as a PDF' },
  { app: 'Outlook', does: 'Emails the customer a confirmation with the PDF receipt attached' },
  { app: 'Twilio', does: 'Sends the baker an SMS that a new order has come in' }
];

const scrollTo = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

function Route() {
  const [at, setAt] = useState(0);
  const [running, setRunning] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearInterval(timer.current), []);

  const play = () => {
    clearInterval(timer.current);
    setRunning(true);
    setAt(0);
    let i = 0;
    timer.current = setInterval(() => {
      i += 1;
      if (i >= STATIONS.length) {
        clearInterval(timer.current);
        setRunning(false);
        return;
      }
      setAt(i);
    }, 1400);
  };

  const pick = i => {
    clearInterval(timer.current);
    setRunning(false);
    setAt(i);
  };

  return (
    <div className="panel">
      <div className="panel-head">
        <div>
          <p className="mono muted">Baking Order Bot, one robot run</p>
          <p className="panel-title">From form submission to SMS, no manual steps</p>
        </div>
        <button className="btn ghost sm" onClick={play} disabled={running}>
          <Play size={16} strokeWidth={1.5} />
          {running ? 'Running' : 'Play a run'}
        </button>
      </div>
      <ol className="route" style={{ '--done': at / (STATIONS.length - 1) }}>
        {STATIONS.map((s, i) => (
          <li key={s.app}>
            <button
              className={i === at ? 'stop on' : i < at ? 'stop past' : 'stop'}
              onClick={() => pick(i)}
              onMouseEnter={() => !running && setAt(i)}
              aria-current={i === at ? 'step' : undefined}
            >
              <span className="dot" aria-hidden="true" />
              <span className="mono step">{i + 1}</span>
              <span className="app">{s.app}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="detail" aria-live="polite">
        <p className="mono muted">Step {at + 1} of {STATIONS.length}</p>
        <p>{STATIONS[at].does}</p>
      </div>
      <div className="panel-foot">
        <span className="mono muted">Replaces 6 manual steps per order</span>
        <a href="https://youtu.be/Mqbg3szpYSk" target="_blank" rel="noreferrer">Demo video <ArrowUpRight size={16} strokeWidth={1.5} /></a>
      </div>
    </div>
  );
}

function Stack({ items }) {
  return (
    <span className="stack">
      {items.map(s => (
        <span key={s}><i aria-hidden="true" />{s}</span>
      ))}
    </span>
  );
}

function Gallery({ project, onOpen }) {
  const track = useRef(null);
  const [at, setAt] = useState(0);
  const shots = project.shots;

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => {
      const kids = [...el.children];
      const left = el.scrollLeft;
      let best = 0;
      kids.forEach((k, i) => {
        if (Math.abs(k.offsetLeft - el.offsetLeft - left) < Math.abs(kids[best].offsetLeft - el.offsetLeft - left)) best = i;
      });
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 4) best = kids.length - 1;
      setAt(best);
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, [project]);

  if (!shots.length) return null;

  const go = i => {
    const el = track.current;
    const k = el?.children[Math.max(0, Math.min(shots.length - 1, i))];
    if (k) el.scrollTo({ left: k.offsetLeft - el.offsetLeft, behavior: 'smooth' });
  };
  const onKey = e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(at + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(at - 1); }
  };

  return (
    <div className={project.shotKind === 'phone' ? 'carousel phones' : 'carousel'}>
      <div className="track" ref={track} tabIndex={0} onKeyDown={onKey} aria-label={`${project.title} snapshots`} role="region">
        {shots.map((sh, i) => (
          <figure key={sh.src} className="slide">
            <button className="shot-btn" onClick={() => onOpen(i)} aria-label={`Enlarge: ${sh.alt}`}>
              <img src={sh.src} alt={sh.alt} loading="lazy" />
            </button>
            <figcaption>{sh.alt}</figcaption>
          </figure>
        ))}
      </div>
      {shots.length > 1 && (
        <div className="car-bar">
          <span className="dots" aria-hidden="true">
            {shots.map((sh, i) => <button key={sh.src} tabIndex={-1} className={i === at ? 'on' : ''} onClick={() => go(i)} />)}
          </span>
          <span className="car-nav">
            <span className="mono muted">{at + 1} / {shots.length}</span>
            <button className="icon-btn" onClick={() => go(at - 1)} disabled={at === 0} aria-label="Previous snapshot"><ChevronLeft size={18} strokeWidth={1.5} /></button>
            <button className="icon-btn" onClick={() => go(at + 1)} disabled={at === shots.length - 1} aria-label="Next snapshot"><ChevronRight size={18} strokeWidth={1.5} /></button>
          </span>
        </div>
      )}
    </div>
  );
}

function Lightbox({ shots, index, onClose, onMove }) {
  const sh = shots[index];
  return (
    <div className="lightbox" onClick={onClose} role="dialog" aria-modal="true" aria-label="Snapshot">
      <button className="icon-btn lb-close" onClick={onClose} aria-label="Close snapshot"><X size={18} strokeWidth={1.5} /></button>
      <figure onClick={e => e.stopPropagation()}>
        <img src={sh.src} alt={sh.alt} />
        <figcaption>
          <span>{sh.alt}</span>
          {shots.length > 1 && (
            <span className="lb-nav">
              <button className="icon-btn" onClick={() => onMove(-1)} aria-label="Previous snapshot"><ChevronLeft size={18} strokeWidth={1.5} /></button>
              <span className="mono muted">{index + 1} / {shots.length}</span>
              <button className="icon-btn" onClick={() => onMove(1)} aria-label="Next snapshot"><ChevronRight size={18} strokeWidth={1.5} /></button>
            </span>
          )}
        </figcaption>
      </figure>
    </div>
  );
}

function Modal({ project, onClose }) {
  const closeRef = useRef(null);
  const [lb, setLb] = useState(null);
  const lbRef = useRef(null);
  lbRef.current = lb;
  const n = project ? project.shots.length : 0;
  const move = d => setLb(i => (i + d + n) % n);

  useEffect(() => {
    setLb(null);
    if (!project) return;
    closeRef.current?.focus();
    const onKey = e => {
      if (lbRef.current !== null) {
        if (e.key === 'Escape') setLb(null);
        if (e.key === 'ArrowRight') setLb(i => (i + 1) % n);
        if (e.key === 'ArrowLeft') setLb(i => (i - 1 + n) % n);
        return;
      }
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose, n]);
  if (!project) return null;
  const p = project;
  return (
    <div className="scrim" onClick={onClose}>
      <article className="sheet" role="dialog" aria-modal="true" aria-labelledby="sheet-title" onClick={e => e.stopPropagation()}>
        <button ref={closeRef} className="icon-btn close" onClick={onClose} aria-label="Close">
          <X size={18} strokeWidth={1.5} />
        </button>
        <p className="mono muted">{p.year}, {p.context}</p>
        <h2 id="sheet-title">{p.title}</h2>
        {p.figure && (
          <p className="sheet-fig"><span className="mono">{p.figure}</span> {p.figureLabel}</p>
        )}
        <p className="lead">{p.summary}</p>
        <Gallery key={p.id} project={p} onOpen={setLb} />
        <h3>The problem</h3>
        <p>{p.problem}</p>
        <h3>What I built</h3>
        <ul>{p.built.map(b => <li key={b}>{b}</li>)}</ul>
        {p.next && (<><h3>What I would do next</h3><p>{p.next}</p></>)}
        <h3>Stack</h3>
        <Stack items={p.stack} />
        {p.links.length > 0 && (
          <p className="links">
            {p.links.map(l => <a key={l.href} href={l.href} target="_blank" rel="noreferrer">{l.label} <ArrowUpRight size={16} strokeWidth={1.5} /></a>)}
          </p>
        )}
      </article>
      {lb !== null && (
        <div onClick={e => e.stopPropagation()}>
          <Lightbox shots={p.shots} index={lb} onClose={() => setLb(null)} onMove={move} />
        </div>
      )}
    </div>
  );
}

const APPROACH = [
  { step: 'Map the as-is', what: 'Write down every manual step and who does it', where: 'Listed the six manual steps per order before building the order bot' },
  { step: 'Pick what to automate', what: 'Repetitive, rule-based work with structured input; judgement stays with people', where: 'Order intake qualified, and pricing came from a fixed price list' },
  { step: 'Design the to-be', what: 'One trigger, clear stages, defined failure behaviour', where: 'Five stages, each in its own Try Catch, so one failure never stops the rest' },
  { step: 'Build small, test the exceptions', what: 'Blank answers, bad emails, re-runs and slow pages', where: 'Email format check, duplicate gate and a Retry Scope on page load' },
  { step: 'Measure what changed', what: 'Show the people who use it what is better', where: 'The Fudgy Affairs dashboard: margin, profit per hour and reorder alerts' },
  { step: 'Document and hand over', what: 'Someone else should be able to run and fix it', where: 'READMEs with setup steps, project reports and a demo run order' }
];

const SELECTED = ['order-bot', 'medisafe', 'cancer-model'];

function useView() {
  const read = () => {
    const h = location.hash.slice(1);
    if (PROJECTS.some(p => p.id === h)) return { view: 'work', open: h };
    if (h === 'work') return { view: 'work', open: null };
    return { view: 'home', open: null, anchor: h || null };
  };
  const [state, setState] = useState(read);
  useEffect(() => {
    const on = () => setState(read());
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return state;
}

const goHash = h => {
  if (location.hash.slice(1) === h) return;
  location.hash = h;
};

function Nav({ view }) {
  return (
    <nav className="nav">
      <a className="logo" href="#">Mohamed Zubair Ali Shoaib Akthar</a>
      <span className="nav-links">
        <a href="#" aria-current={view === 'home' ? 'page' : undefined}>Home</a>
        <a href="#work" aria-current={view === 'work' ? 'page' : undefined}>Projects</a>
        <a href="#contact" onClick={e => { e.preventDefault(); scrollTo('contact'); }}>Contact</a>
      </span>
    </nav>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };
  return (
    <footer className="band" id="contact">
      <div className="wrap contact">
        <div>
          <h2>Contact</h2>
          <p className="muted-p">Open to Year 3 internships in automation, AI, data and cloud, from March 2027</p>
        </div>
        <div className="contact-rows">
          <div className="row">
            <span className="mono">{EMAIL}</span>
            <button className="btn ghost sm" onClick={copyEmail}>
              {copied ? <Check size={16} strokeWidth={1.5} /> : <Copy size={16} strokeWidth={1.5} />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
          <div className="row">
            <span className="mono">linkedin.com/in/shoaib-akthar-776ba2361</span>
            <a className="btn ghost sm" href="https://www.linkedin.com/in/shoaib-akthar-776ba2361" target="_blank" rel="noreferrer">Open <ArrowUpRight size={16} strokeWidth={1.5} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function Landing() {
  const picks = SELECTED.map(id => PROJECTS.find(p => p.id === id));
  return (
    <main>
      <header className="hero">
        <div className="hero-text">
          <h1>I automate manual work and build AI tools for the people who use them</h1>
          <p className="intro">Year 2 Applied AI student at Temasek Polytechnic. Ten projects in RPA, machine learning, AWS and Flutter, built for a baker, a caregiver, an archer and seniors learning AI.</p>
          <div className="actions">
            <a className="btn primary" href="#work">See all projects</a>
            <button className="btn ghost" onClick={() => scrollTo('contact')}>Contact</button>
          </div>
          <dl className="figures">
            <div><dt>Internship window</dt><dd className="mono">Mar 2027 – Mar 2028</dd></div>
            <div><dt>Graduating</dt><dd className="mono">May 2028</dd></div>
          </dl>
        </div>
        <Route />
      </header>

      <section className="band alt">
        <div className="wrap">
          <div className="sec-head">
            <h2>Selected work</h2>
            <a className="more-link" href="#work">All ten projects <ArrowUpRight size={16} strokeWidth={1.5} /></a>
          </div>
          <ul className="picks">
            {picks.map(p => (
              <li key={p.id}>
                <a href={'#' + p.id} className="pick">
                  <span className="pick-fig"><span className="mono">{p.figure}</span><span className="muted">{p.figureLabel}</span></span>
                  <span className="pick-body">
                    <span className="mono muted">{p.year}, {p.context}</span>
                    <span className="card-title">{p.title}</span>
                    <span className="sum">{p.summary}</span>
                  </span>
                  <span className="pick-thumb"><img src={p.shots[0].src} alt="" loading="lazy" /></span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band">
        <div className="wrap approach">
          <div>
            <h2>How I approach an automation</h2>
            <p className="muted-p">Fix the process first, then automate it. Each step, with where I have done it.</p>
          </div>
          <ol className="steps">
            {APPROACH.map((a, i) => (
              <li key={a.step}>
                <span className="steps-dot" aria-hidden="true" />
                <span className="mono muted">{String(i + 1)}</span>
                <div>
                  <p className="steps-title">{a.step}</p>
                  <p className="steps-what">{a.what}</p>
                  <p className="steps-where">{a.where}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band alt" id="about">
        <div className="wrap about">
          <div>
            <h2>About</h2>
            <p>I am in Year 2 of the Diploma in Applied AI at Temasek Polytechnic and looking for a Year 3 internship from March 2027, Monday to Friday. I like work that someone uses the next day.</p>
            <h3>Tools</h3>
            <p className="tools">{TOOLS.join(', ')}</p>
          </div>
          <ul className="facts">
            <li><span>Archery</span>Gold (Standard Class Team) and Bronze at POL-ITE Games 2026, 1st Runner-Up overall at the NTU championship, Half Colours</li>
            <li><span>Karate</span>Gold in Men Team Kumite at the Inter-Tertiary Karate Championships 2025, Full Colours</li>
            <li><span>Leading people</span>TPSU facilitator for 11 trainee facilitators and 19 freshmen, NCC Sergeant leading 30 cadets</li>
            <li><span>Running a business</span>Founder of Fudgy Affairs: production, pricing, delivery and marketing on Instagram and Telegram</li>
          </ul>
        </div>
      </section>
    </main>
  );
}

function Work({ open }) {
  const [cat, setCat] = useState('All');
  const [q, setQ] = useState('');
  const shown = useMemo(() => {
    const term = q.trim().toLowerCase();
    return PROJECTS.filter(p =>
      (cat === 'All' || p.cats.includes(cat)) &&
      (!term || [p.title, p.summary, p.context, ...p.stack].join(' ').toLowerCase().includes(term))
    );
  }, [cat, q]);
  const featuredView = cat === 'All' && !q.trim();

  return (
    <main>
      <section className="band page-top" id="projects">
        <div className="wrap">
          <a className="back" href="#">Home</a>
          <div className="proj-head">
            <div>
              <h1 className="page-title">Projects</h1>
              <p className="muted-p">Ten projects from my diploma, a hackathon, my business and community work. Open any one for the full case study.</p>
            </div>
            <label className="search">
              <Search size={16} strokeWidth={1.5} aria-hidden="true" />
              <span className="sr">Search projects</span>
              <input id="q" type="search" placeholder="Search" value={q} onChange={e => setQ(e.target.value)} />
            </label>
          </div>
          <div className="tabs" role="tablist" aria-label="Filter by category">
            {CATEGORIES.map(c => {
              const n = c === 'All' ? PROJECTS.length : PROJECTS.filter(p => p.cats.includes(c)).length;
              return (
                <button key={c} role="tab" aria-selected={cat === c} className={cat === c ? 'tab on' : 'tab'} onClick={() => setCat(c)}>
                  {c} <span className="mono muted">{n}</span>
                </button>
              );
            })}
          </div>
          {shown.length === 0 ? (
            <p className="empty">No project matches “{q}”. <button className="text-btn" onClick={() => { setQ(''); setCat('All'); }}>Clear filters</button></p>
          ) : (
            <div className="grid">
              {shown.map(p => (
                <button
                  key={p.id}
                  className={featuredView && FEATURED.includes(p.id) ? 'card wide' : 'card'}
                  onClick={() => goHash(p.id)}
                >
                  {p.shots[0] && (
                    <span className={p.shotKind === 'phone' ? 'thumb phone' : 'thumb'}>
                      <img src={p.shots[0].src} alt="" loading="lazy" />
                      {p.shots.length > 1 && <span className="mono thumb-n">{p.shots.length} snapshots</span>}
                    </span>
                  )}
                  <span className="mono muted meta"><span>{p.year}</span><span>{p.context}</span></span>
                  {p.figure && FEATURED.concat('fudgy').includes(p.id) && (
                    <span className="fig"><span className="mono">{p.figure}</span><span className="muted">{p.figureLabel}</span></span>
                  )}
                  <span className="card-title">{p.title}</span>
                  <span className="sum">{p.summary}</span>
                  <Stack items={p.stack.slice(0, 4)} />
                </button>
              ))}
            </div>
          )}
        </div>
      </section>
      <Modal project={PROJECTS.find(p => p.id === open) || null} onClose={() => goHash('work')} />
    </main>
  );
}

export default function App() {
  const { view, open } = useView();
  const prev = useRef(view);
  useEffect(() => {
    if (prev.current !== view) window.scrollTo({ top: 0 });
    prev.current = view;
  }, [view]);
  return (
    <>
      <Nav view={view} />
      {view === 'work' ? <Work open={open} /> : <Landing />}
      <Contact />
    </>
  );
}
