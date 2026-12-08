import { Link, createFileRoute } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'
import { formatPostDate, posts } from '../../../blog/professional/posts'

export const Route = createFileRoute('/professional/blog/')({
  component: ProfessionalBlogIndex,
})

function ProfessionalBlogIndex() {
  const sortedPosts = posts.slice().sort((a, b) => b.date.localeCompare(a.date))

  return (
    <div className="blog-page shell">
      <header className="blog-masthead">
        <h1>Engineering notes</h1>
        <p className="blog-masthead-copy">
          Short, practical write-ups on web architecture, AI workflows, and the day-to-day craft of
          shipping maintainable software.
        </p>
      </header>

      <section aria-label="Published articles">
        <div className="post-list">
          {sortedPosts.map((post) => (
            <article key={post.slug} className="post-row">
              <p className="post-row-date">{formatPostDate(post.date)}</p>
              <div className="post-row-body">
                <h3>
                  <Link
                    to="/professional/blog/$blogid"
                    params={{ blogid: post.slug }}
                    className="post-row-title-link"
                  >
                    {post.title}
                  </Link>
                </h3>
                <p className="post-row-summary">{post.summary}</p>
              </div>
              <Link
                className="text-action-link post-row-action"
                to="/professional/blog/$blogid"
                params={{ blogid: post.slug }}
              >
                <span>Read article</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
