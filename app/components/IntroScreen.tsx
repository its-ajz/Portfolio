'use client'

import { useEffect, useState } from 'react'
import { useIsMobile } from '../hooks/useIsMobile'
import { ALL_PROJECTS, ZONE_COLORS, ProjectData } from '../data/project'

// The first thing anyone sees. Order = priority, so put the strongest first.
// `hook` is the one-line pitch on the card; the full write-up lives in the modal.
const FEATURED: { id: string; hook: string }[] = [
  { id: 'ripple',        hook: 'A 6ft wall of flowers that bloom when you wave. I PM\'d a team of seven from sketch to Demo Day.' },
  { id: 'band-together', hook: 'A walk-through song for a 3,000-person festival. Half the wiring died 2 hours before (it still shipped).' },
  { id: 'xr-mural',      hook: 'Throw paper planes at a real mural on Vision Pro. I built the hand tracking.' },
]

const CYAN = '#00E5FF'

// Line-drawn version of the site's jellyfish. It's the same one you follow
// through the ocean once you dive in.
function Jelly({ size }: { size: number }) {
  const tentacles = [44, 62, 80, 100, 120, 138, 156]
  return (
    <svg
      className="jelly"
      viewBox="0 0 200 340"
      width={size}
      height={size * 1.7}
      aria-hidden
      style={{ overflow: 'visible' }}
    >
      <defs>
        <radialGradient id="bellFill" cx="50%" cy="35%" r="65%">
          <stop offset="0%" stopColor={CYAN} stopOpacity="0.22" />
          <stop offset="70%" stopColor={CYAN} stopOpacity="0.06" />
          <stop offset="100%" stopColor={CYAN} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* tentacles */}
      {tentacles.map((x, i) => {
        const len = 200 + ((i * 37) % 70)
        const w = 6 + ((i * 13) % 8)
        return (
          <g key={x} className="tentacle" style={{
            transformOrigin: `${x}px 94px`,
            animationDuration: `${4.5 + (i % 3) * 1.3}s`,
            animationDelay: `${-i * 0.7}s`,
          }}>
            <path
              d={`M${x},94 C${x - w},${94 + len * 0.3} ${x + w},${94 + len * 0.6} ${x - w / 2},${94 + len}`}
              fill="none" stroke={CYAN} strokeOpacity={0.35 + (i % 2) * 0.15}
              strokeWidth={i % 2 ? 1 : 0.7} strokeLinecap="round"
            />
          </g>
        )
      })}

      {/* oral arms */}
      {[88, 100, 112].map((x, i) => (
        <g key={x} className="tentacle" style={{
          transformOrigin: `${x}px 96px`,
          animationDuration: `${6 + i}s`,
          animationDelay: `${-i * 1.1}s`,
        }}>
          <path
            d={`M${x},96 C${x + 10},130 ${x - 12},160 ${x + 4},195 C${x + 12},215 ${x - 6},232 ${x},250`}
            fill="none" stroke={CYAN} strokeOpacity="0.55" strokeWidth="2.2" strokeLinecap="round"
          />
        </g>
      ))}

      {/* bell */}
      <g className="bell" style={{ transformOrigin: '100px 92px' }}>
        <path
          d="M28,92 C28,42 62,16 100,16 C138,16 172,42 172,92
             C163,98 154,93 145,99 C136,93 127,99 118,95 C109,100 100,95 91,100
             C82,95 73,100 64,95 C55,99 46,94 38,98 C33,95 30,94 28,92 Z"
          fill="url(#bellFill)" stroke={CYAN} strokeOpacity="0.85" strokeWidth="1.6"
        />
        {/* ribs */}
        {[52, 76, 100, 124, 148].map((x) => (
          <path key={x}
            d={`M100,22 Q${100 + (x - 100) * 0.55},45 ${x},94`}
            fill="none" stroke={CYAN} strokeOpacity="0.22" strokeWidth="0.8"
          />
        ))}
        <ellipse cx="100" cy="58" rx="20" ry="11" fill={CYAN} fillOpacity="0.12" stroke={CYAN} strokeOpacity="0.3" strokeWidth="0.8" />
      </g>
    </svg>
  )
}

