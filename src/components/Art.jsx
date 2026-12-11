// Original illustrations: Mochi the bunny mascot, sparkles, and the interactive knee.

export function Mochi({ mood = 'happy', size = 96 }) {
  // An original pink bunny. mood: happy | think | cheer
  return (
    <svg className={`mochi mochi-${mood}`} width={size} height={size} viewBox="0 0 120 120" aria-hidden="true">
      <ellipse cx="60" cy="112" rx="30" ry="5" fill="rgba(214,80,140,.18)" />
      {/* ears */}
      <g className="ears">
        <path d="M38 52 C26 22 30 4 40 4 C50 4 52 26 50 50 Z" fill="#fff" stroke="#f3a6c8" strokeWidth="2.5" />
        <path d="M40 46 C33 26 35 12 40 12 C45 12 46 28 45 46 Z" fill="#ffc6dd" />
        <path d="M82 52 C94 22 90 4 80 4 C70 4 68 26 70 50 Z" fill="#fff" stroke="#f3a6c8" strokeWidth="2.5" />
        <path d="M80 46 C87 26 85 12 80 12 C75 12 74 28 75 46 Z" fill="#ffc6dd" />
      </g>
      {/* body + head */}
      <ellipse cx="60" cy="96" rx="24" ry="16" fill="#fff" stroke="#f3a6c8" strokeWidth="2.5" />
      <circle cx="60" cy="68" r="30" fill="#fff" stroke="#f3a6c8" strokeWidth="2.5" />
      {/* eyes */}
      {mood === 'cheer' ? (
        <g stroke="#3b2a35" strokeWidth="3" fill="none" strokeLinecap="round">
          <path d="M43 66 Q48 60 53 66" /><path d="M67 66 Q72 60 77 66" />
        </g>
      ) : (
        <g fill="#3b2a35">
          <ellipse cx="48" cy="66" rx="4" ry={mood === 'think' ? 3 : 5} />
          <ellipse cx="72" cy="66" rx="4" ry={mood === 'think' ? 3 : 5} />
          <circle cx="49.5" cy="64" r="1.4" fill="#fff" /><circle cx="73.5" cy="64" r="1.4" fill="#fff" />
        </g>
      )}
      <ellipse cx="40" cy="76" rx="6" ry="3.5" fill="#ffb3cf" opacity=".8" />
      <ellipse cx="80" cy="76" rx="6" ry="3.5" fill="#ffb3cf" opacity=".8" />
      <path d="M56 76 Q60 80 64 76" stroke="#3b2a35" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      {/* little plaster */}
      <g transform="rotate(-20 88 92)">
        <rect x="80" y="88" width="16" height="7" rx="3.5" fill="#ffe0ec" stroke="#f3a6c8" strokeWidth="1.5" />
        <circle cx="86" cy="91.5" r=".9" fill="#f3a6c8" /><circle cx="90" cy="91.5" r=".9" fill="#f3a6c8" />
      </g>
      {/* hair clip star */}
      <path d="M78 42 l2.6 5.4 5.9 .8 -4.3 4.1 1 5.9 -5.2 -2.8 -5.2 2.8 1 -5.9 -4.3 -4.1 5.9 -.8z" fill="#ffd34d" stroke="#f0a92a" strokeWidth="1" />
    </svg>
  )
}

export function Sparkle({ size = 18, color = '#ff7eb6', className = '' }) {
  return (
    <svg className={`sparkle ${className}`} width={size} height={size} viewBox="0 0 20 20" aria-hidden="true">
      <path d="M10 0 C11 7 13 9 20 10 C13 11 11 13 10 20 C9 13 7 11 0 10 C7 9 9 7 10 0Z" fill={color} />
    </svg>
  )
}

export function Star({ on = true, size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2l2.9 6.2 6.8.8-5 4.7 1.3 6.7L12 17.1 6 20.4l1.3-6.7-5-4.7 6.8-.8z"
        fill={on ? '#ffcf3f' : '#f3dbe6'} stroke={on ? '#f0a020' : '#e8c3d4'} strokeWidth="1.2" strokeLinejoin="round" />
    </svg>
  )
}

export function Heart({ size = 16, color = '#ff5c9a' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 21s-7.5-4.6-9.5-9.3C1 8 3.4 4.5 7 4.5c2.1 0 3.6 1.1 5 3 1.4-1.9 2.9-3 5-3 3.6 0 6 3.5 4.5 7.2C19.5 16.4 12 21 12 21z" fill={color} />
    </svg>
  )
}

