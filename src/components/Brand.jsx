import Link from "next/link"

export default function Brand() {
    return (
        <Link href="/" aria-label="downlink home" className="inline-flex w-fit items-center gap-small text-xl font-semibold tracking-tight text-platinum">
            <span className="flex size-7 items-end justify-center gap-0.5 rounded-card bg-platinum pb-1.5" aria-hidden="true">
                <span className="h-1.5 w-0.5 bg-ink-black" />
                <span className="h-2.5 w-0.5 bg-ink-black" />
                <span className="h-3.5 w-0.5 bg-tuscan-sun" />
            </span>
            downlink
        </Link>
    )
}
