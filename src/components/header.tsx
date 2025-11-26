import Link from "next/link";

export default function Header() {
    return (
        <header className="sticky top-0 z-20 px-6 py-3 bg-linear-to-tl from-black/50 to-blue-500/20 backdrop-blur-sm">
            <nav className="w-full flex items-center justify-between">
                <div className="text-white">
                    <a className="flex gap-2 center" href="/">
                        <span className="text-lg">Thomas Birk</span>
                    </a>
                </div>
                <div>
                    <ul className="flex gap-6">
                        <li>
                            <Link href="#about-section">Om</Link>
                        </li>
                        <li>
                            <Link href="#skills-section">Ferdigheter og Verktøy</Link>
                        </li>
                        <li>
                            <Link href="#contact-section">Kontakt</Link>
                        </li>
                    </ul>
                </div>
            </nav>
        </header>
    );
}