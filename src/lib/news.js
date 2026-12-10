// noticias del sector espacial
const BASE_URL = "https://api.spaceflightnewsapi.net/v4"

async function getNews(url) {
    const params = new URLSearchParams({
        limit: "24",
        ordering: "-published_at"
    })

    const response = await fetch(
        `${BASE_URL}/articles/?${params}`, 
        { cache: "no-store" }
    )

    if (!response.ok) {
        throw new Error(`Could not load news. HTTP ${response.status}`)
    }

    const data = await response.json()

    const items = data?.results ?? []


}

// convertir articulo al formato
function normalize(item) {
    if (!item?.id) return null

    return {
        // id es texto
        slug: String(item.id),
        title: item.title ?? "Untitle",
        description: item.summary ?? "",
        date: item.published_at ?? null,
        source: item.news_site ?? "Unknown",
        // enlace articulo
        url: item.url ?? null,
        image: item.image_url ?? null
    }
}