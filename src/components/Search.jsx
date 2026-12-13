"use client"

import { useEffect, useState } from "react"
import Article from "./Article"

export default function Search() {
    const [news, setNews] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    // input
    const [query, setQuery] = useState("")

    useEffect(() => {
        const controller = new AbortController()

        async function load() {
            try {
                const response = await fetch("/api/news", { signal: controller.signal })

                if (!response.ok) throw new Error(`HTTP ${response.status}`)
                
                setNews(await response.json())
            } catch (e) {
                if (e.name !== "AbortError") setError(e)
            } finally {
                setLoading(false)
            }
        }

        load()

        return () => controller.abort()
    }, [])

    const text = query.trim().toLowerCase()

    const results = news.filter(article => 
        article.title.toLowerCase().includes(text) ||
        article.description.toLowerCase().includes(text)
    )

    if (loading) return <p className="mt-content text-slate-gray">Loading news...</p>

    if (error) return <p className="mt-content text-tuscan-sun">Could not load news.</p>

    return (
        <section className="mt-content">
            <label htmlFor="search" className="text-label text-slate-gray">Search</label>
            <input 
                id="search"
                type="search"
                value={query}
                onChange={event => setQuery(event.target.value)}
                className="mt-small w-full rounded-card border border-deep-space-blue bg-ink-black px-medium py-small focus:border-tuscan-sun focus:outline-none"
            />
            <ul className="mt-content grid gap-content md:grid-cols-2 lg:grid-cols-3">
                {results.map(article => (
                    <li key={article.slug}>
                        <Article article={article}/>
                    </li>
                ))}
            </ul>
        </section>
    )
}
