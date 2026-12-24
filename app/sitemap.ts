import type { MetadataRoute } from 'next'
import { ALL_PROJECTS } from './data/project'
import { SUMMARIES } from './data/summaries'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://anjalizalani.com'
  return [
    { url: base, changeFrequency: 'monthly', priority: 1 },
    ...ALL_PROJECTS.map(p => ({
      url: `${base}/${SUMMARIES[p.id].slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ]
}
