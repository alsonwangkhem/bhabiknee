import { useEffect, useState } from 'react'
import { STAGES } from './content.js'
import { SlideView } from './components/Slides.jsx'
import { Mochi, Sparkle, Star, Heart } from './components/Art.jsx'

const KEY = 'knee-quest-v1'
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || { done: {}, name: '' } } catch { return { done: {}, name: '' } } }

export default function App() {
  const [save, setSave] = useState(load)
  const [view, setView] = useState({ screen: 'map' })
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(save)) } catch { /* private mode */ } }, [save])
  useEffect(() => { window.scrollTo({ top: 0 }) }, [view])

  const doneCount = Object.keys(save.done).length
  const totalStars = Object.values(save.done).reduce((a, b) => a + b, 0)
  const unlocked = id => id === 1 || !!save.done[id - 1]

  const finish = (id, stars) => {
    setSave(s => ({ ...s, done: { ...s.done, [id]: Math.max(stars, s.done[id] || 0) } }))
    setView({ screen: 'reward', id, stars })
  }

  return (
    <div className="app">
      <Bg />
      <header className="top">
        <button type="button" className="brand" onClick={() => setView({ screen: 'map' })}>
          <Heart size={18} /> BhabiKnee
        </button>
        <div className="hud">
          <span className="pill-hud"><Star size={18} /> {totalStars}/30</span>
          <button type="button" className="pill-hud btn" onClick={() => setView({ screen: 'binder' })}>Photocards {doneCount}/10</button>
        </div>
      </header>

      {view.screen === 'map' && <MapScreen save={save} unlocked={unlocked} open={id => setView({ screen: 'stage', id })} cert={() => setView({ screen: 'cert' })} reset={() => setSave({ done: {}, name: save.name })} />}
      {view.screen === 'stage' && <StageScreen key={view.id} stage={STAGES[view.id - 1]} onExit={() => setView({ screen: 'map' })} onDone={finish} />}
      {view.screen === 'reward' && <Reward stage={STAGES[view.id - 1]} stars={view.stars}
        next={view.id < 10 ? () => setView({ screen: 'stage', id: view.id + 1 }) : () => setView({ screen: 'cert' })}
        map={() => setView({ screen: 'map' })} />}
      {view.screen === 'binder' && <Binder save={save} back={() => setView({ screen: 'map' })} />}
      {view.screen === 'cert' && <Cert save={save} setName={name => setSave(s => ({ ...s, name }))} back={() => setView({ screen: 'map' })} />}
    </div>
  )
}

function Bg() {
  return (
    <div className="bg" aria-hidden="true">
      {Array.from({ length: 14 }, (_, i) => (
        <Sparkle key={i} size={10 + (i % 4) * 6} color={['#ff9cc7', '#c9a7ff', '#ffd36b', '#8fd3ff'][i % 4]} className={`bgs s${i}`} />
      ))}
    </div>
  )
}

function MapScreen({ save, unlocked, open, cert, reset }) {
  const done = Object.keys(save.done).length
  const nextId = STAGES.find(s => !save.done[s.id])?.id
  return (
    <main className="map">
      <section className="hero">
        <Mochi mood={done === 10 ? 'cheer' : 'happy'} size={110} />
        <div>
          <h1>BhabiKnee</h1>
          <p>Welcome! Here you’ll learn all about knee osteoarthritis and how it’s treated, in 10 bite-sized stages. Finish each one to win a photocard to keep.</p>
          <div className="prog" role="progressbar" aria-valuemin={0} aria-valuemax={10} aria-valuenow={done}>
            <i style={{ width: `${done * 10}%` }} />
          </div>
          <p className="progtxt">{done === 10 ? 'You cleared every stage!' : `${done} of 10 stages cleared`}</p>
        </div>
      </section>

      <ol className="path">
        {STAGES.map((s, i) => {
          const ok = unlocked(s.id); const st = save.done[s.id]
          return (
            <li key={s.id} className={`node ${i % 2 ? 'r' : 'l'}${st ? ' clear' : ''}${s.id === nextId ? ' next' : ''}`}>
              <button type="button" disabled={!ok} onClick={() => open(s.id)} aria-label={`Stage ${s.id}: ${s.title}${ok ? '' : ' (locked)'}`}>
                <span className="num">{ok ? s.id : <Lock />}</span>
                <span className="txt"><b>{s.title}</b><small>{s.tagline}</small>
                  {st ? <span className="stars">{[1, 2, 3].map(k => <Star key={k} on={k <= st} size={16} />)}</span> : s.id === nextId ? <span className="play">Play</span> : null}
                </span>
              </button>
            </li>
          )
        })}
      </ol>

      <div className="mapfoot">
        {done === 10 && <button type="button" className="go big" onClick={cert}>See your certificate</button>}
        {done > 0 && <RestartBtn reset={reset} />}
      </div>
    </main>
  )
}

