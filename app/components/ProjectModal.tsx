'use client'

import { useEffect, useState } from 'react'
import { ProjectData, ZONE_COLORS, ALL_PROJECTS } from '../data/project'
import { useIsMobile } from '../hooks/useIsMobile'

// fullDesc uses **word** for emphasis (written like markdown) but nothing
// upstream ever parsed it, so paragraphs rendered the literal asterisks.
// Splits on the marker pairs and renders the captured text as <strong>.
function renderInlineBold(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g)
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} style={{ color: 'rgba(255,255,255,0.85)', fontWeight: 600 }}>{part.slice(2, -2)}</strong>
    }
    return part
  })
}

// fullDesc separates paragraphs with \n\n but "- item" lines within a
// paragraph are single-\n-separated — HTML collapses bare \n to a space,
// so a bullet block rendered as one <p> read as "- item1 - item2 - item3"
// on one line instead of an actual list. Groups each paragraph's lines
// into consecutive text-run / bullet-list segments so bullets render as a
// real <ul>, including paragraphs that open with a label line before the
// list (e.g. "What we built:\n- thing one\n- thing two").
function splitIntoBlocks(para: string): Array<{ type: 'text' | 'list'; lines: string[] }> {
  const blocks: Array<{ type: 'text' | 'list'; lines: string[] }> = []
  for (const line of para.split('\n')) {
    const isBullet = line.trim().startsWith('- ')
    const last = blocks[blocks.length - 1]
    if (last && last.type === (isBullet ? 'list' : 'text')) {
      last.lines.push(line)
    } else {
      blocks.push({ type: isBullet ? 'list' : 'text', lines: [line] })
    }
  }
  return blocks
}

function getEmbedUrl(link?: string): string | null {
  if (!link) return null
  const drive = link.match(/drive\.google\.com\/file\/d\/([^/?]+)/)
  if (drive) return `https://drive.google.com/file/d/${drive[1]}/preview`
  return null
}

