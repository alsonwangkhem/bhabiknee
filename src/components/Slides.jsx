import { useState, useMemo } from 'react'
import { KNEE_PARTS, GRID } from '../content.js'
import { KneeSVG, Mochi, Sparkle } from './Art.jsx'

export function Talk({ s }) {
  return (
    <div className="talk">
      <div className="bubble">
        <h2>{s.title}</h2>
        {s.text.map((t, i) => t.startsWith('Extra: ')
          ? <p key={i} className="extra"><span className="tag">Bonus fact (not from your report)</span>{t.slice(7)}</p>
          : t.startsWith('Relax: ')
            ? <p key={i} className="extra relax"><span className="tag">Good to know, no need to memorize</span>{t.slice(7)}</p>
            : <p key={i}>{t}</p>)}
      </div>
      <Mochi mood={s.title.includes('!') ? 'cheer' : 'happy'} size={84} />
    </div>
  )
}

export function Knee({ s }) {
  const parts = KNEE_PARTS[s.mode]
  const [active, setActive] = useState(null)
  const [seen, setSeen] = useState({})
  const pick = id => { setActive(id); setSeen(v => ({ ...v, [id]: true })) }
  const cur = parts.find(p => p.id === active)
  const n = Object.keys(seen).length
  return (
    <div className="kneeslide">
      <h2>{s.title}</h2>
      <p className="count">Found {n} of {parts.length}{n === parts.length ? '. You found them all!' : ''}</p>
      <div className="kneegrid">
        <KneeSVG mode={s.mode} active={active} onPick={pick} />
        <div>
          <div className="chips">
            {parts.map(p => (
              <button key={p.id} type="button" className={`chip${active === p.id ? ' on' : ''}${seen[p.id] ? ' seen' : ''}`} onClick={() => pick(p.id)}>
                {seen[p.id] ? '✓ ' : ''}{p.label}
              </button>
            ))}
          </div>
          <div className="explain" aria-live="polite">
            {cur ? <><b>{cur.label}</b><p>{cur.text}</p></> : <p>Tap any part of the knee picture, or one of the buttons, to learn what it does.</p>}
          </div>
        </div>
      </div>
    </div>
  )
}

export function Pain() {
  const before = 55
  const [after, setAfter] = useState(42)
  const diff = before - after
  const verdict = diff <= 0 ? 'No improvement here.' : diff < 10 ? 'It’s real, but too small for most people to feel (it’s below the MCID).' : diff <= 15 ? 'Right around the MCID: this is where people start to feel the difference.' : 'A big improvement that people can clearly feel!'
  return (
    <div className="pain">
      <h2>Try it yourself: what does a difference in points look like?</h2>
      <p>The group who didn’t exercise rates their pain <b>55</b> on average. Move the slider to choose the exercise group’s average, and see how big the difference is.</p>
      <div className="scale">
        <div className="track" />
        <div className="mark before" style={{ left: `${before}%` }}><span>No exercise<br />{before}</span></div>
        <div className="mark after" style={{ left: `${after}%` }}><span>Exercise<br />{after}</span></div>
        {diff > 0 && <div className="gap" style={{ left: `${after}%`, width: `${diff}%` }} />}
      </div>
      <div className="ends"><span>0 = no pain</span><span>100 = worst pain</span></div>
      <label className="sr" htmlFor="painr">Exercise group average pain</label>
      <input id="painr" type="range" min="0" max="100" value={after} onChange={e => setAfter(+e.target.value)} />
      <div className="diff"><b>{diff > 0 ? `${diff} points less pain` : `${-diff} points more pain`}</b><span>{verdict}</span></div>
      <div className="presets">
        <button type="button" onClick={() => setAfter(51)}>Show 4 points</button>
        <button type="button" onClick={() => setAfter(42)}>Show 13 points (exercise)</button>
        <button type="button" onClick={() => setAfter(30)}>Show 25 points</button>
      </div>
    </div>
  )
}

function rnd(seed) { let x = seed; return () => (x = (x * 9301 + 49297) % 233280) / 233280 }

