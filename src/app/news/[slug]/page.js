export default async function ArticlePage({ params }) {
    const { slug } = await params

    return (
        <main>
            <h1>Article</h1>
            <p>{slug}</p>
        </main>
    )    
}
