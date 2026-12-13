import { NextResponse } from "next/server"
import { getNews } from "@/lib/news"
import { searchSchema } from "@/lib/schema"

export async function GET(request) {
    // sacar text de /api/news?q=text, null si no hay q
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
        // busqueda la hace la api de nasa
        const news = await getNews(validation.data)

        // sin status, 200 por defecto
        return NextResponse.json(news)
    } catch {
        // 502, fallo de la api externa
        return NextResponse.json(
            { error: "Could not load news." },
            { status: 502 }
        )
    }
}
