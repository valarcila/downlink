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
        // sin cache, page dinamica
        { cache: "no-store" }
    )

    if (!response.ok) {
        throw new Error(`Could not load NASA news. HTTP ${response.status}`)
    }

    return response.json()
}

export async function getNews() {
    const news = await fetchNews({ per_page: "24" })

    return news.map(normalizeArticle)
}

export async function getArticle(slug) {
    const news = await fetchNews({ slug, per_page: "1" })
    const article = news[0]
    
    return article ? normalizeArticle(article) : null
}