function RestartBtn({ reset }) {
  const [ask, setAsk] = useState(false)
  return ask
    ? <span className="confirm">This will erase all your stars and photocards. Are you sure? <button type="button" className="ghost" onClick={() => { reset(); setAsk(false) }}>Yes, restart</button><button type="button" className="ghost" onClick={() => setAsk(false)}>Cancel</button></span>
    : <button type="button" className="ghost" onClick={() => setAsk(true)}>Restart progress</button>
}

function Lock() {
  return <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="10" rx="3" fill="#e9c6d6" /><path d="M8 10V7a4 4 0 018 0v3" stroke="#e9c6d6" strokeWidth="2.5" fill="none" /></svg>
}

function StageScreen({ stage, onExit, onDone }) {
  const [i, setI] = useState(0)
  const [phase, setPhase] = useState('learn') // learn | quiz
  const total = stage.slides.length
  return (
    <main className="stage">
      <div className="stagehead">
        <button type="button" className="ghost" onClick={onExit}>← Map</button>
        <div className="stagetitle"><small>Stage {stage.id}</small><b>{stage.title}</b></div>
        <div className="steps" aria-label="Progress in this stage">
          {stage.slides.map((_, k) => <span key={k} className={phase === 'quiz' || k <= i ? 'on' : ''} />)}
          <span className={`q${phase === 'quiz' ? ' on' : ''}`}>Q</span>
        </div>
      </div>
      {phase === 'learn' ? (
        <>
          <div className="card slide" key={i}><SlideView s={stage.slides[i]} /></div>
          <div className="navrow">
            <button type="button" className="ghost" disabled={i === 0} onClick={() => setI(i - 1)}>Back</button>
            {i < total - 1
              ? <button type="button" className="go" onClick={() => setI(i + 1)}>Next</button>
              : <button type="button" className="go" onClick={() => setPhase('quiz')}>Start quiz</button>}
          </div>
        </>
      ) : <Quiz stage={stage} onDone={stars => onDone(stage.id, stars)} />}
    </main>
  )
}

function Quiz({ stage, onDone }) {
  const [k, setK] = useState(0)
  const [pick, setPick] = useState(null)
  const [wrong, setWrong] = useState(0)
  const [tried, setTried] = useState([])
  const q = stage.quiz[k]
  const right = pick === q.a
  const choose = idx => {
    if (right) return
    setPick(idx)
    if (idx !== q.a && !tried.includes(idx)) { setWrong(w => w + 1); setTried(t => [...t, idx]) }
  }
  const next = () => {
    if (k < stage.quiz.length - 1) { setK(k + 1); setPick(null); setTried([]) }
    else onDone(Math.max(1, 3 - wrong))
  }
  return (
    <div className="card quiz">
      <p className="qcount">Question {k + 1} of {stage.quiz.length}</p>
      <h2>{q.q}</h2>
      <div className="opts">
        {q.options.map((o, idx) => (
          <button key={idx} type="button"
            className={`opt${tried.includes(idx) ? ' bad' : ''}${right && idx === q.a ? ' good' : ''}`}
            onClick={() => choose(idx)} disabled={right || tried.includes(idx)}>{o}</button>
        ))}
      </div>
      <div className="feedback" aria-live="polite">
        {pick !== null && (right
          ? <div className="ok"><Mochi mood="cheer" size={54} /><div><b>Yes, that’s right!</b><p>{q.why}</p></div></div>
          : <div className="no"><Mochi mood="think" size={54} /><div><b>Not quite, but that’s okay! Have another try.</b></div></div>)}
      </div>
      {right && <button type="button" className="go" onClick={next}>{k < stage.quiz.length - 1 ? 'Next question' : 'Finish stage'}</button>}
    </div>
  )
}

