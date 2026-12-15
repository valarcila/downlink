import { it, expect, vi, afterEach } from "vitest"
import { GET } from "./route"

// no contaminar otros test
afterEach(() =>vi.unstubAllGlobals())

// llamar route handle como lo haria search
const request = route => GET(new Request(`http://localhost${route}`))

it("con q pasa texto a NASA y devuelve 200", async() => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(
        { ok: true, json: async() => [] }
    ))

    const response = await request("/api/news?q=mars")

    expect(response.status).toBe(200)
    expect(fetch.mock.calls[0][0]).toContain("search=mars")
})

it("con q vacío devuelve 400 sin llamar a NASA", async() => {
    vi.stubGlobal("fetch", vi.fn())

    expect((await request("/api/news?q=%20")).status).toBe(400)
    expect(fetch).not.toHaveBeenCalled() 
})

it("si NASA falla devuelve 502", async() => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(
        { ok: false, status: 500 }
    ))

    expect((await request("/api/news")).status).toBe(502)
})
