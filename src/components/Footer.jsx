import Link from "next/link"
import Brand from "./Brand"

export default function Footer() {
    return (
        <footer className="mt-auto border-t border-deep-space-blue">
            <div className="mx-auto grid max-w-site gap-panel px-medium py-panel sm:grid-cols-3 sm:px-content lg:py-12">
                <div>
                    <Brand />
                    <p className="mt-medium text-label text-muted">Signals from space</p>
                </div>
                <nav aria-label="Footer navigation">
                    <h2 className="font-mono text-caption uppercase tracking-widest text-muted">Sections</h2>
                    <ul className="mt-3 space-y-3 text-label">
                        <li><Link href="/" className="hover:underline">Home</Link></li>
                        <li><Link href="/news" className="hover:underline">News</Link></li>
                    </ul>
                </nav>
                <div>
                    <h2 className="font-mono text-caption uppercase tracking-widest text-muted">News source</h2>
                    <a 
                        href="https://www.nasa.gov/wp-json/wp/v2/press-release"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-block text-label hover:underline"
                    >
                        NASA API (JSON)
                    </a>
                </div>
            </div>
            <div className="border-t border-deep-space-blue">
                <p className="mx-auto max-w-site px-medium py-medium font-mono text-caption text-muted sm:px-content">&copy; Valeria Arcila Rodríguez</p>
            </div>
        </footer>
    )
}
