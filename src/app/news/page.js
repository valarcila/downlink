import Search from "@/components/Search"
import { getNews } from "@/lib/news"

export const metadata = { title: "News" }

export default async function NewsPage() {
    const news = await getNews()

    return (
        <main className="space-y-content">
            <header className="border-b border-deep-space-blue pb-medium sm:pb-content">
                <h1 className="text-subtitle font-semibold tracking-tight">News</h1>
            </header>

            <Search initial={news} />
        </main>
    )
}
