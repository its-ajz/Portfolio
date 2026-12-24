import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import CustomCursor from '../components/CustomCursor'
import ProjectStory from '../components/ProjectStory'
import SummaryPoints, { Facts } from '../components/SummaryPoints'
import { ALL_PROJECTS, ZONE_COLORS } from '../data/project'
import { SUMMARIES } from '../data/summaries'
import { getEmbedUrl, isVideo } from '../utils/media'
import styles from './page.module.css'

// Only the projects below exist; any other address is a 404.
export const dynamicParams = false

export function generateStaticParams() {
  return ALL_PROJECTS.map(p => ({ slug: SUMMARIES[p.id].slug }))
}

const findProject = (slug: string) => ALL_PROJECTS.find(p => SUMMARIES[p.id].slug === slug)

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const project = findProject(slug)
  if (!project) return {}
  const title = `${project.title} | Anjali Zalani`
  const images = [project.images[0]]
  return {
    title,
    description: project.shortDesc,
    alternates: { canonical: `/${slug}` },
    openGraph: { title, description: project.shortDesc, url: `/${slug}`, siteName: 'Anjali Zalani', type: 'article', images },
    twitter: { card: 'summary_large_image', title, description: project.shortDesc, images },
  }
}

function Media({ src, alt }: { src: string; alt: string }) {
  return isVideo(src)
    ? <video src={src} autoPlay muted loop playsInline controls aria-label={`${alt} video`} />
    : <img src={src} alt={alt} />
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = findProject(slug)
  if (!project) notFound()

  const [name, subtitle] = project.title.split(': ')
  const embedUrl = getEmbedUrl(project.videoLink)
  // With an embedded video up top, the cover image would only repeat it
  const gallery = project.images.slice(1)

  return (
    <div className={styles.page} style={{ '--accent': ZONE_COLORS[project.category] } as React.CSSProperties}>
      <CustomCursor />

      <header className={styles.header}>
        <Link href="/">Anjali Zalani</Link>
        <a href="/Anjali-Zalani-Resume.pdf" target="_blank" rel="noopener">Resume</a>
      </header>

      <main>
        <section className={styles.top}>
          <div>
            <h1>{name}</h1>
            {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
            <p className={styles.desc}>{project.shortDesc}</p>
            <Facts project={project} />
            {project.link && (
              <a className={styles.link} href={project.link} target="_blank" rel="noopener noreferrer">View project</a>
            )}
          </div>
          <div className={styles.hero}>
            {project.videoLink && isVideo(project.videoLink)
              // A film with sound, so it waits for a click instead of autoplaying muted
              ? <video src={project.videoLink} poster={project.images[0]} controls playsInline preload="none" />
              : embedUrl
              ? <iframe src={embedUrl} title={`${project.title} video`} allow="autoplay; fullscreen" />
              : <Media src={project.images[0]} alt={project.title} />}
          </div>
        </section>

        <section className={styles.summary}>
          <SummaryPoints project={project} wide />
        </section>

        {gallery.length > 0 && (
          <section className={gallery.length > 1 ? styles.gallery : styles.single}>
            {gallery.map((src, i) => <Media key={src} src={src} alt={`${name}, photo ${i + 2}`} />)}
          </section>
        )}

        <section className={styles.story}>
          <h2>The full story</h2>
          <ProjectStory text={project.fullDesc} />
          <p className={styles.tags}>{project.tags.join(', ')}</p>
        </section>
      </main>

      <nav className={styles.more} aria-label="More projects">
        <h2>More of my work</h2>
        <ul>
          {ALL_PROJECTS.filter(p => p.id !== project.id).map(p => (
            <li key={p.id}>
              <Link href={`/${SUMMARIES[p.id].slug}`}>{p.title.split(': ')[0]}</Link>
              <span>{p.role}</span>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
