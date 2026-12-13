"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

// secciones
const links = [
    { name: "Home", href: "/" },
    { name: "News", href: "/news" }
]

export default function Nav() {
    // usePathname() = hook, use client
    // obtener ruta actual
    const pathname = usePathname()

    return (
        <nav aria-label="navigation" className="flex min-h-16 flex-wrap items-stretch justify-end gap-small text-label sm:justify-center">
            {links.map(link => {
                const current = pathname === link.href
                // marcar seccion si page o children
                const active = current || 
                    (link.href !== "/" && pathname.startsWith(`${link.href}/`))

                return (
                    <Link 
                        key={link.href}
                        href={link.href}
                        aria-current={current ? "page" : undefined}
                        className={`flex items-center border-b-2 px-small py-small transition-colors sm:px-medium ${
                            active 
                            ? "border-tuscan-sun font-medium text-platinum"
                            : "border-transparent text-muted hover:text-platinum"
                        }`}
                    >
                        {link.name}
                    </Link>
                )
            })}
        </nav>

    )
}
