'use client'

import { useEffect, useMemo, useState } from 'react'
import { useIsMobile } from '../hooks/useIsMobile'
import { ALL_PROJECTS, ZONE_COLORS, ProjectData } from '../data/project'

// The first thing anyone sees. Order = priority, so put the strongest first.
// `hook` is the one-line pitch on the card; the full write-up lives in the modal.
const FEATURED: { id: string; hook: string }[] = [
  { id: 'ripple',        hook: 'A 6ft wall of flowers that bloom when you wave. I PM\'d a team of seven from sketch to Demo Day.' },
  { id: 'band-together', hook: 'A walk-through song for a 3,000-person festival. Half the wiring died 2 hours before (it still shipped).' },
  { id: 'xr-mural',      hook: 'Throw paper planes at a real mural on Vision Pro. I built the hand tracking.' },
]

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

  // Drifting "marine snow" specks. Fixed seed so server and client match.
  const specks = useMemo(() => {
    let s = 7
    const rand = () => (s = (s * 9301 + 49297) % 233280) / 233280
    return Array.from({ length: 36 }, () => ({
      left: rand() * 100,
      size: 1 + rand() * 2.5,
      dur: 14 + rand() * 18,
      delay: -rand() * 30,
      drift: (rand() - 0.5) * 60,
      alpha: 0.25 + rand() * 0.5,
    }))
  }, [])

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
      {/* Ambient light: slow bioluminescent glows + drifting specks */}
      <div aria-hidden style={{ position: 'fixed', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
        <div className="glow glow-a" />
        <div className="glow glow-b" />
        <div className="glow glow-c" />
        {specks.map((p, i) => (
          <span
            key={i}
            className="speck"
            style={{
              left: `${p.left}%`,
              width: p.size, height: p.size,
              opacity: p.alpha,
              animationDuration: `${p.dur}s`,
              animationDelay: `${p.delay}s`,
              ['--drift' as string]: `${p.drift}px`,
            }}
          />
        ))}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(180deg, rgba(2,8,24,0) 55%, rgba(2,8,24,0.85) 100%)',
        }} />
      </div>

      {/* Top bar */}
      <div style={{
        position: 'relative',
        maxWidth: '1180px', margin: '0 auto',
        padding: isMobile ? '20px 20px 0' : '26px 40px 0',
        display: 'flex', alignItems: 'baseline', justifyContent: 'space-between',
        ...fade(0),
      }}>
        <div style={{ color: 'white', fontSize: '15px', fontWeight: 500 }}>
          Anjali Zalani
          <span style={{ color: 'rgba(255,255,255,0.35)', fontWeight: 400, marginLeft: '8px', fontSize: '13px' }}>
            an-jelly
          </span>
        </div>
        <a
          href="/Anjali-Zalani-Resume.pdf" target="_blank" rel="noopener noreferrer"
          className="text-link"
          style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px', textDecoration: 'none' }}
        >
          Resume ↗
        </a>
      </div>

      <div style={{
        position: 'relative',
        maxWidth: '1180px',
        margin: '0 auto',
        padding: isMobile ? '40px 20px 40px' : '7vh 40px 48px',
      }}>
        {/* Statement */}
        <div style={{ maxWidth: '900px', ...fade(0.1) }}>
          <h1 style={{
            fontSize: isMobile ? '34px' : 'clamp(40px, 4.4vw, 62px)',
            fontWeight: 300, color: 'white', lineHeight: 1.08,
            letterSpacing: '-0.025em', margin: 0,
          }}>
            I build and produce{' '}
            <span className="shimmer">digital and physical</span>{' '}
            immersive experiences.
          </h1>
          <p style={{
            fontSize: isMobile ? '16px' : '19px',
            color: 'rgba(255,255,255,0.55)', lineHeight: 1.5,
            margin: isMobile ? '14px 0 0' : '18px 0 0',
            fontWeight: 300,
          }}>
            Here&apos;s some of my recent work.
          </p>
        </div>

        {/* Featured work */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)',
          gap: isMobile ? '16px' : '22px',
          marginTop: isMobile ? '28px' : '5vh',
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
                  background: 'rgba(255,255,255,0.025)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '16px', overflow: 'hidden',
                  cursor: 'pointer', color: 'inherit',
                  ['--pc' as string]: pc,
                  opacity: phase === 'visible' ? 1 : 0,
                  transitionDelay: phase === 'visible' ? `${0.25 + i * 0.1}s` : '0s',
                }}
              >
                <div style={{
                  position: 'relative', width: '100%',
                  aspectRatio: isMobile ? '16 / 10' : '4 / 3',
                  overflow: 'hidden', background: '#07122b',
                }}>
                  {project.previewVideo ? (
                    <video
                      className="card-media"
                      src={project.previewVideo} poster={project.images[0]}
                      autoPlay muted loop playsInline
                    />
                  ) : (
                    <img className="card-media" src={project.images[0]} alt="" />
                  )}
                  <div style={{
                    position: 'absolute', inset: 0,
                    background: 'linear-gradient(180deg, rgba(2,8,24,0) 60%, rgba(2,8,24,0.55) 100%)',
                  }} />
                  {project.status === 'in-progress' && (
                    <span className="pill" style={{ top: '12px', left: '12px', background: '#FFD27A', color: '#020818' }}>
                      In progress
                    </span>
                  )}
                  {project.videoLink && !project.previewVideo && (
                    <span className="pill" style={{ bottom: '12px', left: '12px' }}>
                      ▶ Video
                    </span>
                  )}
                </div>
                <div style={{ padding: isMobile ? '14px 16px 18px' : '18px 20px 22px' }}>
                  <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: '12px' }}>
                    <div style={{ fontSize: '18px', fontWeight: 500, color: 'white', lineHeight: 1.25 }}>
                      {project.title.split(':')[0]}
                    </div>
                    <span className="card-arrow" style={{ color: pc, fontSize: '18px' }}>→</span>
                  </div>
                  <div style={{ fontSize: '13px', color: pc, marginTop: '4px' }}>
                    {project.role}
                  </div>
                  <div style={{ fontSize: '14px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.55, marginTop: '10px' }}>
                    {hook}
                  </div>
                </div>
              </button>
            )
          })}
        </div>

        {/* Dive in */}
        <div style={{
          display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '18px',
          marginTop: isMobile ? '28px' : '5vh',
          ...fade(0.7),
        }}>
          <button
            id="intro-enter"
            onClick={enter}
            className="dive"
            style={{
              padding: '14px 24px', borderRadius: '999px',
              background: '#00E5FF', color: '#020818', border: 'none',
              fontFamily: 'inherit', fontSize: '15px', fontWeight: 500, cursor: 'pointer',
            }}
          >
            See all my work in 3D ↓
          </button>
          <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '14px' }}>
            Follow the jellyfish through everything else I&apos;ve made.
          </span>
        </div>
      </div>

      <style>{`
        .glow { position: absolute; border-radius: 50%; filter: blur(80px); will-change: transform; }
        .glow-a { width: 46vw; height: 46vw; left: -10vw; top: -14vw;
          background: radial-gradient(circle, rgba(0,229,255,0.22), rgba(0,229,255,0) 70%);
          animation: float-a 26s ease-in-out infinite alternate; }
        .glow-b { width: 40vw; height: 40vw; right: -12vw; top: 10vh;
          background: radial-gradient(circle, rgba(140,80,255,0.20), rgba(140,80,255,0) 70%);
          animation: float-b 32s ease-in-out infinite alternate; }
        .glow-c { width: 34vw; height: 34vw; left: 30vw; bottom: -18vw;
          background: radial-gradient(circle, rgba(0,180,255,0.14), rgba(0,180,255,0) 70%);
          animation: float-a 38s ease-in-out infinite alternate-reverse; }
        @keyframes float-a { from { transform: translate(0,0) scale(1); } to { transform: translate(6vw,4vh) scale(1.15); } }
        @keyframes float-b { from { transform: translate(0,0) scale(1.1); } to { transform: translate(-5vw,6vh) scale(0.95); } }

        .speck { position: absolute; bottom: -10px; border-radius: 50%;
          background: #9FF6FF; box-shadow: 0 0 6px rgba(0,229,255,0.8);
          animation-name: rise; animation-timing-function: linear; animation-iteration-count: infinite; }
        @keyframes rise { from { transform: translate(0, 0); } to { transform: translate(var(--drift), -110vh); } }

        .shimmer { background: linear-gradient(90deg, #00E5FF, #8C7BFF, #00E5FF);
          background-size: 200% 100%; -webkit-background-clip: text; background-clip: text;
          color: transparent; animation: shimmer 8s linear infinite; }
        @keyframes shimmer { to { background-position: -200% 0; } }

        .featured-card { font-family: inherit;
          transition: opacity 1s ease, border-color .25s, transform .25s, box-shadow .25s, background .25s; }
        .featured-card:hover, .featured-card:focus-visible { outline: none;
          border-color: var(--pc); transform: translateY(-4px); background: rgba(255,255,255,0.05);
          box-shadow: 0 18px 50px -18px var(--pc); }
        .card-media { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform .6s ease; }
        .featured-card:hover .card-media { transform: scale(1.05); }
        .card-arrow { transition: transform .25s; }
        .featured-card:hover .card-arrow { transform: translateX(4px); }
        .pill { position: absolute; font-size: 12px; color: white; background: rgba(2,8,24,0.7);
          border-radius: 999px; padding: 4px 10px; font-weight: 500; }
        .dive { transition: box-shadow .25s, transform .25s; }
        .dive:hover { transform: translateY(-1px); box-shadow: 0 0 32px 2px rgba(0,229,255,0.45); }
        .text-link:hover { color: white !important; }
        @media (prefers-reduced-motion: reduce) {
          .glow, .speck, .shimmer { animation: none !important; }
        }
      `}</style>
    </div>
  )
}