export function ABTest({ s }) {
  const people = useMemo(() => { const r = rnd(7); return Array.from({ length: 24 }, (_, i) => ({ id: i, h: 0.6 + r() * 0.5, c: ['#ffd1e3', '#e6dcff', '#ffe7c7', '#d9f3ff'][i % 4] })) }, [])
  const [step, setStep] = useState(0)
  const order = useMemo(() => { const r = rnd(42); return [...people].sort(() => r() - 0.5) }, [people])
  const A = order.slice(0, 12), B = order.slice(12)
  const dot = p => <span key={p.id} className="dot" style={{ background: p.c, transform: `scale(${p.h})` }} />
  return (
    <div className="ab">
      <h2>{s.title}</h2>
      {step === 0 && <><p>24 people with knee OA sign up for a study. Everyone is a little different: different ages, different weights, different moods.</p><div className="pool">{people.map(dot)}</div>
        <button type="button" className="go" onClick={() => setStep(1)}>Split them up at random</button></>}
      {step >= 1 && <>
        <p>Each person is put into a group by something like a coin flip, so both groups end up with a similar mix of people. That way, if one group does better later, we know it’s because of the treatment and not just luck.</p>
        <div className="groups">
          <div className="grp"><b>Group A: exercise</b><div className="pool">{A.map(dot)}</div>{step === 2 && <div className="res"><i style={{ width: '42%' }} />Average pain 42</div>}</div>
          <div className="grp ctrl"><b>Group B: no exercise (the “control”)</b><div className="pool">{B.map(dot)}</div>{step === 2 && <div className="res"><i style={{ width: '55%' }} />Average pain 55</div>}</div>
        </div>
        {step === 1 ? <button type="button" className="go" onClick={() => setStep(2)}>Jump ahead 12 weeks</button>
          : <p className="win"><Sparkle size={14} /> Group A hurts 13 points less. Group B, the “control” group, shows what would have happened without exercise, so we can see what the exercise itself did.</p>}
      </>}
    </div>
  )
}

export function Flip({ s }) {
  const [open, setOpen] = useState({})
  const n = Object.keys(open).length
  return (
    <div className="flip">
      <h2>{s.title}</h2>
      <p className="count">{n} of {s.cards.length} flipped</p>
      <div className="fgrid">
        {s.cards.map(([t, d], i) => (
          <button key={i} type="button" className={`fcard${open[i] ? ' open' : ''}`} onClick={() => setOpen(o => ({ ...o, [i]: true }))} aria-expanded={!!open[i]}>
            <span className="ft">{t}</span>
            {open[i] ? <span className="fd">{d}</span> : <span className="fh">tap to flip</span>}
          </button>
        ))}
      </div>
    </div>
  )
}

export function Bars({ s }) {
  return (
    <div className="bars">
      <h2>{s.title}</h2>
      {s.rows.map((r, i) => (
        <div key={i} className="brow">
          <span className="bl">{r.label}</span>
          <div className="bt"><i style={{ width: `${(r.value / s.max) * 100}%`, animationDelay: `${i * 0.15}s` }} /></div>
          <b>{r.shown || `${r.value}${s.unit || ''}`}</b>
        </div>
      ))}
      {s.note && <p className="note">{s.note}</p>}
    </div>
  )
}

export function Pyramid({ s }) {
  return (
    <div className="pyr">
      <h2>{s.title}</h2>
      <div className="tier t3"><b>3. Surgery</b><span>refer for a surgical check only if severe symptoms continue after a proper try of the core, and keep up rehab before and after</span></div>
      <div className="tier t2"><b>2. Add-ons for some</b><span>walking aids, braces, heat or cold, and other extras when the core isn’t enough</span></div>
      <div className="tier t1"><b>1. Core for everyone</b><span>education + a personal, progressive exercise plan (on land, in a pool, tai chi or online) + losing at least 5–10% of body weight if overweight</span></div>
      <div className="skip"><b>Best to skip:</b> TENS, ultrasound therapy, wedge insoles</div>
      {s.note && <p className="note">{s.note}</p>}
    </div>
  )
}

export function Grid({ s }) {
  const L = { Y: 'Yes', C: 'Maybe', N: 'No', '-': '–' }
  return (
    <div className="gridslide">
      <h2>{s.title}</h2>
      <p>Look at the top rows: every guideline agrees. Further down, the colours start to clash, and that clash is exactly where the experts disagree.</p>
      <p className="count">“–” means that guideline doesn’t cover it for knee OA. ACR shows its 2026 update.</p>
      <div className="gwrap">
        <table>
          <thead><tr><th>Treatment</th>{GRID.cols.map(c => <th key={c}>{c}</th>)}</tr></thead>
          <tbody>{GRID.rows.map(([n, v]) => <tr key={n}><th>{n}</th>{v.map((x, i) => <td key={i}><span className={`pill p${x === '-' ? 'D' : x}`}>{L[x]}</span></td>)}</tr>)}</tbody>
        </table>
      </div>
    </div>
  )
}

