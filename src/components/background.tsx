export default function Background() {
    return (
        <div className="fixed inset-0 z-[-1]  ">
            <div className="absolute inset-0">
                <svg className="w-full h-full bg-linear-to-br from-black via-black to-blue-500/50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 100" preserveAspectRatio="xMidYMid slice">
                    <defs>
                        <linearGradient id="bg-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="currentColor" className="text-blue-500/20"/>
                            <stop offset="100%" stopColor="currentColor" className="text-white/20" />
                        </linearGradient>
                        <pattern id="grid" width="5" height="5" patternUnits="userSpaceOnUse">
                            <path d="M 5 0 L 0 0 0 5" fill="none" stroke="white" strokeWidth="0.2"/>
                        </pattern>
                        <mask id="grid-mask">
                            <rect width="100%" height="100%" fill="url(#grid)" />
                        </mask>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#bg-gradient)" mask="url(#grid-mask)" />
                </svg>
            </div>
        </div>
    );
}