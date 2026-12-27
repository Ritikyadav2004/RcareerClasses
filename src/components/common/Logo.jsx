import { Link } from 'react-router-dom';

export default function Logo({ className = '', variant = 'dark' }) {
  const isLight = variant === 'light';

  return (
    <Link to="/" className={`inline-flex items-center gap-2.5 group ${className}`}>
      <div className="relative flex items-center justify-center w-11 h-11 shrink-0">
        <svg viewBox="0 0 64 64" className="w-full h-full drop-shadow-sm" aria-hidden="true">
          <circle cx="32" cy="30" r="24" fill="#650B0B" stroke="#FFC107" strokeWidth="2.5" />
          <circle
            cx="32"
            cy="30"
            r="19"
            fill="none"
            stroke="#F5C451"
            strokeWidth="1.5"
            strokeDasharray="3 2"
          />
          <text
            x="32"
            y="37"
            textAnchor="middle"
            fontFamily="Georgia, serif"
            fontWeight="bold"
            fontSize="23"
            fill="#FFFFFF"
          >
            R
          </text>
          {/* Open book base */}
          <path
            d="M12 46 Q22 42 32 49 Q42 42 52 46 L50 53 Q41 49 32 55 Q23 49 14 53 Z"
            fill="#FFC107"
          />
          <path
            d="M14 48 Q23 45 32 51 Q41 45 50 48"
            stroke="#650B0B"
            strokeWidth="1.5"
            fill="none"
          />
        </svg>
      </div>
      <div className="leading-none">
        <span
          className={`block font-heading font-extrabold text-base sm:text-lg tracking-wide transition-colors ${
            isLight
              ? 'text-[#6B1116] group-hover:text-[#991B1B]'
              : 'text-white group-hover:text-[#FFC107]'
          }`}
        >
          R. CAREER
        </span>
        <span
          className={`block font-heading font-bold text-xs sm:text-sm tracking-widest ${
            isLight ? 'text-[#D97706]' : 'text-[#F5C451]'
          }`}
        >
          CLASSES
        </span>
      </div>
    </Link>
  );
}