export function Table({ s }) {
  return (
    <div className="gridslide">
      <h2>{s.title}</h2>
      {s.intro && <p>{s.intro}</p>}
      <div className="gwrap">
        <table>
          <thead><tr>{s.cols.map(c => <th key={c}>{c}</th>)}</tr></thead>
          <tbody>{s.rows.map(([n, ...v]) => <tr key={n}><th>{n}</th>{v.map((x, i) => <td key={i}>{x}</td>)}</tr>)}</tbody>
        </table>
      </div>
      {s.note && <p className="note">{s.note}</p>}
    </div>
  )
}

// Short forms. Each item: [short, full form, what it means, memorize the full form?]
export function Abbr({ s }) {
  return (
    <div className="abbr">
      <h2>{s.title}</h2>
      <p className="count">{s.intro || 'A quick review of the short forms from this stage.'}</p>
      <div className="agrid">
        {s.items.map(([short, full, meaning, learn], i) => (
          <div key={i} className={`aitem${learn ? ' learn' : ''}`}>
            <div className="atop"><b>{short}</b><span className="abadge">{learn ? 'Memorize the full form' : 'Just know what it means'}</span></div>
            <p className="afull">{full}</p>
            {meaning && <p className="amean">{meaning}</p>}
          </div>
        ))}
      </div>
    </div>
  )
}

export function Split({ s }) {
  return (
    <div className="split">
      <h2>{s.title}</h2>
      {s.intro && <p>{s.intro}</p>}
      <div className="sgrid">
        {s.items.map(([k, t, d], i) => (
          <div key={i} className="sitem" style={{ animationDelay: `${i * 0.08}s` }}>
            <span className="sk">{k}</span>
            <div><b>{t}</b><p>{d}</p></div>
          </div>
        ))}
      </div>
    </div>
  )
}

export function Memory({ s }) {
  const [open, setOpen] = useState({})
  const n = Object.keys(open).length
  const words = s.sentence.split(' ')
  return (
    <div className="memory">
      <h2>{s.title}</h2>
      <p className="msent" aria-label={s.sentence}>
        {words.map((w, i) => /[A-Za-z0-9]/.test(w[0])
          ? <span key={i}><b>{w[0]}</b>{w.slice(1)} </span>
          : <span key={i}>{w} </span>)}
      </p>
      <p className="count">Tap each letter to see what it stands for. {n} of {s.items.length}{n === s.items.length ? '. Now try saying it out loud!' : ''}</p>
      <div className="mtiles">
        {s.items.map(([l, t, m], i) => (
          <button key={i} type="button" className={`mtile${open[i] ? ' open' : ''}`} aria-expanded={!!open[i]} onClick={() => setOpen(v => ({ ...v, [i]: true }))}>
            <span className="ml">{l}</span>
            {open[i] ? <span className="mt"><b>{t}</b><small>{m}</small></span> : <span className="mt hid">?</span>}
          </button>
        ))}
      </div>
      {s.tip && <p className="mtip"><span aria-hidden="true">💡 </span>{s.tip}</p>}
    </div>
  )
}

export function Cycle({ s }) {
  return (
    <div className="cycle">
      <h2>{s.title}</h2>
      <ol className="cchain">
        {s.steps.map((t, i) => <li key={i} style={{ animationDelay: `${i * 0.12}s` }}><span className="cn">{i + 1}</span>{t}</li>)}
      </ol>
      <p className="cloop"><span aria-hidden="true">↻ </span>…and then it starts all over again from step 1, round and round.</p>
      {s.note && <p className="cnote">{s.note}</p>}
    </div>
  )
}

export function Pipeline({ s }) {
  const layers = [...s.layers].reverse()
  return (
    <div className="pipeline">
      <h2>{s.title}</h2>
      <p className="count">Start at the bottom and read upwards.</p>
      <div className="players">
        {layers.map(([name, desc, an], i) => (
          <div key={i}>
            <div className={`player lv${layers.length - i}`}>
              <b>{name}</b><p>{desc}</p>
              {an && <span className="pan">It’s like {an}</span>}
            </div>
            {i < layers.length - 1 && <div className="parrow" aria-hidden="true">▲</div>}
          </div>
        ))}
      </div>
    </div>
  )
}

