export function formatDate(date) {
    if (!date) return null

    return new Date(date).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric"
    })
}

export function toPlainText(text) {
    return text
        .replaceAll(/<[^>]*>/g, "")
        .replaceAll("&#8217;", "'")
        .replaceAll("&hellip;", "...")
        .replaceAll("&amp;", "&")
        .trim()
}
