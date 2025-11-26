import Title2 from "../titles/title2";

interface SectionProps {
    children: React.ReactNode;
    id?: string;
    title?: string;
    icon: React.ReactNode;
}

export default function Section({ children, id, title="", icon }: SectionProps) {
    return (
        <section id={ id } className="h-lvh min-h-fit content-center relative">
            <div className="mb-16 relative">
                <div className="absolute w-lvw h-full z-[-1]">
                    <svg className="w-full h-full">
                        <defs>
                            <linearGradient id="gradient" cx="50%" cy="50%" r="50%">
                                <stop offset="0%" stopColor="currentColor" className="lg:text-transparent text-blue-500/10" />
                                <stop offset="40%" stopColor="currentColor" className="text-blue-500/30" />
                                <stop offset="60%" stopColor="currentColor" className="text-blue-500/30" />
                                <stop offset="100%" stopColor="currentColor" className="lg:text-transparent text-blue-500/10" />
                            </linearGradient>
                            <filter id="blur" x="0" y="0">
                                <feGaussianBlur in="SourceGraphic" stdDeviation="200" />
                            </filter>
                        </defs>
                        <rect width="100%" height="100%" fill="url(#gradient)" filter="url(#blur)"/>
                    </svg>
                </div>
                <div className="max-w-4xl mx-auto p-6 lg:p-8">
                    <Title2 icon={ icon }>{ title }</Title2>
                    { children }
                </div>
            </div>
        </section>
    );
}