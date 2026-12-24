import { ProjectData, ZONE_COLORS } from '../data/project'
import { SUMMARIES } from '../data/summaries'
import styles from './SummaryPoints.module.css'

// Role and team, then the hard part, the call and the result.
// `wide` puts the last three side by side (project pages); the pop-up stacks them.
export default function SummaryPoints({ project, wide = false }: { project: ProjectData; wide?: boolean }) {
  const s = SUMMARIES[project.id]
  const points = [
    ['The hard part', s.hardPart],
    ['The call', s.call],
    [s.resultLabel ?? 'Result', s.result],
  ]
  return (
    <div style={{ '--accent': ZONE_COLORS[project.category] } as React.CSSProperties}>
      {!wide && <Facts project={project} />}
      <dl className={wide ? styles.wide : styles.stacked}>
        {points.map(([label, text]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

export function Facts({ project }: { project: ProjectData }) {
  const { team } = SUMMARIES[project.id]
  return (
    <dl className={styles.facts}>
      {project.role && <div><dt>Role</dt><dd>{project.role}</dd></div>}
      {team && <div><dt>Team</dt><dd>{team}</dd></div>}
      {project.year && <div><dt>Year</dt><dd>{project.year}</dd></div>}
    </dl>
  )
}
