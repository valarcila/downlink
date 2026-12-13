import Brand from "./Brand"
import Nav from "./Nav"

export default function Header() {
    return (
        <header className="sticky top-0 z-40 border-b border-deep-space-blue bg-ink-black/95 backdrop-blur">
            <div className="mx-auto flex min-h-16 max-w-site items-center justify-between gap-x-medium px-medium sm:grid sm:grid-cols-[1fr_auto_1fr] sm:px-content">
                <Brand />
                <Nav />
            </div>
        </header>
    )
}
