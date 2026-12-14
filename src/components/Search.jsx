// client component, estado (useState) y eventos (onChange, onSubmit)
"use client"

import { useState } from "react"
import Article from "./Article"

export default function Search({ initial }) {
    const [news, setNews] = useState(initial)
    const [query, setQuery] = useState("")
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")

    async function handleSubmit(event) {
        // evitar que se recargue pagina
        event.preventDefault()

        if (loading) return

        // texto vacio, volver a la lista inicial sin llamar a la api
        if (!query.trim()) {
            setNews(initial)
            setError("")
            return
        }

        setLoading(true)
        setError("")

        try {
            // enviar texto como parametro q
            const params = new URLSearchParams({ q: query })
            const response = await fetch(`/api/news?${params}`)
            const data = await response.json()

            if (!response.ok) {
                setError(data.error)
                return
            }

            setNews(data)
        } catch {
            setError("Could not load news.")
        } finally {
            setLoading(false)
        }
    }

    return (
        <section className="space-y-content">
            <form onSubmit={handleSubmit} className="flex items-center gap-small">
                <div className="relative min-w-0 flex-1">
                    <label htmlFor="search" className="sr-only">Search news</label>
                    <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-1/2 left-medium size-3.5 -translate-y-1/2 rounded-full border border-muted after:absolute after:right-[-4px] after:bottom-[-2px] after:w-1.5 after:rotate-45 after:border-t after:border-muted"
                    />
                    <input
                        id="search"
                        type="search"
                        value={query}
                        onChange={event => setQuery(event.target.value)}
                        placeholder="Search news, missions or topics"
                        className="h-11 w-full rounded-card border border-deep-space-blue bg-surface pr-medium pl-10 text-label placeholder:text-muted focus:border-tuscan-sun"
                    />
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="h-11 shrink-0 rounded-card bg-tuscan-sun px-medium text-label font-semibold text-ink-black disabled:opacity-50"
                >
                    Search
                </button>
            </form>

            {loading && (
                <p role="status" className="text-right font-mono text-caption text-muted">
                    Searching...
                </p>
            )}

            {error && <p role="alert" className="text-tuscan-sun">{error}</p>}

            {!loading && !error && (
                <p role="status" className="text-right font-mono text-caption text-muted">
                    {news.length === 0
                        ? "No matching news."
                        : `${news.length} ${news.length === 1 ? "result" : "results"}`}
                </p>
            )}

            <ul className="grid gap-content sm:grid-cols-2 lg:grid-cols-3">
                {news.map(article => (
                    <li key={article.slug}>
                        <Article article={article} />
                    </li>
                ))}
            </ul>
        </section>
    )
}
