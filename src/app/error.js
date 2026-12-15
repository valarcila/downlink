// client component, recibe { error, reset }
"use client"

export default function ErrorPage({ error, reset }) {
    return (
        <main className="mx-auto max-w-site px-content py-section">
            <h1 className="text-title font-semibold">Signal lost</h1>
            <p className="mt-small text-slate-gray">
                Could not load the news right now. Please try again.
            </p>
            {error.digest && (
                <p className="mt-small font-mono text-caption text-slate-gray">
                    Reference: {error.digest}
                </p>
            )}
            <button
                type="button"
                onClick={reset}
                className="mt-content border-b-2 border-tuscan-sun font-medium"
            >
                Try again
            </button>
        </main>
    )
}
