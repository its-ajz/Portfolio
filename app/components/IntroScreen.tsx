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
      onClick={enter}
      style={{
        position: 'fixed', inset: 0,
        cursor: 'pointer',
        background: '#020818',
        zIndex: 1000,
        overflowY: 'auto',
        overflowX: 'hidden',
        opacity: phase === 'leaving' ? 0 : 1,
        transition: 'opacity 0.6s ease',
        fontFamily: 'var(--font-dm-sans)',
      }}
    >
      <div style={{
        position: 'relative',
        maxWidth: '1120px',
        margin: '0 auto',
        minHeight: '100%',
        display: 'flex', flexDirection: 'column', justifyContent: 'center',
        padding: isMobile ? '40px 20px 40px' : '40px 40px',
      }}>
        {/* name block, same as the old splash screen */}
        <div style={{ ...fade(0) }}>
          {rule(0.1, '0 0 22px')}
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div>
              <div style={{ fontSize: '17px', fontWeight: 300, color: 'white', lineHeight: 1.2 }}>
                Anjali Zalani
                <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.3)', marginLeft: '8px' }}>an-jelly(fish)</span>
              </div>
            </div>
          </div>
        </div>

        {/* statement */}
        <div style={{ maxWidth: '640px', marginTop: isMobile ? '22px' : '3.5vh', ...fade(0.15) }}>
          <h1 style={{
            fontSize: isMobile ? '24px' : 'clamp(26px, 2.4vw, 34px)',
            fontWeight: 300, color: 'white', lineHeight: 1.15,
            letterSpacing: '-0.01em', margin: 0,
          }}>
            I build and produce digital and physical immersive experiences.
          </h1>
          <p style={{
            fontSize: isMobile ? '14px' : '15px',
            color: 'rgba(255,255,255,0.45)', lineHeight: 1.5,
            margin: '10px 0 0', fontWeight: 300,
          }}>
            Here&apos;s some of my recent work.
          </p>
        </div>

        {/* featured work */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)',
          gap: isMobile ? '14px' : '18px',
          marginTop: isMobile ? '22px' : '4vh',
        }}>
          {featured.map(({ project, hook }, i) => {
            const pc = ZONE_COLORS[project.category]
            return (
              <button
                key={project.id}
                onClick={(e) => { e.stopPropagation(); open(project) }}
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
                  <div style={{ fontSize: '16px', fontWeight: 400, color: 'white', lineHeight: 1.25 }}>
                    {project.title.split(':')[0]}
                    <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.35)', marginLeft: '8px', fontWeight: 300 }}>
                      {project.role}
                    </span>
                  </div>
                  <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.5, marginTop: '6px' }}>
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
          onClick={(e) => { e.stopPropagation(); enter() }}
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
            <span className="dive-text" style={{ display: 'block', fontSize: '14px', color: 'rgba(255,255,255,0.6)' }}>
              {isMobile ? 'Tap anywhere to dive in' : 'Click anywhere to dive in'}
            </span>
          </span>
        </button>
      </div>

      <style>{`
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
          .wheel { animation: none !important; }
        }
      `}</style>
    </div>
  )
}
