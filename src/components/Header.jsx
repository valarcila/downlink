import Link from "next/link"
import Navigation from "./Navigation"

export default function Header() {
    return (
        <header className="bg-ink-black border-b border-deep-space-blue">
            <div className="mx-auto flex max-w-site flex-col items-center gap-small px-content py-small md:h-16 md:flex-row md:py-0">
                <Link href="/" className="text-xl font-semibold tracking-tight">downlink</Link>
                <Navigation />
            </div>
        </header>
    )
}
