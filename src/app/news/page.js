import Search from "@/components/Search"
import { getNews } from "@/lib/news"

export const metadata = { title: "News" }

export default async function NewsPage() {
    const news = await getNews()

    return (
        <main>
            <h1 className="mt-small text-title font-semibold">Latest signals</h1>
            <Search initial = {news} />
        </main>
    )
}
