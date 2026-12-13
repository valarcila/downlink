export default function NewsLayout({ children }) {
    return (
        <div className="mx-auto w-full max-w-site px-content py-section">
            <p className="text-caption font-mono uppercase tracking-widest text-tuscan-sun">
                Newsroom
            </p>
            {children}
        </div>
    )
}
