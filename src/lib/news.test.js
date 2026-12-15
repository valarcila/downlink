import { it, expect } from "vitest"
import { normalizeArticle } from "./news"

it("normalizeArticle limpia titulo y pone valores por defecto", () => {
    const article = normalizeArticle(
        { slug: "mars", title: { rendered: "<em>Mars</em>" } }
    )

    expect(article.title).toBe("Mars")
    expect(article.description).toBe("")
    expect(article.image).toBe(null)
    expect(normalizeArticle({ slug: "empty" }).title).toBe("Untitled")
})
