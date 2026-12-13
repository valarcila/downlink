import Link from "next/link"
import { formatDate } from "@/lib/format"

export default function Article({ article }) {
    const date = formatDate(article.date)

    return (
        <article className="h-full overflow-hidden rounded-card border border-deep-space-blue bg-surface">
            <Link href={`/news/${article.slug}`} className="group flex h-full flex-col focus-visible:outline-offset-[-2px]">
                {article.image && (
                    <div className="aspect-3/2 overflow-hidden bg-ink-black">
                        <img
                            src={article.image}
                            alt=""
                            className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.03]"
                        />
                    </div>
                )}
                <div className="flex flex-1 flex-col gap-3 p-medium">
                    <h2 className="text-lg leading-snug font-medium text-pretty group-hover:underline group-focus-visible:underline">
                        {article.title}
                    </h2>
                    <p className="mt-auto pt-small font-mono text-caption text-muted">
                        {date && <><time dateTime={article.date}>{date}</time> · </>}{article.source}
                    </p>
                </div>
            </Link>
        </article>
    )
}
