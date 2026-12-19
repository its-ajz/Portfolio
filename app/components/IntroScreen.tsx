'use client'

import { useEffect, useState } from 'react'
import { useIsMobile } from '../hooks/useIsMobile'
import { ALL_PROJECTS, ZONE_COLORS, ProjectData } from '../data/project'

// The first thing anyone sees. Order = priority, so put the strongest first.
// `hook` is the one-line pitch on the card; the full write-up lives in the modal.
const FEATURED: { id: string; hook: string }[] = [
  { id: 'ripple',        hook: 'A 6ft wall of flowers that bloom when you wave. I PM\'d a team of seven from sketch to Demo Day.' },
  { id: 'terra-lumen',   hook: 'A 12ft volcano, 20+ builders, 100+ visitors. I co-PM\'d it and ran fabrication.' },
  { id: 'band-together', hook: 'A walk-through song for a 3,000-person festival. Half the wiring died 2 hours before (it still shipped).' },
  { id: 'king-of-cards', hook: 'A giant King of Hearts climbing out of an 8x12ft card. I\'m leading production for Artscape 2027.' },
  { id: 'xr-mural',      hook: 'Throw paper planes at a real mural on Vision Pro. I built the hand tracking.' },
  { id: 'calios',        hook: 'A parrot that helps you practice a new language by talking with you. Built with Justin.' },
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
    transform: phase === 'visible' ? 'translateY(0)' : 'translateY(12px)',
    transition: `opacity 0.9s ease ${delay}s, transform 0.9s ease ${delay}s`,
  })

  return (
    <div
      style={{
        position: 'fixed', inset: 0,
        background: 'radial-gradient(ellipse at 50% 0%, #06173a 0%, #020818 60%)',
        zIndex: 1000,
        overflowY: 'auto',
        opacity: phase === 'leaving' ? 0 : 1,
        transition: 'opacity 0.6s ease',
        fontFamily: 'var(--font-dm-sans)',
      }}
    >
      <div style={{
        minHeight: '100%',
        maxWidth: '1160px',
        margin: '0 auto',
        padding: isMobile ? '48px 20px 40px' : '64px 40px 48px',
        display: 'flex', flexDirection: 'column',
        justifyContent: 'center',
      }}>
        {/* Name + 1-2 sentence intro */}
        <div style={{ textAlign: isMobile ? 'left' : 'center', ...fade(0.05) }}>
          <h1 style={{
            fontSize: isMobile ? '34px' : 'clamp(40px, 4.6vw, 60px)',
            fontWeight: 300, color: 'white', lineHeight: 1.1,
            letterSpacing: '-0.01em', margin: 0,
          }}>
            Anjali Zalani
            <span style={{
              fontSize: isMobile ? '12px' : '14px', color: 'rgba(255,255,255,0.35)',
              marginLeft: '10px', letterSpacing: '0.02em', verticalAlign: 'middle',
            }}>
              an-jelly
            </span>
          </h1>
          <p style={{
            fontSize: isMobile ? '15px' : '18px',
            color: 'rgba(255,255,255,0.7)', lineHeight: 1.55,
            maxWidth: '620px', margin: isMobile ? '14px 0 0' : '16px auto 0',
            fontWeight: 300,
          }}>
            I produce and build experiences you can step inside. Here&apos;s the work I&apos;m proudest of.
          </p>
        </div>

        {/* Featured work */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)',
          gap: isMobile ? '12px' : '16px',
          marginTop: isMobile ? '28px' : '44px',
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
                  display: 'flex', flexDirection: isMobile ? 'row' : 'column',
                  gap: isMobile ? '12px' : 0,
                  textAlign: 'left', padding: isMobile ? '10px' : 0,
                  background: 'rgba(255,255,255,0.03)',
                  border: `1px solid ${pc}2e`,
                  borderRadius: '12px', overflow: 'hidden',
                  cursor: 'pointer', color: 'inherit',
                  ['--pc' as string]: pc,
                  opacity: phase === 'visible' ? 1 : 0,
                  transitionDelay: phase === 'visible' ? `${0.2 + i * 0.08}s` : '0s',
                }}
              >
                <div style={{
                  position: 'relative', flexShrink: 0,
                  width: isMobile ? '108px' : '100%',
                  aspectRatio: isMobile ? '1 / 1' : '16 / 10',
                  borderRadius: isMobile ? '8px' : 0, overflow: 'hidden',
                  background: '#07122b',
                }}>
                  {project.previewVideo ? (
                    <video
                      src={project.previewVideo} poster={project.images[0]}
                      autoPlay muted loop playsInline
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                  ) : (
                    <img
                      src={project.images[0]} alt=""
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                  )}
                  {project.status === 'in-progress' && (
                    <span style={{
                      position: 'absolute', top: '8px', left: '8px',
                      fontSize: '11px', color: '#020818', fontWeight: 500,
                      background: '#FFD27A', borderRadius: '999px',
                      padding: '3px 9px',
                    }}>
                      In progress
                    </span>
                  )}
                  {project.videoLink && !project.previewVideo && (
                    <span style={{
                      position: 'absolute', bottom: '8px', left: '8px',
                      fontSize: '11px', color: 'white',
                      background: 'rgba(2,8,24,0.7)', borderRadius: '999px',
                      padding: '3px 9px',
                    }}>
                      ▶ Video
                    </span>
                  )}
                </div>
                <div style={{ padding: isMobile ? '2px 0' : '14px 14px 16px' }}>
                  <div style={{ fontSize: isMobile ? '15px' : '15px', fontWeight: 500, color: 'white', lineHeight: 1.3 }}>
                    {project.title.split(':')[0]}
                  </div>
                  <div style={{ fontSize: '12px', color: pc, marginTop: '3px' }}>
                    {project.role}
                  </div>
                  <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.55)', lineHeight: 1.5, marginTop: '8px' }}>
                    {hook}
                  </div>
                </div>
              </button>
            )
          })}
        </div>

        {/* Next steps */}
        <div style={{
          display: 'flex', flexWrap: 'wrap', gap: '12px',
          justifyContent: isMobile ? 'flex-start' : 'center',
          marginTop: isMobile ? '28px' : '40px',
          ...fade(0.6),
        }}>
          <button
            id="intro-enter"
            onClick={enter}
            style={{
              padding: '12px 20px', borderRadius: '999px',
              background: '#00E5FF', color: '#020818', border: 'none',
              fontFamily: 'inherit', fontSize: '14px', fontWeight: 500, cursor: 'pointer',
            }}
          >
            Dive into everything (3D) ↓
          </button>
          <a
            href="/Anjali-Zalani-Resume.pdf" target="_blank" rel="noopener noreferrer"
            style={{
              padding: '12px 20px', borderRadius: '999px',
              border: '1px solid rgba(255,255,255,0.2)', color: 'white',
              fontSize: '14px', textDecoration: 'none',
            }}
          >
            Resume
          </a>
        </div>
      </div>

      <style>{`
        .featured-card { font-family: inherit; transition: opacity .9s ease, border-color .2s, transform .2s, background .2s; }
        .featured-card:hover, .featured-card:focus-visible {
          border-color: var(--pc); transform: translateY(-3px);
          background: rgba(255,255,255,0.06); outline: none;
        }
      `}</style>
    </div>
  )
}
