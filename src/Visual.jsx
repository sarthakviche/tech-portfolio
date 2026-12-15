import { useEffect, useRef, useState } from 'react';
import Player from './Player.jsx';

// Small working models of each project's real rule. Sample data only, labelled as such.
const inr = (n, d = 0) => `₹${n.toLocaleString('en-IN', { minimumFractionDigits: d, maximumFractionDigits: d })}`;

function Panel({ title, note, children }) {
  return (
    <div className="panel">
      <p className="panel-title">{title}</p>
      {children}
      <p className="panel-note">{note}</p>
    </div>
  );
}

function Segment({ label, options, value, onChange }) {
  return (
    <div className="segment" role="group" aria-label={label}>
      {options.map(([id, text]) => (
        <button key={id} type="button" aria-pressed={value === id} onClick={() => onChange(id)}>{text}</button>
      ))}
    </div>
  );
}

// floor = (materials + hours × ₹60) + 12% overhead, as in HaatSetu's pricing service.
function HaatSetu() {
  const [hours, setHours] = useState(16);
  const [offer, setOffer] = useState(900);
  const materials = 450;
  const labour = hours * 60;
  const floor = materials + labour + Math.round((materials + labour) * 0.12);
  const low = offer < floor;
  return (
    <Panel title="Try to underpay the maker" note="Sample piece. The formula is the one HaatSetu uses.">
      <label className="range"><span>Hours of work <b>{hours}</b></span>
        <input type="range" min="2" max="40" value={hours} onChange={(e) => setHours(+e.target.value)} />
      </label>
      <label className="range"><span>A buyer offers <b>{inr(offer)}</b></span>
        <input type="range" min="300" max="4000" step="50" value={offer} onChange={(e) => setOffer(+e.target.value)} />
      </label>
      <dl className="sums">
        <div><dt>Materials</dt><dd>{inr(materials)}</dd></div>
        <div><dt>{hours} hours at ₹60</dt><dd>{inr(labour)}</dd></div>
        <div><dt>Overhead, 12%</dt><dd>{inr(floor - materials - labour)}</dd></div>
        <div className="total"><dt>Lowest fair price</dt><dd>{inr(floor)}</dd></div>
      </dl>
      <p className="verdict" data-tone={low ? 'no' : 'yes'} aria-live="polite">
        {low ? `Refused. ${inr(floor - offer)} below the fair price.` : 'Accepted. Her hours are covered.'}
      </p>
    </Panel>
  );
}

function Munim() {
  const [to, setTo] = useState('mh');
  const same = to === 'mh';
  const rows = same ? [['CGST 9%', 900], ['SGST 9%', 900]] : [['IGST 18%', 1800]];
  return (
    <Panel title="Change where the customer is" note="Sample order from a seller in Maharashtra.">
      <p className="bubble">20 rods bhej do Sharma ji ko, invoice bana do</p>
      <Segment label="Customer state" value={to} onChange={setTo} options={[['mh', 'Maharashtra'], ['ka', 'Karnataka']]} />
      <dl className="sums" aria-live="polite">
        <div><dt>Steel rod × 20</dt><dd>{inr(10000, 2)}</dd></div>
        {rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{inr(v, 2)}</dd></div>)}
        <div className="total"><dt>Total</dt><dd>{inr(11800, 2)}</dd></div>
      </dl>
      <p className="panel-why">{same ? 'Same state, so the tax is split between centre and state.' : 'Across states, so one integrated tax applies.'} The model reads the message. Code picks the tax.</p>
    </Panel>
  );
}

const decisions = [
  ['Extract PAN fields', 'ALLOW', 'Low risk and reversible. The agent goes ahead, and the step is logged.'],
  ['Allocate a laptop', 'ALLOW', 'A routine connector call. The idempotency ledger stops it happening twice.'],
  ['Accept a resignation', 'REQUIRE_HUMAN', 'A reserved decision. No setting can hand this to an agent.'],
  ['Change someone’s pay', 'DENY', 'This agent has no permission for that. The attempt is still recorded.'],
];
const plain = { ALLOW: 'Allowed', REQUIRE_HUMAN: 'Needs a person', DENY: 'Denied' };

function Relay() {
  const [i, setI] = useState(2);
  return (
    <Panel title="Ask the agent to do something" note="Sample decisions. Relay runs this check before every step.">
      <div className="asks" role="group" aria-label="Agent actions">
        {decisions.map(([name, d], n) => (
          <button key={name} type="button" aria-pressed={i === n} onClick={() => setI(n)}>
            <span>{name}</span><b data-d={d}>{plain[d]}</b>
          </button>
        ))}
      </div>
      <p className="panel-why" aria-live="polite">{decisions[i][2]}</p>
    </Panel>
  );
}

