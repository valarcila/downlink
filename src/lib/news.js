// noticias sector espacial
const BASE_URL = "https://api.spaceflightnewsapi.net/v4"

// convertir articulo al formato
export function normalizeArticle(article) {
    // devolver null si no tiene id
    if (!article?.id) return null

    return {
        // string, ruta /news/[slug] recibe slug como string
        slug: String(article.id),
        title: article.title ?? "Untitled",
        description: article.summary ?? "",
        date: article.published_at ?? null,
        source: article.news_site ?? "Unknown",
        // enlace articulo
        url: article.url ?? null,
        image: article.image_url ?? null
    }
}

export async function getNews() {
    const params = new URLSearchParams({
        limit: "24",
        // -, ordenar de mas reciente a mas antiguo
        ordering: "-published_at"
    })

    const response = await fetch(
        `${BASE_URL}/articles/?${params}`, 
        // sin cache, page dinamica
        { cache: "no-store" }
    )

    if (!response.ok) {
        throw new Error(`Could not load news. HTTP ${response.status}`)
    }

    const data = await response.json()

    // lista viene dentro de results
    const news = data?.results ?? []

    // normalizar y quitar si no id
    return news
        .map(article => normalizeArticle(article))
        .filter(article => article !== null)
}

export async function getArticle(slug) {
    const response = await fetch(
        `${BASE_URL}/articles/${slug}/`, 
        { cache: "no-store" }
    )

    // 404, no existe
    if (response.status === 404) return null

    if (!response.ok) {
        throw new Error(`Could not load article. HTTP ${response.status}`)
    }

    const article = await response.json()
    
    return normalizeArticle(article)
}
