import { Link, createFileRoute } from '@tanstack/react-router'
import { ArrowLeft } from 'lucide-react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { formatPostDate, getPostBySlug } from '../../../blog/professional/posts'

export const Route = createFileRoute('/professional/blog/$blogid')({
  component: ProfessionalBlogPost,
})

function ProfessionalBlogPost() {
  const { blogid } = Route.useParams()
  const post = getPostBySlug(blogid)

  return (
    <article className="blog-page shell">
      <Link to="/professional/blog" className="article-back-link">
        <ArrowLeft size={16} aria-hidden="true" />
        <span>All engineering notes</span>
      </Link>

      <header className="article-header">
        <h1>{post?.title ?? 'Post not found'}</h1>
        {post ? <p className="article-date">Published {formatPostDate(post.date)}</p> : null}
      </header>

      {post ? (
        <div className="markdown">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              a: ({ href, children, ...rest }) => (
                <a href={href} target="_blank" rel="noreferrer" {...rest}>
                  {children}
                </a>
              ),
              h1: ({ children }) => <h2>{children}</h2>,
            }}
          >
            {post.raw}
          </ReactMarkdown>
        </div>
      ) : (
        <p className="editorial-band-intro">
          Could not find this post. Return to the{' '}
          <Link to="/professional/blog" className="text-action-link">
            blog index
          </Link>
          .
        </p>
      )}
    </article>
  )
}
