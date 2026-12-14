import Image from "next/image"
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
                    <div className={`relative w-full ${featured ? "h-80" : "h-48"}`}>
                        <Image 
                            src={article.image}
                            alt={article.title}
                            fill
                            sizes="(min-width: 1280px) 400px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                            className="object-cover"
                        />
                    </div>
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