export default function IntroScreen({
  onEnter,
  onClickStart,
}: {
  onEnter: () => void
  // Fires the instant the click lands, ahead of onEnter (which waits for the
  // fade-out) — gives Scene's mount + WebGL init a head start.
  onClickStart: () => void
}) {
  const [phase, setPhase] = useState<'hidden' | 'visible' | 'leaving'>('hidden')
  const isMobile = useIsMobile()

  const featured = FEATURED
    .map(f => {
      const p = ALL_PROJECTS.find(x => x.id === f.id)
      return p ? { project: p, hook: f.hook } : null
    })
    .filter((x): x is { project: ProjectData; hook: string } => x !== null)

  useEffect(() => {
    const t = setTimeout(() => setPhase('visible'), 50)
    return () => clearTimeout(t)
  }, [])

  // Enter = dive in, but only when focus isn't on a card or link
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const onBody = document.activeElement === document.body
      if (e.key === 'Enter' && onBody) document.getElementById('intro-enter')?.click()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const enter = () => {
    if (phase !== 'visible') return
    setPhase('leaving')
    onClickStart()
    setTimeout(onEnter, 600)
  }

  const open = (project: ProjectData) => {
    window.dispatchEvent(new CustomEvent('open-project', { detail: project }))
  }

  const fade = (delay: number) => ({
    opacity: phase === 'visible' ? 1 : 0,
    transform: phase === 'visible' ? 'translateY(0)' : 'translateY(14px)',
    transition: `opacity 1s ease ${delay}s, transform 1s ease ${delay}s`,
  })

  const rule = (delay: number, margin: string) => (
    <div style={{
      width: '40px', height: '1px', background: 'rgba(0,229,255,0.4)',
      margin, opacity: phase === 'visible' ? 1 : 0, transition: `opacity 1s ease ${delay}s`,
    }} />
  )

  return (
    <div
      style={{
        position: 'fixed', inset: 0,
        background: '#020818',
        zIndex: 1000,
        overflowY: 'auto',
        overflowX: 'hidden',
        opacity: phase === 'leaving' ? 0 : 1,
        transition: 'opacity 0.6s ease',
        fontFamily: 'var(--font-dm-sans)',
      }}
    >
      {/* the jellyfish, drifting beside the intro */}
      <div aria-hidden style={{
        position: 'absolute',
        right: isMobile ? '-30px' : 'max(4vw, calc(50% - 560px))',
        top: isMobile ? '18px' : '4vh',
        opacity: phase === 'visible' ? (isMobile ? 0.45 : 1) : 0,
        transition: 'opacity 2s ease 0.4s',
        pointerEvents: 'none',
      }}>
        <div className="drift">
          <Jelly size={isMobile ? 110 : 170} />
        </div>
      </div>

      <div style={{
        position: 'relative',
        maxWidth: '1120px',
        margin: '0 auto',
        padding: isMobile ? '40px 20px 40px' : '6vh 40px 40px',
      }}>
        {/* name block, same as the old splash screen */}
        <div style={{ ...fade(0) }}>
          {rule(0.1, '0 0 22px')}
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{
              width: '46px', height: '46px', borderRadius: '50%',
              overflow: 'hidden', border: '1.5px solid rgba(0,229,255,0.3)', flexShrink: 0,
            }}>
              <img
                src="https://i.imgur.com/UbSen9R.jpeg"
                alt="Anjali Zalani"
                style={{ width: '100%', height: '100%', objectFit: 'cover', transform: 'scale(2.0) translate(3%, 16%)' }}
              />
            </div>
            <div>
              <div style={{ fontSize: '20px', fontWeight: 300, color: 'white', lineHeight: 1.2 }}>
                Anjali Zalani
                <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.3)', marginLeft: '8px' }}>an-jelly(fish)</span>
              </div>
              <div style={{ fontSize: '12px', color: CYAN, opacity: 0.75, marginTop: '3px' }}>
                Technical producer · XR developer · Experience designer
              </div>
            </div>
          </div>
        </div>

        {/* statement */}
        <div style={{ maxWidth: '760px', marginTop: isMobile ? '28px' : '4.5vh', ...fade(0.15) }}>
          <h1 style={{
            fontSize: isMobile ? '30px' : 'clamp(34px, 3.6vw, 50px)',
            fontWeight: 300, color: 'white', lineHeight: 1.15,
            letterSpacing: '-0.01em', margin: 0,
          }}>
            I build and produce digital and physical immersive experiences.
          </h1>
          <p style={{
            fontSize: isMobile ? '15px' : '17px',
            color: 'rgba(255,255,255,0.5)', lineHeight: 1.5,
            margin: '14px 0 0', fontWeight: 300,
          }}>
            Here&apos;s some of my recent work.
          </p>
          {rule(0.3, '26px 0 0')}
        </div>

        {/* featured work */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)',
          gap: isMobile ? '14px' : '18px',
          marginTop: isMobile ? '26px' : '4vh',
        }}>
          {featured.map(({ project, hook }, i) => {
            const pc = ZONE_COLORS[project.category]
            return (
              <button
                key={project.id}
                onClick={() => open(project)}
                aria-label={`Open ${project.title}`}
                className="featured-card"
                style={{
                  display: 'flex', flexDirection: 'column',
                  textAlign: 'left', padding: 0,
                  background: 'rgba(4,13,36,0.9)',
                  border: `1px solid ${pc}22`,
                  borderRadius: '14px', overflow: 'hidden',
                  cursor: 'pointer', color: 'inherit',
                  ['--pc' as string]: pc,
                  opacity: phase === 'visible' ? 1 : 0,
                  transitionDelay: phase === 'visible' ? `${0.3 + i * 0.1}s` : '0s',
                }}
              >
                <div style={{
                  position: 'relative', width: '100%',
                  aspectRatio: '16 / 10',
                  overflow: 'hidden', background: '#07122b',
                }}>
                  {project.previewVideo ? (
                    <video className="card-media" src={project.previewVideo} poster={project.images[0]} autoPlay muted loop playsInline />
                  ) : (
                    <img className="card-media" src={project.images[0]} alt="" />
                  )}
                  {project.status === 'in-progress' && (
                    <span className="pill" style={{ top: '10px', left: '10px', background: '#FFD27A', color: '#020818' }}>In progress</span>
                  )}
                  {project.videoLink && !project.previewVideo && (
                    <span className="pill" style={{ bottom: '10px', left: '10px' }}>▶ Video</span>
                  )}
                </div>
                <div style={{ padding: isMobile ? '14px 16px 16px' : '16px 18px 18px' }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '10px' }}>
                    {project.tags.slice(0, 2).map(tag => (
                      <span key={tag} style={{
                        fontSize: '10px', padding: '3px 9px', borderRadius: '10px',
                        background: `${pc}18`, border: `1px solid ${pc}44`, color: pc,
                      }}>{tag}</span>
                    ))}
                  </div>
                  <div style={{ fontSize: '17px', fontWeight: 400, color: 'white', lineHeight: 1.25 }}>
                    {project.title.split(':')[0]}
                    <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.35)', marginLeft: '8px', fontWeight: 300 }}>
                      {project.role}
                    </span>
                  </div>
                  <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.55)', lineHeight: 1.55, marginTop: '8px' }}>
                    {hook}
                  </div>
                </div>
              </button>
            )
          })}
        </div>

        {/* dive in: the site's own scroll hint */}
        <button
          id="intro-enter"
          onClick={enter}
          className="dive"
          style={{
            display: 'flex', alignItems: 'center', gap: '16px',
            margin: isMobile ? '30px auto 0' : '4.5vh auto 0',
            background: 'none', border: 'none', cursor: 'pointer',
            fontFamily: 'inherit', padding: '6px 10px',
            ...fade(0.7),
          }}
        >
          <span style={{
            width: '24px', height: '38px', flexShrink: 0,
            border: '2px solid rgba(0,229,255,0.6)', borderRadius: '12px', position: 'relative',
          }}>
            <span className="wheel" style={{
              width: '4px', height: '8px', borderRadius: '2px', background: CYAN,
              position: 'absolute', left: '50%', top: '5px', boxShadow: `0 0 6px ${CYAN}`,
            }} />
          </span>
          <span style={{ textAlign: 'left' }}>
            <span className="dive-text" style={{ display: 'block', fontSize: '16px', color: 'rgba(255,255,255,0.75)' }}>
              Follow the jellyfish
            </span>
            <span style={{ display: 'block', fontSize: '12px', color: 'rgba(255,255,255,0.35)', marginTop: '2px' }}>
              into the 3D ocean with everything else I&apos;ve made
            </span>
          </span>
        </button>
      </div>

      <style>{`
        .drift { animation: drift 9s ease-in-out infinite; }
        @keyframes drift {
          0%, 100% { transform: translate(0, 0) rotate(-3deg); }
          50%      { transform: translate(-10px, -22px) rotate(3deg); }
        }
        .jelly { filter: drop-shadow(0 0 6px rgba(0,229,255,0.45)); }
        .jelly .bell { animation: pulse 2.8s ease-in-out infinite; }
        @keyframes pulse {
          0%, 100% { transform: scale(1, 1); }
          22%      { transform: scale(0.86, 1.07); }
          48%      { transform: scale(1.04, 0.96); }
        }
        .jelly .tentacle { animation-name: sway; animation-timing-function: ease-in-out;
          animation-iteration-count: infinite; animation-direction: alternate; }
        @keyframes sway { from { transform: rotate(-4deg); } to { transform: rotate(4deg); } }

        .featured-card { font-family: inherit; transition: opacity 1s ease, border-color .25s, transform .25s; }
        .featured-card:hover, .featured-card:focus-visible { outline: none; border-color: var(--pc); transform: translateY(-3px); }
        .card-media { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform .6s ease; }
        .featured-card:hover .card-media { transform: scale(1.04); }
        .pill { position: absolute; font-size: 11px; color: white; background: rgba(2,8,24,0.7);
          border-radius: 999px; padding: 3px 9px; font-weight: 500; }

        .wheel { animation: wheelScroll 1.3s ease-in-out infinite; }
        @keyframes wheelScroll {
          0%   { transform: translateX(-50%) translateY(0);    opacity: 1; }
          80%  { transform: translateX(-50%) translateY(14px); opacity: 0; }
          100% { transform: translateX(-50%) translateY(0);    opacity: 0; }
        }
        .dive:hover .dive-text, .dive:focus-visible .dive-text { color: ${CYAN} !important; }
        .dive:focus-visible { outline: 1px solid rgba(0,229,255,0.4); border-radius: 12px; }

        @media (prefers-reduced-motion: reduce) {
          .drift, .jelly .bell, .jelly .tentacle, .wheel { animation: none !important; }
        }
      `}</style>
    </div>
  )
}
