import { NextResponse } from "next/server"
import { getNews } from "@/lib/news"
import { search } from "@/lib/schema"

export async function GET(request) {
    // sacar text de /api/news?q=text
    const { searchParams } = new URL(request.url)
    const query = searchParams.get("q") ?? undefined

    // permitir no q al cargar listado inicial
    const validation = search.optional().safeParse(query)

    // validar antes de llamar a api
    if (!validation.success) {
            return NextResponse.json(
                { error: "Enter a search term."},
                { status: 400 }
            )
    }

    try {
        const news = await getNews()

        // si /api/news sin q, devolver listado inicial
        if (validation.data === undefined) {
            return NextResponse.json(news)
        }

        // buscar title y description 
        const text = validation.data.toLowerCase()
        const results = news.filter((article) => 
            article.title.toLowerCase().includes(text) ||
            article.description.toLowerCase().includes(text)
        )

        return NextResponse.json(results)
    } catch {
        return NextResponse.json(
            { error: "Could not load news"},
            // 502, fallo api externa
            { status: 502 }
        )
    }
}
