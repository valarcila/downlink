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
        <nav aria-label="navigation" className="flex flex-1 flex-wrap justify-center gap-1 text-label">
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
                        className={`flex items-center border-b-2 px-3 py-small transition-colors md:h-16 md:py-0 ${
                            active 
                            ? "border-tuscan-sun font-medium text-platinum"
                            : "border-transparent text-slate-gray hover:text-platinum"
                        }`}
                    >
                        {link.name}
                    </Link>
                )
            })}
        </nav>

    )
}
