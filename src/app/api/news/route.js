import { NextResponse } from "next/server"
import { getNews } from "@/lib/news"
import { searchSchema } from "@/lib/schema"

export async function GET(request) {
    // sacar text de /api/news?q=text, undefined si no hay q
    const { searchParams } = new URL(request.url)
    const query = searchParams.get("q") ?? undefined

    // q es opcional, pero si viene no puede estar vacio
    const validation = searchSchema.optional().safeParse(query)

    // validar antes de llamar a la api externa
    if (!validation.success) {
        return NextResponse.json(
            { error: "Enter a search term." },
            { status: 400 }
        )
    }

    try {
        const news = await getNews()

        // sin q, devolver todas
        if (validation.data === undefined) {
            return NextResponse.json(news)
        }

        // con q, solo las que lo tienen en titulo o resumen
        const text = validation.data.toLowerCase()
        const results = news.filter(article =>
            article.title.toLowerCase().includes(text) ||
            article.description.toLowerCase().includes(text)
        )

        // sin status, 200 por defecto
        return NextResponse.json(results)
    } catch {
        // 502, fallo de la api externa
        return NextResponse.json(
            { error: "Could not load news." },
            { status: 502 }
        )
    }
}