function Photocard({ stage, small }) {
  return (
    <div className={`pcard${small ? ' small' : ''}`}>
      <div className="holo" />
      <div className="pctop"><span>Stage {String(stage.id).padStart(2, '0')}</span><Heart size={14} color="#fff" /></div>
      <div className="pcart"><Mochi mood="cheer" size={small ? 60 : 96} /></div>
      <div className="pccn" lang="zh-CN">{stage.card.cn}</div>
      <div className="pcpy">{stage.card.pinyin}</div>
      <div className="pcen">{stage.card.en}</div>
      {!small && <p className="pcfact">{stage.card.fact}</p>}
    </div>
  )
}

function Confetti() {
  return (
    <div className="confetti" aria-hidden="true">
      {Array.from({ length: 36 }, (_, i) => (
        <i key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i % 9) * 0.12}s`, background: ['#ff7eb6', '#ffd34d', '#b892ff', '#7fd1ff', '#ffb3cf'][i % 5] }} />
      ))}
    </div>
  )
}

function Reward({ stage, stars, next, map }) {
  return (
    <main className="reward">
      <Confetti />
      <h1>Stage {stage.id} cleared!</h1>
      <div className="bigstars">{[1, 2, 3].map(k => <Star key={k} on={k <= stars} size={44} />)}</div>
      <p>{stars === 3 ? 'Perfect, not a single mistake!' : stars === 2 ? 'Great job, you did so well!' : 'You did it! You can replay any time to try for 3 stars.'}</p>
      <p className="newcard">You unlocked a new photocard!</p>
      <Photocard stage={stage} />
      <div className="navrow">
        <button type="button" className="ghost" onClick={map}>Map</button>
        <button type="button" className="go" onClick={next}>{stage.id < 10 ? `Stage ${stage.id + 1}` : 'Get certificate'}</button>
      </div>
    </main>
  )
}

function Binder({ save, back }) {
  return (
    <main className="binder">
      <div className="stagehead"><button type="button" className="ghost" onClick={back}>← Map</button><div className="stagetitle"><b>Photocard binder</b></div><span /></div>
      <p className="center">Each card holds one key word from a stage, written in Chinese, pinyin and English.</p>
      <div className="bgrid">
        {STAGES.map(s => save.done[s.id]
          ? <Photocard key={s.id} stage={s} small />
          : <div key={s.id} className="pcard small empty"><span>Stage {s.id}</span><Lock /></div>)}
      </div>
    </main>
  )
}

function Cert({ save, setName, back }) {
  const done = Object.keys(save.done).length
  const stars = Object.values(save.done).reduce((a, b) => a + b, 0)
  return (
    <main className="certpage">
      <div className="stagehead"><button type="button" className="ghost" onClick={back}>← Map</button><span /><span /></div>
      {done < 10 ? <div className="card center"><Mochi mood="think" /><p>Finish all 10 stages to unlock your certificate. Only {10 - done} to go!</p></div> : <>
        <label className="namefield" htmlFor="nm">Your name on the certificate
          <input id="nm" value={save.name} onChange={e => setName(e.target.value)} placeholder="Type your name" maxLength={40} />
        </label>
        <div className="cert">
          <Sparkle className="c1" size={26} /><Sparkle className="c2" size={18} color="#b892ff" />
          <small>Certificate of completion</small>
          <h1>Knee OA Expert</h1>
          <p>This certifies that</p>
          <div className="cname">{save.name || 'Your name'}</div>
          <p>has cleared all 10 stages of BhabiKnee and can explain how exercise, weight loss and education help knee osteoarthritis, and why the other treatments are debated.</p>
          <div className="bigstars">{[1, 2, 3].map(k => <Star key={k} on={k <= Math.round(stars / 10)} size={34} />)}</div>
          <p className="cstars">{stars} of 30 stars</p>
          <Mochi mood="cheer" size={90} />
        </div>
      </>}
    </main>
  )
}
