import { getNews } from "@/lib/news";
import Article from "@/components/Article";

export default async function Home() {
  const news = await getNews()

  // primera featured
  const [featured, ...rest] = news

  // lista completa en /news
  const latest = rest.slice(0, 6)

  return (
    <main className="mx-auto w-full max-w-site px-content py-section">
      <h1 className="text-display font-semibold">downlink</h1>

      {featured && (
        <section className="mt-panel">
          <Article article={featured} featured />
        </section>
      )}
      <section className="mt-section">
        <h2 className="text-heading font-semibold">Latest Signals</h2>
        <ul className="mt-content grid gap-content md:grid-cols-2 lg:grid-cols-3">
          {latest.map(article => (
            <li key={article.slug}>
              <Article article={article} />
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
