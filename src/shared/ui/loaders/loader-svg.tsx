export const LoaderSvg: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 700 350" {...props}>
    <defs>
      <filter id="goo">
        <feGaussianBlur stdDeviation="10" in="SourceGraphic" result="blur" />
        <feColorMatrix in="blur" type="matrix" values="
          1 0 0 0 0
          0 1 0 0 0
          0 0 1 0 0
          0 0 0 30 -10" result="goo" />
        <feComposite in="SourceGraphic" in2="goo" operator="atop" />
      </filter>

      <linearGradient id="g" x1="100%" x2="0" y1="0" y2="80%" gradientTransform="rotate(10)">
        <stop offset="10%" stopColor="hsl(10, 90%, 50%)" />
        <stop offset="22%" stopColor="hsl(35, 90%, 50%)" />
        <stop offset="38%" stopColor="hsl(45, 90%, 50%)" />
        <stop offset="50%" stopColor="hsl(180, 90%, 50%)" />
        <stop offset="70%" stopColor="hsl(210, 90%, 50%)" />
        <stop offset="84%" stopColor="hsl(280, 90%, 50%)" />
        <stop offset="100%" stopColor="hsl(320, 90%, 50%)" />
      </linearGradient>

      <mask id="mask">
        {Array.from({ length: 7 }).map((_, i) => (
          <g key={i}>
            <circle cx={50 + i * 100} cy="25" r="25" fill="white" />
            <line x1={50 + i * 100} x2={50 + i * 100} y1="100" y2="250" strokeWidth="50" stroke="white" strokeLinecap="round" />
            <circle cx={50 + i * 100} cy="325" r="25" fill="white" />
          </g>
        ))}
      </mask>
    </defs>

    <g filter="url(#goo)">
      <rect x="0" y="0" width="100%" height="100%" fill="url(#g)" mask="url(#mask)" />
    </g>
  </svg>
)