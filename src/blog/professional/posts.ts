import monolithVsMicroservicesMd from './monolith-vs-microservices.md?raw'
import reusableComponentsMd from './reusable-components.md?raw'

export type BlogPost = {
  slug: string
  title: string
  summary: string
  date: string
  raw: string
}

export const posts: BlogPost[] = [
  {
    slug: 'reusable-components-trap',
    title: 'Why I Stopped Creating "Reusable" React Components',
    summary:
      'Why writing duplicate code is often cheaper than maintaining prop-heavy, over-abstracted React components.',
    date: '2024-02-15',
    raw: reusableComponentsMd,
  },
  {
    slug: 'monolith-vs-microservices',
    title: 'We Have More Microservices Than Developers',
    summary:
      'Why small teams lose velocity to microservice overhead, and when a modular monolith is the better choice.',
    date: '2024-04-20',
    raw: monolithVsMicroservicesMd,
  },
]

export const getPostBySlug = (slug: string) => posts.find((post) => post.slug === slug)

export const formatPostDate = (isoDate: string) => {
  const [year, month, day] = isoDate.split('-').map(Number)
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  })
}
