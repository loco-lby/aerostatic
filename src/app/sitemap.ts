import { MetadataRoute } from 'next'
import { config } from '@/config'

// Coming-soon mode: only the landing page is live.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: config.baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
  ]
}
