export default function Background() {
  return (
    <div className="bg-background fixed inset-0 z-[-1]">
      <div className="absolute inset-0">
        <svg
          className="from-secondary/50 to-primary/50 h-full w-full bg-linear-to-br via-transparent"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 200 100"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient
              id="bg-gradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop
                offset="0%"
                stopColor="currentColor"
                className="text-primary/20"
              />
              <stop
                offset="100%"
                stopColor="currentColor"
                className="text-foreground/20"
              />
            </linearGradient>
            <pattern
              id="grid"
              width="5"
              height="5"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 5 0 L 0 0 0 5"
                fill="none"
                stroke="white"
                strokeWidth="0.2"
              />
            </pattern>
            <mask id="circle">
              <rect width="100%" height="100%" fill="white" />
              <circle cx="5" cy="5" r="5" fill="black" />
            </mask>
            <pattern
              id="sub-grid"
              width="10"
              height="10"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 0 0 L 10 10 M 0 10 L 10 0"
                fill="none"
                stroke="white"
                strokeWidth="0.1"
                mask="url(#circle)"
              />
              <circle
                cx="5"
                cy="5"
                r="5"
                fill="none"
                stroke="white"
                strokeWidth="0.2"
                mask="url(#circle)"
              />
            </pattern>
            <mask id="grid-mask">
              <rect width="100%" height="100%" fill="url(#grid)" />
              <rect width="100%" height="100%" fill="url(#sub-grid)" />
            </mask>
          </defs>
          <rect
            width="100%"
            height="100%"
            fill="url(#bg-gradient)"
            mask="url(#grid-mask)"
          />
        </svg>
      </div>
    </div>
  );
}