// Interactive knee. mode: healthy | oa. active: part id to highlight. onPick(id)
export function KneeSVG({ mode, active, onPick }) {
  const oa = mode === 'oa'
  const T = oa ? 212 : 222 // tibia plateau top
  const hl = id => (active === id ? ' hl' : '')
  const pick = id => () => onPick && onPick(id)
  const keyPick = id => e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onPick && onPick(id) } }
  const P = (id, children, label) => (
    <g className={`part${hl(id)}`} onClick={pick(id)} onKeyDown={keyPick(id)} tabIndex={0} role="button" aria-label={label}>{children}</g>
  )
  const quadW = oa ? 16 : 34
  return (
    <svg className="knee" viewBox="20 0 260 380" role="img" aria-label={oa ? 'Knee with osteoarthritis' : 'Healthy knee'}>
      {/* synovium / capsule */}
      {P('syn', <ellipse cx="150" cy="207" rx={oa ? 112 : 102} ry={oa ? 62 : 52}
        fill={oa ? '#ffe1d4' : '#eaf4ff'} stroke={oa ? '#ff7a45' : '#9cc9f0'} strokeWidth={oa ? 7 : 3} />, 'Synovium')}
      {/* quadriceps */}
      {P('quad', <g>
        <path d={`M108 8 C${108 - quadW * 1.5} 50 ${108 - quadW} 110 104 150 L108 150 Z`} fill="#ffb1c5" stroke="#e86f93" strokeWidth="2" />
        <path d={`M192 8 C${192 + quadW * 1.5} 50 ${192 + quadW} 110 196 150 L192 150 Z`} fill="#ffb1c5" stroke="#e86f93" strokeWidth="2" />
      </g>, 'Quadriceps')}
      {/* femur */}
      {P('femur', <path d="M110 0 L110 122 C58 132 56 196 96 200 C116 202 130 186 150 188 C170 186 184 202 204 200 C244 196 242 132 190 122 L190 0 Z"
        fill="#fbf0d9" stroke="#b99a62" strokeWidth="2.5" />, 'Femur')}
      {/* tibia */}
      {P('tibia', <path d={`M58 ${T} L242 ${T} C242 ${T + 52} 202 ${T + 62} 194 ${T + 88} L194 380 L106 380 L106 ${T + 88} C98 ${T + 62} 58 ${T + 52} 58 ${T} Z`}
        fill="#fbf0d9" stroke="#b99a62" strokeWidth="2.5" />, 'Tibia')}
      {/* subchondral sclerosis */}
      {oa && P('scl', <g fill="#d9bd85">
        <rect x="64" y={T + 1} width="78" height="14" rx="3" />
        <ellipse cx="100" cy="186" rx="34" ry="11" />
      </g>, 'Subchondral sclerosis')}
      {/* joint space marker */}
      {P('space', <rect x="70" y={oa ? 204 : 204} width="160" height={oa ? 4 : 8} fill="transparent" stroke="none" className="spacehit" />, 'Joint space')}
      {/* cartilage */}
      {P('cart', oa ? <g fill="#8cc2f2" stroke="#3f86c9" strokeWidth="1.2">
        <rect x="76" y="200" width="16" height="4" rx="1.5" /><rect x="112" y="200" width="12" height="4" rx="1.5" />
        <rect x="166" y="200" width="56" height="4" rx="1.5" />
        <rect x="68" y={T - 4} width="18" height="4" rx="1.5" /><rect x="118" y={T - 4} width="14" height="4" rx="1.5" />
        <rect x="160" y={T - 4} width="72" height="4" rx="1.5" />
      </g> : <g fill="#8cc2f2" stroke="#3f86c9" strokeWidth="1.2">
        <rect x="70" y="194" width="64" height="10" rx="4" /><rect x="166" y="194" width="64" height="10" rx="4" />
        <rect x="62" y={T - 10} width="176" height="10" rx="4" />
      </g>, 'Cartilage')}
      {/* osteophytes */}
      {oa && P('osteo', <g fill="#fbf0d9" stroke="#b99a62" strokeWidth="2">
        <path d={`M58 ${T} L40 ${T + 4} L58 ${T + 20} Z`} /><path d={`M242 ${T} L260 ${T + 3} L242 ${T + 20} Z`} />
        <path d="M66 168 L46 160 L62 186 Z" /><path d="M234 168 L254 160 L238 186 Z" />
      </g>, 'Osteophytes')}
    </svg>
  )
}
