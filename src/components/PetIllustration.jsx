export function PetIllustration({ species, accent = '#D97706' }) {
  switch (species) {
    case 'Dog':
      return (
        <svg viewBox="0 0 120 100" className="illustration-svg" aria-hidden="true">
          <ellipse cx="60" cy="82" rx="34" ry="8" fill="rgba(0,0,0,0.08)" />
          <ellipse cx="32" cy="44" rx="11" ry="20" transform="rotate(14 32 44)" fill={accent} />
          <ellipse cx="88" cy="44" rx="11" ry="20" transform="rotate(-14 88 44)" fill={accent} />
          <circle cx="60" cy="52" r="28" fill="#FFFBEB" stroke={accent} strokeWidth="3" />
          <circle cx="49" cy="47" r="4" fill="#1F2937" />
          <circle cx="71" cy="47" r="4" fill="#1F2937" />
          <circle cx="50.5" cy="45.5" r="1.3" fill="#FFFFFF" />
          <circle cx="72.5" cy="45.5" r="1.3" fill="#FFFFFF" />
          <ellipse cx="60" cy="57" rx="6" ry="4.5" fill="#1F2937" />
          <path d="M53 64 Q60 70 67 64" fill="none" stroke="#1F2937" strokeWidth="2.5" strokeLinecap="round" />
          <ellipse cx="60" cy="67" rx="4" ry="5" fill="#FB7185" />
        </svg>
      );
    case 'Cat':
      return (
        <svg viewBox="0 0 120 100" className="illustration-svg" aria-hidden="true">
          <ellipse cx="60" cy="82" rx="32" ry="8" fill="rgba(0,0,0,0.08)" />
          <polygon points="34,42 40,16 56,34" fill="#FFFFFF" stroke={accent} strokeWidth="3" strokeLinejoin="round" />
          <polygon points="86,42 80,16 64,34" fill="#FFFFFF" stroke={accent} strokeWidth="3" strokeLinejoin="round" />
          <polygon points="39,37 42,23 51,33" fill="#F9A8D4" />
          <polygon points="81,37 78,23 69,33" fill="#F9A8D4" />
          <circle cx="60" cy="54" r="26" fill="#FFFFFF" stroke={accent} strokeWidth="3" />
          <circle cx="50" cy="50" r="3.8" fill="#1F2937" />
          <circle cx="70" cy="50" r="3.8" fill="#1F2937" />
          <polygon points="56,57 64,57 60,62" fill="#F472B6" />
          <path d="M52 65 Q60 70 68 65" fill="none" stroke="#1F2937" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="25" y1="56" x2="42" y2="58" stroke={accent} strokeWidth="2" strokeLinecap="round" />
          <line x1="25" y1="63" x2="42" y2="62" stroke={accent} strokeWidth="2" strokeLinecap="round" />
          <line x1="95" y1="56" x2="78" y2="58" stroke={accent} strokeWidth="2" strokeLinecap="round" />
          <line x1="95" y1="63" x2="78" y2="62" stroke={accent} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'Bird':
      return (
        <svg viewBox="0 0 120 100" className="illustration-svg" aria-hidden="true">
          <ellipse cx="60" cy="84" rx="28" ry="7" fill="rgba(0,0,0,0.08)" />
          <ellipse cx="60" cy="54" rx="22" ry="25" fill="#FDE047" stroke={accent} strokeWidth="3" />
          <ellipse cx="47" cy="58" rx="10" ry="16" transform="rotate(12 47 58)" fill={accent} />
          <circle cx="64" cy="43" r="3.6" fill="#1F2937" />
          <polygon points="78,44 92,49 78,55" fill="#F97316" stroke="#C2410C" strokeWidth="2" strokeLinejoin="round" />
          <line x1="54" y1="78" x2="54" y2="85" stroke="#B45309" strokeWidth="3" strokeLinecap="round" />
          <line x1="66" y1="78" x2="66" y2="85" stroke="#B45309" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'Rabbit':
      return (
        <svg viewBox="0 0 120 100" className="illustration-svg" aria-hidden="true">
          <ellipse cx="60" cy="83" rx="30" ry="7" fill="rgba(0,0,0,0.08)" />
          <ellipse cx="45" cy="28" rx="7" ry="18" transform="rotate(-10 45 28)" fill="#FFF7ED" stroke={accent} strokeWidth="3" />
          <ellipse cx="75" cy="28" rx="7" ry="18" transform="rotate(10 75 28)" fill="#FFF7ED" stroke={accent} strokeWidth="3" />
          <ellipse cx="45" cy="29" rx="3.2" ry="11" transform="rotate(-10 45 29)" fill="#FDBA74" />
          <ellipse cx="75" cy="29" rx="3.2" ry="11" transform="rotate(10 75 29)" fill="#FDBA74" />
          <circle cx="60" cy="57" r="24" fill="#FFF7ED" stroke={accent} strokeWidth="3" />
          <circle cx="51" cy="53" r="3.5" fill="#1F2937" />
          <circle cx="69" cy="53" r="3.5" fill="#1F2937" />
          <ellipse cx="60" cy="60" rx="4" ry="3" fill="#FB7185" />
          <path d="M54 66 Q60 70 66 66" fill="none" stroke="#1F2937" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'Fish':
    default:
      return (
        <svg viewBox="0 0 120 100" className="illustration-svg" aria-hidden="true">
          <ellipse cx="60" cy="83" rx="28" ry="6" fill="rgba(0,0,0,0.08)" />
          <polygon points="34,52 16,35 22,52 16,69" fill="#38BDF8" stroke={accent} strokeWidth="2.5" strokeLinejoin="round" />
          <ellipse cx="62" cy="52" rx="26" ry="17" fill="#67E8F9" stroke={accent} strokeWidth="3" />
          <path d="M52 36 Q60 22 70 35" fill="#38BDF8" stroke={accent} strokeWidth="2.2" />
          <circle cx="75" cy="48" r="3.5" fill="#1F2937" />
          <circle cx="76" cy="47" r="1.2" fill="#FFFFFF" />
          <circle cx="96" cy="36" r="3" fill="#BAE6FD" stroke={accent} strokeWidth="1.5" />
          <circle cx="102" cy="26" r="2" fill="#BAE6FD" stroke={accent} strokeWidth="1.5" />
        </svg>
      );
  }
}

export function ProductIllustration({ category, accent = '#B45309' }) {
  switch (category) {
    case 'Food':
      return (
        <svg viewBox="0 0 120 100" className="illustration-svg" aria-hidden="true">
          <rect x="34" y="20" width="52" height="62" rx="10" fill="#FFFFFF" stroke={accent} strokeWidth="3" />
          <path d="M34 32 L86 32" stroke={accent} strokeWidth="2.5" />
          <circle cx="60" cy="55" r="13" fill={accent} opacity="0.16" />
          <circle cx="55" cy="53" r="3" fill={accent} />
          <circle cx="65" cy="53" r="3" fill={accent} />
          <ellipse cx="60" cy="60" rx="5" ry="4" fill={accent} />
        </svg>
      );
    case 'Beds':
      return (
        <svg viewBox="0 0 120 100" className="illustration-svg" aria-hidden="true">
          <ellipse cx="60" cy="60" rx="38" ry="20" fill="#FFFFFF" stroke={accent} strokeWidth="3" />
          <ellipse cx="60" cy="60" rx="24" ry="11" fill={accent} opacity="0.2" />
        </svg>
      );
    case 'Toys':
      return (
        <svg viewBox="0 0 120 100" className="illustration-svg" aria-hidden="true">
          <circle cx="48" cy="54" r="16" fill="#FFFFFF" stroke={accent} strokeWidth="3" />
          <path d="M62 46 Q78 36 86 52 Q76 68 62 58" fill={accent} opacity="0.25" stroke={accent} strokeWidth="3" />
        </svg>
      );
    case 'Accessories':
    default:
      return (
        <svg viewBox="0 0 120 100" className="illustration-svg" aria-hidden="true">
          <path d="M35 62 C35 36, 85 36, 85 62" fill="none" stroke={accent} strokeWidth="6" strokeLinecap="round" />
          <rect x="44" y="54" width="32" height="16" rx="8" fill="#FFFFFF" stroke={accent} strokeWidth="3" />
          <circle cx="60" cy="62" r="3" fill={accent} />
        </svg>
      );
  }
}
