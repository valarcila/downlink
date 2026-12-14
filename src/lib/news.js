import { cache } from "react"
import { toPlainText } from "./format"

// noticias sector espacial
const BASE_URL = "https://www.nasa.gov/wp-json/wp/v2/press-release"

// convertir articulo al formato
export function normalizeArticle(article) {
    return {
        slug: article.slug,
        title: toPlainText(article.title?.rendered ?? "") || "Untitled",
        description: toPlainText(article.excerpt?.rendered ?? ""),
        date: article.date ?? null,
        source: "NASA",
        // enlace articulo
        url: article.link ?? null,
        image: article._embedded?.["wp:featuredmedia"]?.[0]?.source_url ?? null
    }
}

async function fetchNews(filters) {
    const params = new URLSearchParams(filters)

    // pedir imagen destacada
    params.set("_embed", "wp:featuredmedia")

    const response = await fetch(
        `${BASE_URL}?${params}`, 
        // reutilizar durante cinco min
        { next: { revalidate: 300 } }
    )

    if (!response.ok) {
        throw new Error(`Could not load NASA news. HTTP ${response.status}`)
    }

    return response.json()
}

export async function getNews(search) {
    const filters = { per_page: "24" }

    if (search) filters.search = search

    const news = await fetchNews(filters)

    return news.map(normalizeArticle)
}

// news/[slug]/page.js
async function loadArticle(slug) {
    const news = await fetchNews({ slug: slug, per_page: "1" })
    const article = news[0]
    
    return article ? normalizeArticle(article) : null
}

export const getArticle = cache(loadArticle)
