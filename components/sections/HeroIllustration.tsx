/**
 * Original illustration: a Punjab highway at golden hour, mustard (sarson) fields on both sides,
 * a cab heading into the distance and a milestone in the foreground. Pure inline SVG (no image request).
 */
export function HeroIllustration({ className = "" }: { className?: string }) {
  // centre-line dashes in perspective (vanishing point ~ x=300, y=250)
  const dashes = [
    { y: 262, h: 8, w: 3 },
    { y: 282, h: 12, w: 4 },
    { y: 310, h: 17, w: 6 },
    { y: 348, h: 24, w: 8 },
    { y: 400, h: 34, w: 11 },
    { y: 470, h: 46, w: 14 },
  ];
  return (
    <svg
      viewBox="0 0 600 520"
      className={className}
      role="img"
      aria-label="Illustration of a highway through yellow mustard fields at sunset, with a taxi driving towards Chandigarh and a roadside milestone showing 100 km"
    >
      <defs>
        <linearGradient id="hero-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FCEFC7" />
          <stop offset="0.75" stopColor="#F9D77E" />
          <stop offset="1" stopColor="#F4B400" />
        </linearGradient>
        <linearGradient id="hero-field-l" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F4B400" />
          <stop offset="1" stopColor="#E3A300" />
        </linearGradient>
        <clipPath id="hero-frame">
          <rect width="600" height="520" rx="28" />
        </clipPath>
      </defs>
      <g clipPath="url(#hero-frame)">
        <rect width="600" height="520" fill="url(#hero-sky)" />
        {/* sun */}
        <circle data-hero-sun cx="420" cy="196" r="92" fill="#FBE6A6" opacity="0.7" />
        <circle cx="420" cy="196" r="58" fill="#FFF6DA" />
        {/* birds */}
        <path data-hero-birds d="M150 120q8-8 16 0q8-8 16 0M196 98q6-6 12 0q6-6 12 0" fill="none" stroke="#3A3E47" strokeWidth="2.5" strokeLinecap="round" />
        {/* far tree line (kikar / shisham silhouettes) */}
        <path
          d="M0 252c20-14 36-10 50-4 10-16 34-18 46-4 12-10 30-8 40 4 18-12 40-10 52 2h60c10-12 30-14 42-2 14-14 38-12 48 2h30c12-14 34-12 44 0 14-10 34-10 46 2 16-14 40-12 52 0 14-8 30-8 44 0 12-12 32-10 46 0V262H0Z"
          fill="#3A3E47"
          opacity="0.55"
        />
        {/* fields */}
        <path d="M0 258H600V520H0Z" fill="url(#hero-field-l)" />
        {/* field rows converging to the vanishing point */}
        <g stroke="#C98A00" strokeWidth="2" opacity="0.55">
          <path d="M300 256L-200 520M300 256L-60 520M300 256L60 520M300 256L170 520" />
          <path d="M300 256L800 520M300 256L660 520M300 256L540 520M300 256L430 520" />
        </g>
        {/* road */}
        <path d="M288 254H312L470 520H130Z" fill="#17191E" />
        <path d="M288 254L130 520M312 254L470 520" stroke="#FFFDF7" strokeWidth="3" opacity="0.85" />
        {dashes.map((d) => (
          <rect key={d.y} x={300 - d.w / 2} y={d.y} width={d.w} height={d.h} rx="1" fill="#F4B400" />
        ))}
        {/* taxi driving away towards the horizon (rear view) */}
        <g transform="translate(306 286)">
          <g data-hero-taxi>
          <rect x="-24" y="-8" width="48" height="26" rx="7" fill="#FFFDF7" />
          <rect x="-18" y="-20" width="36" height="16" rx="6" fill="#FFFDF7" />
          <rect x="-15" y="-17" width="30" height="10" rx="3" fill="#2F3B48" />
          <rect x="-24" y="3" width="48" height="4" fill="#F4B400" />
          <rect x="-21" y="9" width="9" height="4" rx="2" fill="#B3261E" />
          <rect x="12" y="9" width="9" height="4" rx="2" fill="#B3261E" />
          <rect x="-7" y="10" width="14" height="5" rx="1" fill="#F4B400" />
          <rect x="-22" y="17" width="8" height="6" rx="2" fill="#17191E" />
          <rect x="14" y="17" width="8" height="6" rx="2" fill="#17191E" />
          {/* speed lines streaming behind the cab (animated by GSAP, invisible at rest) */}
          <g data-hero-speed stroke="#FFFDF7" strokeWidth="2" strokeLinecap="round" opacity="1">
            <line x1="-18" y1="28" x2="-18" y2="38" opacity="0" />
            <line x1="0" y1="30" x2="0" y2="42" opacity="0" />
            <line x1="18" y1="28" x2="18" y2="38" opacity="0" />
          </g>
          </g>
        </g>
        {/* milestone in the foreground */}
        <g transform="translate(470 318)">
          <g data-hero-milestone>
          <ellipse cx="50" cy="196" rx="70" ry="10" fill="#17191E" opacity="0.18" />
          <path d="M0 196V58A50 50 0 0 1 100 58V196Z" fill="#FFFDF7" stroke="#17191E" strokeWidth="3" />
          <path d="M5 70V58a45 45 0 0 1 90 0v12Z" fill="#F4B400" />
          <path d="M3 72H97" stroke="#17191E" strokeWidth="2.5" />
          <text
            x="50"
            y="56"
            textAnchor="middle"
            fontSize="15"
            fontWeight="800"
            fill="#17191E"
            style={{ fontFamily: "var(--font-display)", fontStretch: "75%" }}
          >
            CHANDIGARH
          </text>
          <text
            x="50"
            y="138"
            textAnchor="middle"
            fontSize="54"
            fontWeight="800"
            fill="#17191E"
            style={{ fontFamily: "var(--font-display)", fontStretch: "80%" }}
          >
            100
          </text>
          <text x="50" y="164" textAnchor="middle" fontSize="16" fontWeight="700" fill="#555A63" style={{ fontFamily: "var(--font-sans)" }}>
            km
          </text>
          </g>
        </g>
      </g>
    </svg>
  );
}
