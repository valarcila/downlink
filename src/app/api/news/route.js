import { NextResponse } from "next/server"
import { getNews } from "@/lib/news"

export async function GET() {
    try {
        const news = await getNews()
        // status 200 default
        return NextResponse.json(news)
    } catch (error) {
        return NextResponse.json(
            { error: "Could not load news"},
            // 502, fallo api externa
            { status: 502 }
        )
    }
}
