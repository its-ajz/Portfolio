'use client'

import { useEffect, useState } from 'react'
import { useIsMobile } from '../hooks/useIsMobile'

export default function IntroScreen({
  onEnter,
  onClickStart,
}: {
  onEnter: () => void
  // Fires the instant the click lands, ahead of onEnter (which waits for the
  // full 1.2s fade-out) — gives Scene's mount + WebGL init a head start
  // while the fade is still playing instead of starting cold once it ends.
  onClickStart: () => void
}) {
  const [phase, setPhase] = useState<'hidden' | 'visible' | 'leaving'>('hidden')
  const isMobile = useIsMobile()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') document.getElementById('intro-enter')?.click()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    const t = setTimeout(() => setPhase('visible'), 50)
    return () => clearTimeout(t)
  }, [])

  const enter = () => {
    if (phase !== 'visible') return
    setPhase('leaving')
    onClickStart()
    setTimeout(onEnter, 600)
  }

  return (
    <div
      id="intro-enter"
      role="button"
      tabIndex={0}
      aria-label="Enter portfolio"
      onClick={enter}
      style={{
        position: 'fixed', inset: 0,
        background: '#020818',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        zIndex: 1000,
        cursor: phase === 'visible' ? 'pointer' : 'default',
        opacity: phase === 'leaving' ? 0 : 1,
        transition: 'opacity 0.6s ease',
        userSelect: 'none',
        padding: '24px',
      }}
    >
      <div style={{
        width: '40px', height: '1px',
        background: 'rgba(0,229,255,0.4)',
        marginBottom: '32px',
        opacity: phase === 'visible' ? 1 : 0,
        transition: 'opacity 1s ease',
      }} />

      <div style={{
        fontSize: 'clamp(28px, 5.5vw, 68px)',
        fontWeight: 300, color: 'white',
        letterSpacing: '0.01em', textTransform: 'none',
        fontFamily: 'var(--font-dm-sans)',
        textAlign: 'center',
        opacity: phase === 'visible' ? 1 : 0,
        transform: phase === 'visible' ? 'translateY(0)' : 'translateY(16px)',
        transition: 'opacity 1s ease 0.1s, transform 1s ease 0.1s',
      }}>
        Anjali Zalani
      </div>

      <div style={{
        fontSize: 'clamp(9px, 1.1vw, 12px)',
        fontWeight: 300, color: 'rgba(255,255,255,0.3)',
        letterSpacing: '0.03em', textTransform: 'none',
        fontFamily: 'var(--font-dm-sans)',
        textAlign: 'center',
        marginTop: '6px',
        opacity: phase === 'visible' ? 1 : 0,
        transform: phase === 'visible' ? 'translateY(0)' : 'translateY(8px)',
        transition: 'opacity 1s ease 0.2s, transform 1s ease 0.2s',
      }}>
        an-jelly
      </div>

      <div style={{
        width: '40px', height: '1px',
        background: 'rgba(0,229,255,0.4)',
        margin: '24px 0',
        opacity: phase === 'visible' ? 1 : 0,
        transition: 'opacity 1s ease 0.3s',
      }} />

      <div style={{
        fontSize: 'clamp(10px, 1.2vw, 13px)',
        color: '#00E5FF',
        letterSpacing: '0.01em', textTransform: 'none',
        fontFamily: 'var(--font-dm-sans)',
        textAlign: 'center',
        opacity: phase === 'visible' ? 0.7 : 0,
        transition: 'opacity 1.2s ease 0.4s',
      }}>
        Technical producer · XR developer · Experience designer
      </div>

      <div style={{
        position: 'absolute', bottom: '44px',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', gap: '10px',
        opacity: phase === 'visible' ? 1 : 0,
        transition: 'opacity 1.5s ease 0.8s',
      }}>
        <p style={{
          fontSize: isMobile ? '13px' : '15px',
          color: 'rgba(255,255,255,0.3)',
          letterSpacing: '0.01em', textTransform: 'none',
          fontFamily: 'var(--font-dm-sans)',
          textAlign: 'center',
        }}>
          {isMobile ? 'Tap to enter' : 'Click or press Enter'}
        </p>
      </div>

      <style>{`
        @keyframes breathe {
          0%, 100% { opacity: 0.2; }
          50%       { opacity: 0.55; }
        }
      `}</style>
    </div>
  )
}