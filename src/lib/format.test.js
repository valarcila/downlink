import { describe, it, expect } from "vitest"
import { formatDate, toPlainText } from "./format"

describe("format", () => {
    it("formatDate devuelve null sin fecha y formatea fecha", () => {
        expect(formatDate(null)).toBe(null)
        expect(formatDate("2026-12-14T00:00:00")).toBe("14 Dec 2026")
    })

    it("toPlainText quita html y entidades", () => {
        expect(toPlainText("<p>Mars plan&hellip;</p>")).toBe("Mars plan...")
    })
})