// Shares = floor(risk budget / risk per share), capped by what the account can buy.
function Belfort() {
  const [risk, setRisk] = useState(1);
  const [stop, setStop] = useState(460);
  const account = 100000;
  const entry = 500;
  const budget = (account * risk) / 100;
  const shares = Math.min(Math.floor(budget / (entry - stop)), Math.floor(account / entry));
  return (
    <Panel title="Decide the loss before the trade" note="Made-up numbers with virtual points. Not investment advice.">
      <label className="range"><span>Risk on one trade <b>{risk}%</b></span>
        <input type="range" min="0.5" max="3" step="0.5" value={risk} onChange={(e) => setRisk(+e.target.value)} />
      </label>
      <label className="range"><span>Exit if it falls to <b>{stop}</b></span>
        <input type="range" min="400" max="490" step="5" value={stop} onChange={(e) => setStop(+e.target.value)} />
      </label>
      <dl className="sums" aria-live="polite">
        <div><dt>Practice account</dt><dd>1,00,000</dd></div>
        <div><dt>Entry price</dt><dd>{entry}</dd></div>
        <div><dt>Most you planned to lose</dt><dd>{budget.toLocaleString('en-IN')}</dd></div>
        <div className="total"><dt>Position size, rounded down</dt><dd>{shares} shares</dd></div>
      </dl>
    </Panel>
  );
}

const flow = [
  ['Circular', 'A Playwright scraper collects the PDF from SEBI’s website.'],
  ['Clauses', 'Headings, numbering and clauses become clean JSON.'],
  ['Obligations', 'People review what the circular asks of them.'],
  ['Tracked work', 'Each task has an owner, who is notified by email.'],
];

function Sera() {
  const [i, setI] = useState(0);
  return (
    <Panel title="Follow one circular" note="Simplified from SERA’s pipeline.">
      <ol className="flow">
        {flow.map(([name, body], n) => (
          <li key={name} data-on={n <= i || undefined}>
            <button type="button" aria-expanded={n === i} onClick={() => setI(n)}>{name}</button>
            {n === i && <p>{body}</p>}
          </li>
        ))}
      </ol>
      <button type="button" className="mini" onClick={() => setI((i + 1) % flow.length)}>{i === flow.length - 1 ? 'Start again' : 'Next step'}</button>
    </Panel>
  );
}

const demos = { haatsetu: HaatSetu, munim: Munim, relay: Relay, belfort: Belfort, sera: Sera };

export function Demo({ slug }) {
  const D = demos[slug];
  return <D />;
}

// The silent film only downloads and plays while it is on screen, and never for reduced motion.
// Sound is always the visitor's choice: it opens the player.
function Film({ media, slug }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  const [open, setOpen] = useState(false);
  const resume = useRef(false);
  useEffect(() => {
    const v = ref.current;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.35 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  const toggle = () => (ref.current.paused ? ref.current.play().catch(() => {}) : ref.current.pause());
  const watch = () => {
    resume.current = !ref.current.paused;
    ref.current.pause();
    setOpen(true);
  };
  const close = () => {
    setOpen(false);
    if (resume.current) ref.current.play().catch(() => {});
  };
  return (
    <>
      <video ref={ref} src={media.video} poster={media.src} muted loop playsInline preload="none" aria-label={media.alt}
        onPlay={() => setOn(true)} onPause={() => setOn(false)} onClick={watch} />
      <div className="film-btns">
        <button type="button" onClick={toggle}>{on ? 'Pause' : 'Play'}</button>
        <button type="button" className="film-sound" onClick={watch}>Watch with sound</button>
      </div>
      {open && <Player slug={slug} onClose={close} />}
    </>
  );
}

export function Media({ media, slug }) {
  return (
    <div className="media" style={{ aspectRatio: `${media.w}/${media.h}` }}>
      {media.video ? <Film media={media} slug={slug} /> : <img src={media.src} alt={media.alt} width={media.w} height={media.h} loading="lazy" />}
    </div>
  );
}

export default function Visual({ project }) {
  const [view, setView] = useState('see');
  if (!project.media) return <div className="visual"><Demo slug={project.slug} /></div>;
  return (
    <div className="visual">
      <div className="visual-view">
        {view === 'see' ? <Media media={project.media} slug={project.slug} /> : <Demo slug={project.slug} />}
      </div>
      <Segment label={`${project.name} view`} value={view} onChange={setView} options={[['see', 'See it'], ['try', 'Try the logic']]} />
    </div>
  );
}
