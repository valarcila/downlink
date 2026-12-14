import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { formatDate } from "@/lib/format"
import { getArticle } from "@/lib/news"

// seo
export async function generateMetadata({ params }) {
    const { slug } = await params
    const article = await getArticle(slug)

    return { title: article?.title ?? "Article" }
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
                    <div className="relative mt-content h-96 w-full overflow-hidden rounded-card">
                        <Image 
                            src={article.image}
                            alt={article.title}
                            fill
                            sizes="(min-width: 1280px) 1232px, 100vw"
                            className="object-cover"
                        />
                    </div>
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
