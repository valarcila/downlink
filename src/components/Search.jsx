"use client"

import { useState } from "react"
import Article from "./Article"

export default function Search({ initial }) {
    const [news, setNews] = useState(initial)
    const [query, setQuery] = useState("")
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")

    async function handleSubmit(event) {
        // evitar que recargue pagina
        event.preventDefault()

        if (loading) return

        setLoading(true)
        setError("")

        try {
            // enviar text como parametro q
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
        <section className="mt-content">
            <form onSubmit={handleSubmit}>
                <label htmlFor="search" className="text-label text-slate-gray">Search</label>
                <div>
                    <input 
                        id="search"
                        type="search"
                        value={query}
                        onChange={event => setQuery(event.target.value)}
                        className="min-w-0 flex-1 rounded-card border border-deep-space-blue bg-ink-black px-medium py-small focus:border-tuscan-sun"
                    />
                    <button
                        type="submit"
                        disabled={loading}
                        className="rounded-card bg-tuscan-sun px-medium py-small font-semibold text-ink-black disabled:opacity-50"
                    >
                        Search
                    </button>
                </div>
            </form>

            {loading && <p role="status" className="mt-content">Searching...</p>}

            {error && <p role="alert" className="mt-content text-tuscan-sun">{error}</p>}

            {!loading && !error && news.length === 0 && (
                <p className="mt-content">No matching news.</p>
            )}

            <ul className="mt-content grid gap-content md:grid-cols-2 lg:grid-cols-3">
                {news.map(article => (
                    <li key={article.slug}>
                        <Article article={article}/>
                    </li>
                ))}
            </ul>
        </section>
    )
}
