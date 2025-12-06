export default function SectionBackground({ children }: { children: React.ReactNode }) {
    return (
        <div className="relative">
            <div className="absolute w-lvw h-full z-[-1]">
                <svg className="w-full h-full">
                    <defs>
                        <linearGradient id="gradient" cx="50%" cy="50%" r="50%">
                            <stop offset="0%" stopColor="currentColor" className="lg:text-transparent text-primary/10" />
                            <stop offset="40%" stopColor="currentColor" className="text-primary/30" />
                            <stop offset="60%" stopColor="currentColor" className="text-primary/30" />
                            <stop offset="100%" stopColor="currentColor" className="lg:text-transparent text-primary/10" />
                        </linearGradient>
                        <filter id="blur" x="0" y="0">
                            <feGaussianBlur in="SourceGraphic" stdDeviation="200" />
                        </filter>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#gradient)" filter="url(#blur)"/>
                </svg>
            </div>
            { children }
        </div>
    );
}