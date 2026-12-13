import { NextResponse } from "next/server"
import { getArticle } from "@/lib/news"
import { slugSchema } from "@/lib/schema"

export async function GET(request, { params }) {
    const { slug } = await params

    // validar antes de llamar a api
    if (!slugSchema.safeParse(slug).success) {
            return NextResponse.json(
                { error: "Invalid article id"},
                { status: 400 }
            )
    }

    try {
        const article = await getArticle(slug)

        if (!article) {
            return NextResponse.json(
                { error: "Article not found"},
                { status: 404 }
            )
        }

        // status 200 default
        return NextResponse.json(article)
    } catch (error) {
        return NextResponse.json(
            { error: "Could not load article"},
            // 502, fallo api externa
            { status: 502 }
        )
    }
}
