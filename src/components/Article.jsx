import Link from "next/link"
import { formatDate } from "@/lib/format"

export default function Article({ article, featured = false }) {
    // null si no fecha
    const date = formatDate(article.date)

    return (
        <article
            className="overflow-hidden rounded-card border border-deep-space-blue bg-deep-space-blue/30 shadow-soft"
        >
            <Link href={`/news/${article.slug}`} className="group block">
                {article.image && (
                    <img 
                        src={article.image}
                        alt=""
                        className={`w-full object-cover ${featured ? "h-80" : "h-48"}`}
                    />
                )}
                <div className="p-medium">
                    <p className="text-caption font-mono uppercase tracking-widest text-slate-gray">
                        {article.source}{date && ` ${date}`}
                    </p>
                    <h2 className={`mt-small font-semibold group-hover:text-tuscan-sun ${featured ? "text-subtitle" : "text-heading"}`}>
                        {article.title}
                    </h2>
                    {/* resumen solo destacada */}
                    {featured && 
                        <p className="mt-small text-slate-gray">{article.description}</p>
                    }
                </div>
            </Link>
        </article>
    )
}
