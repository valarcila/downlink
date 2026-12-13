import { getArticle } from "@/lib/news"
import Link from "next/link"
import { notFound } from "next/navigation"
import { formatDate } from "@/lib/format"

// seo
export async function metadata({ params }) {
    const { slug } = await params
    const article = await getArticle(slug)

    if (!article) return { title: "Article not found" }

    return {
        title: article.title,
        description: article.description
    }
}

export default async function ArticlePage({ params }) {
    const { slug } = await params
    const article = await getArticle(slug)
    
    if (!article) return notFound()

    const date = formatDate(article.date)

    return (
        <main className="mt-content">
            <article>
                <p className="text-caption font-mono uppercase tracking-widest text-slate-gray">
                    {article.source}{date && ` ${date}`}
                </p>
                <h1 className="mt-small text-title font-semibold">{article.title}</h1>
                {article.image && (
                    <img 
                        src={article.image}
                        alt=""
                        className="mt-content h-96 w-full rounded-card object-cover"
                    />
                )}
                <p className="mt-content text-body">{article.description}</p>
                <div className="mt-panel flex flex-wrap gap-content">
                    {/* api solo resumen */}
                    {article.url && (
                        <a
                            href={article.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="border-b-2 border-tuscan-sun font-medium"
                        >
                                Read full article
                        </a>
                    )}
                    <Link href="/news" className="text-slate-gray hover:text-platinum">
                        Back to news
                    </Link>
                </div>
            </article>
        </main>
    )    
}
