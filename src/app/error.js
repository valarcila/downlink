// client component, recibe retry y boton con onClick
"use client"

export default function ErrorPage({ retry }) {
    return (
        <main className="mx-auto max-w-site px-content py-section">
            <h1 className="text-title font-semibold">Signal lost</h1>
            <p className="mt-small text-slate-gray">
                Could not load the news right now. Please try again.
            </p>
            <button
                type="button"
                onClick={retry}
                className="mt-content border-b-2 border-tuscan-sun font-medium"
            >
                Try again
            </button>
        </main>
    )
}
