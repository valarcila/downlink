export default function NewsLayout({ children }) {
    return (
        <div className="mx-auto w-full max-w-site px-medium py-panel sm:px-content lg:pt-14 lg:pb-section">
            <p className="mb-3 flex items-center gap-small font-mono text-caption uppercase tracking-widest text-muted">
                <span className="size-1.5 bg-tuscan-sun" aria-hidden="true" />
                Newsroom
            </p>
            {children}
        </div>
    )
}
