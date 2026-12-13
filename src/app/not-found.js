import Link from "next/link"

export default function NotFound() {
    return (
        <main className="mx-auto max-w-site px-content py-section">
            <h1 className="text-title font-semibold">No signal</h1>
            <p className="mt-small text-slate-gray">
                The page you are looking for does not exist.
            </p>
            <Link
                href="/"
                className="mt-content inline-block border-b-2 border-tuscan-sun font-medium"
            >
                Back to home
            </Link>
        </main>
    )
}
