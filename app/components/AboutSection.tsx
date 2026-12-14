'use client'

import { useIsMobile } from '../hooks/useIsMobile'

export default function AboutSection({ scrollT }: { scrollT: number }) {
  const isMobile = useIsMobile()
  const visible  = scrollT > 0.09 && scrollT < 0.22
  const opacity  = visible
    ? Math.min(1, (scrollT - 0.09) / 0.04)
    : Math.max(0, 1 - (scrollT - 0.18) / 0.04)

  if (opacity <= 0) return null

if (isMobile) {
  return (
    <div style={{
      position: 'fixed',
      bottom: 0, left: 0, right: 0,
      zIndex: 150, opacity,
      background: 'rgba(2,8,24,0.92)',
      backdropFilter: 'blur(16px)',
      borderTop: '1px solid rgba(0,229,255,0.08)',
      borderRadius: '16px 16px 0 0',
      padding: '14px 20px 32px',
    }}>
      <div style={{
        width: '32px', height: '3px', borderRadius: '2px',
        background: 'rgba(255,255,255,0.15)',
        margin: '0 auto 16px',
      }} />
      <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '12px' }}>
        <div style={{
          width: '48px', height: '48px', borderRadius: '50%',
          overflow: 'hidden', border: '1.5px solid rgba(0,229,255,0.3)', flexShrink: 0,
        }}>
          <img
            src="https://i.imgur.com/UbSen9R.jpeg"
            alt="Anjali Zalani"
            style={{
              width: '100%', height: '100%',
              objectFit: 'cover', transform: 'scale(2.0) translate(3%, 16%)',
            }}
          />
        </div>
        <div>
          <div style={{ fontSize: '18px', fontWeight: 300, color: 'white', fontFamily: 'var(--font-dm-sans)' }}>
            Anjali Zalani
          </div>
          <div style={{ fontSize: '10px', color: '#00E5FF', letterSpacing: '0.01em', textTransform: 'none', fontFamily: 'var(--font-dm-sans)' }}>
            Technical Producer & XR Developer
          </div>
        </div>
      </div>
      <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.55)', lineHeight: 1.6, fontFamily: 'var(--font-dm-sans)' }}>
        I produce and build experiences you can step inside, from Apple Vision Pro apps to festival installations. VP of Operations at Terra Labs. Sophomore at USC's Iovine and Young Academy (art, tech and business, plus an AI minor). Looking for Summer 2027 internships in technical production, product and XR.
      </p>
    </div>
  )
}

  return (
    <div style={{
        position: 'fixed',
        top: '50%', left: isMobile ? '20px' : '60px',
        transform: 'translateY(-50%)',
        zIndex: 150,
        opacity,
        transition: 'opacity 0.3s ease',
        maxWidth: isMobile ? 'calc(100vw - 40px)' : '460px',
        background: 'rgba(2, 8, 24, 0.45)',   // ← add this
        backdropFilter: 'blur(12px)',           // ← add this
        padding: isMobile ? '24px' : '32px',   // ← add this
        borderRadius: '16px',                  // ← add this
        border: '1px solid rgba(255,255,255,0.05)',  // ← add this
    }}>
        <div style={{
        width: isMobile ? '72px' : '88px',
        height: isMobile ? '72px' : '88px',
        borderRadius: '50%',
        overflow: 'hidden',
        marginBottom: '20px',
        border: '2px solid rgba(0,229,255,0.3)',
      }}>
        <img
          src="https://i.imgur.com/UbSen9R.jpeg"
          alt="Anjali Zalani"
          style={{ width: '100%', height: '100%', objectFit: 'cover', transform: 'scale(2.0) translate(3%, 16%)' }}
        />
      </div>

      <p style={{
        fontSize: isMobile ? '10px' : '11px',
        color: '#00E5FF',
        letterSpacing: '0.01em',
        textTransform: 'none',
        marginBottom: '16px',
        fontFamily: 'var(--font-dm-sans)',
      }}>
        About
      </p>

      <h1 style={{
        fontSize: isMobile ? '28px' : '42px',
        fontWeight: 300,
        color: 'white',
        letterSpacing: '-0.01em',
        lineHeight: 1.15,
        marginBottom: '8px',
        fontFamily: 'var(--font-dm-sans)',
      }}>
        Anjali Zalani
      </h1>

      <p style={{
        fontSize: isMobile ? '12px' : '13px',
        color: '#00E5FF',
        letterSpacing: '0.01em',
        textTransform: 'none',
        marginBottom: '24px',
        fontFamily: 'var(--font-dm-sans)',
      }}>
        Technical Producer & XR Developer
      </p>

      <div style={{
        height: '1px',
        background: 'rgba(0,229,255,0.2)',
        marginBottom: '24px',
        width: '48px',
      }} />

      <p style={{
        fontSize: isMobile ? '13px' : '14px',
        color: 'rgba(255,255,255,0.65)',
        lineHeight: 1.75,
        marginBottom: '16px',
        fontFamily: 'var(--font-dm-sans)',
      }}>
        I produce and build experiences you can step inside. Apple Vision Pro apps, a sensor-driven festival installation, a kinetic flower wall at Terra Labs where I was the PM. I’m the person who gets hardware, software and design to the same deadline (and I still like getting my hands on the build).
      </p>

      <p style={{
        fontSize: isMobile ? '13px' : '14px',
        color: 'rgba(255,255,255,0.45)',
        lineHeight: 1.75,
        fontFamily: 'var(--font-dm-sans)',
        }}>
        Sophomore at USC's Iovine and Young Academy, studying Arts, Technology, and the Business of Innovation with a minor in AI Applications. VP of Operations at Terra Labs, USC's immersive prototyping club. Looking for Summer 2027 internships in technical production, product and XR.
        </p>

      <a
        href="/Anjali-Zalani-Resume.pdf"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: 'inline-block', marginTop: '20px',
          padding: '10px 18px', borderRadius: '8px',
          border: '1px solid rgba(0,229,255,0.4)',
          color: '#00E5FF', fontSize: '13px', textDecoration: 'none',
          fontFamily: 'var(--font-dm-sans)',
        }}
      >
        View resume (PDF)
      </a>
    </div>
  )
}