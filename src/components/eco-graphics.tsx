
export const HeroGraphic = () => (
    <svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
        <defs>
            <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.2" />
                <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity="0.2" />
            </linearGradient>
            <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                </feMerge>
            </filter>
        </defs>
        <rect width="400" height="200" fill="url(#grad1)" rx="10" />
        <path d="M 50 150 Q 150 50 250 150 T 450 150" stroke="hsl(var(--primary))" fill="transparent" strokeWidth="3" strokeLinecap="round" style={{ filter: 'url(#glow)' }} />
        <path d="M 20 120 Q 120 20 220 120 T 420 120" stroke="hsl(var(--accent))" fill="transparent" strokeWidth="2" strokeDasharray="5,5" strokeLinecap="round" />
        <circle cx="80" cy="80" r="10" fill="hsl(var(--primary))" opacity="0.5" />
        <circle cx="320" cy="120" r="15" fill="hsl(var(--accent))" opacity="0.6" />
        <circle cx="200" cy="60" r="5" fill="hsl(var(--foreground))" opacity="0.3" />
    </svg>
);


export const SpeakerGraphic1 = () => (
    <svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" className="w-48 h-auto">
        <defs>
            <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.1" />
                <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.3" />
            </linearGradient>
        </defs>
        <rect width="200" height="150" fill="url(#g1)" />
        <path d="M 20 130 C 80 30, 120 170, 180 70" stroke="hsl(var(--primary))" fill="none" strokeWidth="4" strokeLinecap="round"/>
        <circle cx="40" cy="80" r="8" fill="hsl(var(--primary))" opacity="0.7" />
        <circle cx="160" cy="50" r="5" fill="hsl(var(--accent))" opacity="0.8" />
    </svg>
);

export const SpeakerGraphic2 = () => (
     <svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" className="w-48 h-auto">
        <defs>
            <radialGradient id="g2">
                <stop offset="0%" stopColor="hsl(var(--accent))" stopOpacity="0.3" />
                <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity="0.05" />
            </radialGradient>
        </defs>
        <rect width="200" height="150" fill="url(#g2)" />
        <path d="M 10,10 L 190,10 L 100, 140 Z" stroke="hsl(var(--accent))" strokeWidth="4" fill="none" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M 10,60 L 190,60" stroke="hsl(var(--accent))" strokeWidth="2" fill="none" strokeDasharray="4" />
        <path d="M 100,10 L 100,140" stroke="hsl(var(--primary))" strokeWidth="1" fill="none" />
    </svg>
);

export const SpeakerGraphic3 = () => (
    <svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" className="w-48 h-auto">
        <g transform="translate(100, 75)">
            {[...Array(6)].map((_, i) => (
                <g key={i} transform={`rotate(${i * 60})`}>
                    <path d="M 0 0 C 30 20, 60 20, 90 0" stroke="hsl(var(--primary))" fill="none" strokeWidth="3" opacity={(i/10) + 0.4} />
                    <circle cx="50" cy="12" r="3" fill="hsl(var(--accent))" opacity="0.8"/>
                </g>
            ))}
        </g>
    </svg>
);