export function Versus({ s }) {
  const side = (x, c) => (
    <div className={`vside ${c}`}>
      <b>{x.name}</b>
      <ul>{x.points.map((p, i) => <li key={i}>{p}</li>)}</ul>
    </div>
  )
  return (
    <div className="versus">
      <h2>{s.title}</h2>
      <div className="vgrid">{side(s.left, 'l')}<span className="vs" aria-hidden="true">VS</span>{side(s.right, 'r')}</div>
      {s.verdict && <p className="verdict"><b>The takeaway: </b>{s.verdict}</p>}
    </div>
  )
}

export function Fat({ s }) {
  return (
    <div className="fat">
      <h2>{s.title}</h2>
      <div className="fgrid">
        <figure>
          <svg viewBox="0 0 200 220" role="img" aria-label="Load: body weight presses down on the knee">
            <defs><marker id="ah" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" refX="7" refY="7" orient="auto"><path d="M0,0 L14,7 L0,14z" fill="#ff5c9a" /></marker></defs>
            <rect x="80" y="70" width="40" height="60" rx="18" fill="#ffe3ef" stroke="#e8a9c4" strokeWidth="3" />
            <rect x="80" y="134" width="40" height="70" rx="16" fill="#ffe3ef" stroke="#e8a9c4" strokeWidth="3" />
            <ellipse cx="100" cy="132" rx="26" ry="10" fill="#ff9cc7" opacity=".7" />
            <g className="fload">
              <rect x="66" y="6" width="68" height="34" rx="8" fill="#b892ff" />
              <text x="100" y="29" textAnchor="middle" fontSize="16" fontWeight="800" fill="#fff">+ kg</text>
              <line x1="100" y1="42" x2="100" y2="64" stroke="#ff5c9a" strokeWidth="5" markerEnd="url(#ah)" />
            </g>
            <text x="150" y="136" fontSize="13" fontWeight="800" fill="#ff5c9a">squish!</text>
          </svg>
          <figcaption><b>1. Load</b>More body weight presses harder on the cartilage with every step you take.</figcaption>
        </figure>
        <figure>
          <svg viewBox="0 0 200 220" role="img" aria-label="Chemistry: a fat cell sends adipokines through the blood to the knee">
            <circle cx="50" cy="60" r="34" fill="#fff3c4" stroke="#f0c94a" strokeWidth="3" />
            <circle cx="50" cy="60" r="12" fill="#ffe07a" />
            <text x="50" y="112" textAnchor="middle" fontSize="12" fontWeight="800" fill="#8a6f7e">fat cell</text>
            <path d="M84 70 C 120 80, 110 140, 140 150" fill="none" stroke="#ff9cc7" strokeWidth="10" strokeLinecap="round" opacity=".5" />
            <g>{[0, 1, 2, 3].map(k => (
              <circle key={k} r="6" fill="#ff5c9a">
                <animateMotion dur="2s" begin={`-${k * 0.5}s`} repeatCount="indefinite" path="M84 70 C 120 80, 110 140, 140 150" />
              </circle>
            ))}</g>
            <ellipse cx="160" cy="168" rx="30" ry="22" fill="#ffe3ef" stroke="#e8a9c4" strokeWidth="3" />
            <text x="160" y="173" textAnchor="middle" fontSize="13" fontWeight="800" fill="#3b2a35">knee</text>
            <text x="100" y="212" textAnchor="middle" fontSize="12" fontWeight="800" fill="#ff5c9a">adipokines (e.g. leptin)</text>
          </svg>
          <figcaption><b>2. Chemistry</b>Fat cells send out messengers called adipokines that keep the joint inflamed.</figcaption>
        </figure>
      </div>
    </div>
  )
}

export function SlideView({ s }) {
  switch (s.type) {
    case 'memory': return <Memory s={s} />
    case 'cycle': return <Cycle s={s} />
    case 'pipeline': return <Pipeline s={s} />
    case 'versus': return <Versus s={s} />
    case 'fat': return <Fat s={s} />
    case 'talk': return <Talk s={s} />
    case 'knee': return <Knee s={s} />
    case 'pain': return <Pain s={s} />
    case 'abtest': return <ABTest s={s} />
    case 'flip': return <Flip s={s} />
    case 'bars': return <Bars s={s} />
    case 'pyramid': return <Pyramid s={s} />
    case 'grid': return <Grid s={s} />
    case 'split': return <Split s={s} />
    case 'table': return <Table s={s} />
    case 'abbr': return <Abbr s={s} />
    default: return null
  }
}