export default function ProjectModal({
  project,
  onClose,
  onNavigate,
}: {
  project: ProjectData
  onClose: () => void
  onNavigate: (project: ProjectData) => void
}) {
  const color = ZONE_COLORS[project.category]
  const embedUrl = getEmbedUrl(project.videoLink || project.link)
  const [imgIndex, setImgIndex] = useState(0)
  const isMobile = useIsMobile()

  // Same-section project switching without closing the modal. Order follows
  // ALL_PROJECTS (projects are already grouped by category there), wrapping
  // around at the ends.
  const sectionProjects = ALL_PROJECTS.filter(p => p.category === project.category)
  const sectionIndex = sectionProjects.findIndex(p => p.id === project.id)
  const prevProject = sectionProjects.length > 1
    ? sectionProjects[(sectionIndex - 1 + sectionProjects.length) % sectionProjects.length]
    : null
  const nextProject = sectionProjects.length > 1
    ? sectionProjects[(sectionIndex + 1) % sectionProjects.length]
    : null

  // Reset to the first image whenever the open project changes (the modal
  // instance is reused across navigation, not remounted).
  useEffect(() => {
    setImgIndex(0)
  }, [project.id])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  // Body-scroll-lock while open. Without this, scroll input landing on the
  // backdrop (not just inside the panel's own scroll region) still moved
  // window.scrollY, silently advancing chapter navigation behind the
  // modal — a real bug on its own, separate from the panel's own
  // overscroll-chaining fixed via overscrollBehavior below.
  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [])

  const overlayStyle: React.CSSProperties = {
    position: 'fixed',
    inset: 0,
    zIndex: 1100, // above the intro screen so featured cards can open it
    background: 'rgba(2,8,24,0.85)',
    backdropFilter: 'blur(8px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '16px',
    padding: '24px',
  }

  const panelStyle: React.CSSProperties = {
    width: '100%',
    maxWidth: '760px',
    maxHeight: '90vh',
    background: 'rgba(5,15,35,0.95)',
    border: `1px solid ${color}33`,
    borderRadius: '16px',
    overflow: 'hidden auto',
    overscrollBehavior: 'contain',
    position: 'relative',
  }

    const closeBtnStyle: React.CSSProperties = {
    position: 'absolute',
    top: '12px',
    left: '12px',   // ← was right: '16px'
    background: 'rgba(0,0,0,0.5)',
    border: '1px solid rgba(255,255,255,0.15)',
    color: 'white',
    width: '28px',
    height: '28px',
    borderRadius: '50%',
    cursor: 'pointer',
    fontSize: '14px',
    zIndex: 10,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  }

  const projectNavBtnStyle: React.CSSProperties = {
    flexShrink: 0,
    background: 'rgba(0,0,0,0.5)',
    border: '1px solid rgba(255,255,255,0.15)',
    color: 'white',
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    cursor: 'pointer',
    fontSize: '20px',
    lineHeight: 1,
    zIndex: 600,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  }

  const imageNavBtnStyle: React.CSSProperties = {
    position: 'absolute',
    top: '50%',
    transform: 'translateY(-50%)',
    background: 'rgba(0,0,0,0.45)',
    border: '1px solid rgba(255,255,255,0.15)',
    color: 'white',
    width: '30px',
    height: '30px',
    borderRadius: '50%',
    cursor: 'pointer',
    fontSize: '16px',
    lineHeight: 1,
    zIndex: 5,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  }

  const viewLinkStyle: React.CSSProperties = {
    display: 'inline-block',
    marginTop: '8px',
    padding: '10px 22px',
    borderRadius: '8px',
    background: `${color}18`,
    border: `1px solid ${color}`,
    color: color,
    fontSize: '12px',
    letterSpacing: '0.05em',
    textDecoration: 'none',
    fontFamily: 'system-ui, sans-serif',
  }

  return (
    <div onClick={onClose} style={overlayStyle}>
      {!isMobile && (
        prevProject ? (
          <button
            onClick={(e) => { e.stopPropagation(); onNavigate(prevProject) }}
            style={projectNavBtnStyle}
            aria-label="Previous project"
          >
            ‹
          </button>
        ) : <div style={{ width: '40px', flexShrink: 0 }} />
      )}

      <div onClick={(e) => e.stopPropagation()} style={panelStyle}>

        <button onClick={onClose} style={closeBtnStyle}>×</button>

        {embedUrl ? (
          <iframe
            src={embedUrl}
            style={{ width: '100%', height: '380px', border: 'none', display: 'block' }}
            allow="autoplay"
          />
        ) : (
          <div style={{ position: 'relative' }}>
            {/\.(mp4|webm)$/i.test(project.images[imgIndex]) ? (
              <video
                key={project.images[imgIndex]}
                src={project.images[imgIndex]}
                autoPlay muted loop playsInline controls
                style={{ width: '100%', height: '320px', objectFit: 'contain', display: 'block', background: '#000' }}
              />
            ) : (
              <img
                src={project.images[imgIndex]}
                alt={project.title}
                style={{ width: '100%', height: '320px', objectFit: 'cover', display: 'block' }}
              />
            )}
            {project.images.length > 1 && (
              <>
                <button
                  onClick={(e) => { e.stopPropagation(); setImgIndex(i => (i - 1 + project.images.length) % project.images.length) }}
                  style={{ ...imageNavBtnStyle, left: '10px' }}
                  aria-label="Previous image"
                >
                  ‹
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); setImgIndex(i => (i + 1) % project.images.length) }}
                  style={{ ...imageNavBtnStyle, right: '10px' }}
                  aria-label="Next image"
                >
                  ›
                </button>
                <div style={{
                  position: 'absolute', bottom: '12px', left: '50%',
                  transform: 'translateX(-50%)', display: 'flex', gap: '6px',
                }}>
                  {project.images.map((_, i) => (
                    <div
                      key={i}
                      onClick={(e) => { e.stopPropagation(); setImgIndex(i) }}
                      style={{
                        width: '6px', height: '6px', borderRadius: '50%',
                        background: i === imgIndex ? color : 'rgba(255,255,255,0.3)',
                        cursor: 'pointer',
                      }}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        <div style={{ padding: '24px 28px 32px' }}>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '14px' }}>
            {project.tags.map((tag) => (
              <span key={tag} style={{
                fontSize: '10px', padding: '3px 9px', borderRadius: '10px',
                background: `${color}18`, border: `1px solid ${color}44`, color: color,
              }}>
                {tag}
              </span>
            ))}
          </div>

          <h2 style={{
            fontSize: '22px', fontWeight: 400, color: 'white',
            marginBottom: '10px', fontFamily: 'system-ui, sans-serif',
            letterSpacing: '0.02em',
          }}>
            {project.title}
          </h2>

          <p style={{
            fontSize: '14px', color: 'rgba(255,255,255,0.6)',
            marginBottom: '24px', lineHeight: 1.6, fontFamily: 'system-ui, sans-serif',
          }}>
            {project.shortDesc}
          </p>

          <div style={{ height: '1px', background: `${color}22`, marginBottom: '24px' }} />

          {project.fullDesc.split('\n\n').map((para, i) => (
            <div key={i} style={{ marginBottom: '16px' }}>
              {splitIntoBlocks(para).map((block, j) =>
                block.type === 'list' ? (
                  <ul key={j} style={{
                    margin: j === 0 ? '0 0 0 20px' : '8px 0 0 20px',
                    padding: 0,
                    fontSize: '13px', color: 'rgba(255,255,255,0.55)',
                    lineHeight: 1.75, fontFamily: 'system-ui, sans-serif',
                  }}>
                    {block.lines.map((line, k) => (
                      <li key={k} style={{ marginBottom: '4px' }}>
                        {renderInlineBold(line.trim().replace(/^- /, ''))}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p key={j} style={{
                    fontSize: '13px', color: 'rgba(255,255,255,0.55)',
                    lineHeight: 1.75, margin: j === 0 ? 0 : '8px 0 0',
                    fontFamily: 'system-ui, sans-serif',
                  }}>
                    {renderInlineBold(block.lines.join(' '))}
                  </p>
                )
              )}
            </div>
          ))}

          {project.link && (
            <a href={project.link} target="_blank" rel="noopener noreferrer" style={viewLinkStyle}>
              View Project →
            </a>
          )}

        </div>
      </div>

      {!isMobile && (
        nextProject ? (
          <button
            onClick={(e) => { e.stopPropagation(); onNavigate(nextProject) }}
            style={projectNavBtnStyle}
            aria-label="Next project"
          >
            ›
          </button>
        ) : <div style={{ width: '40px', flexShrink: 0 }} />
      )}
    </div>
  )
}