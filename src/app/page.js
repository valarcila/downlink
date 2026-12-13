import Link from "next/link"
import { getNews } from "@/lib/news"
import Article from "@/components/Article"

export default async function Home() {
  const news = await getNews()
  const latest = news.slice(0, 6)

  return (
    <main className="mx-auto w-full max-w-site space-y-content px-medium pt-panel pb-section sm:px-content lg:pt-14">
      <header className="flex flex-wrap items-end justify-between gap-medium border-b border-deep-space-blue pb-medium sm:pb-content">
        <div className="space-y-small">
          <p className="flex items-center gap-small font-mono text-caption uppercase tracking-widest text-muted">
            <span className="size-1.5 bg-tuscan-sun" aria-hidden="true" />
            News
          </p>
          <h1 className="text-subtitle font-semibold tracking-tight">Latest news</h1>
        </div>
        <Link href="/news" className="flex items-center gap-small text-label text-muted hover:text-platinum">
          View all news <span aria-hidden="true">→</span>
        </Link>
      </header>
      {latest.length > 0 ? (
        <ul className="grid gap-content sm:grid-cols-2 lg:grid-cols-3">
          {latest.map(article => (
            <li key={article.slug}>
              <Article article={article} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-muted">No news available.</p>
      )}
    </main>
  )
}
