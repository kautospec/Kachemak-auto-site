export function ShieldCheckIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
      <path
        d="M12 2.6 20 6.1v5.3c0 5-3.4 8.5-8 10-4.6-1.5-8-5-8-10V6.1L12 2.6Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="m8.2 12.1 2.5 2.5 5.1-5.2"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DealerSeal({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 248 166"
      className={className}
      role="img"
      aria-label="Authorized dealer for Firstech and Arctic Start in Homer, Alaska"
    >
      <defs>
        <filter id="dealer-seal-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="1.8" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <path
        d="M20 3h208l17 17v126l-17 17H20L3 146V20L20 3Z"
        fill="#101418"
        stroke="#00F2FF"
        strokeWidth="2.2"
        filter="url(#dealer-seal-glow)"
      />
      <path
        d="M26 11h196l15 15v114l-15 15H26L11 140V26L26 11Z"
        fill="none"
        stroke="#00F2FF"
        strokeOpacity="0.55"
        strokeWidth="1.2"
      />
      <g transform="translate(112 18)" fill="none" stroke="#00F2FF" strokeWidth="1.7">
        <path d="M12 1.8 21.2 5.6v6.2c0 5.6-3.8 9.6-9.2 11.4C6.6 21.4 2.8 17.4 2.8 11.8V5.6L12 1.8Z" />
        <path d="m8.1 12.2 2.6 2.6 5.3-5.4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <path
        d="M30 58h188l8 8v16l-8 8H30l-8-8V66l8-8Z"
        fill="#00F2FF"
        filter="url(#dealer-seal-glow)"
      />
      <text
        x="124"
        y="79"
        textAnchor="middle"
        fill="#0B0D0F"
        fontFamily="Barlow Condensed, Arial Narrow, sans-serif"
        fontSize="15"
        fontWeight="600"
        letterSpacing="2.4"
      >
        AUTHORIZED DEALER
      </text>
      <text
        x="124"
        y="112"
        textAnchor="middle"
        fill="#F8FAFC"
        fontFamily="Barlow Condensed, Arial Narrow, sans-serif"
        fontSize="22"
        fontWeight="600"
        letterSpacing="1.6"
      >
        FIRSTECH
      </text>
      <text
        x="124"
        y="132"
        textAnchor="middle"
        fill="#F8FAFC"
        fontFamily="Barlow Condensed, Arial Narrow, sans-serif"
        fontSize="18"
        fontWeight="600"
        letterSpacing="1.8"
      >
        ARCTIC START
      </text>
      <text
        x="124"
        y="152"
        textAnchor="middle"
        fill="#A0A8B1"
        fontFamily="JetBrains Mono, monospace"
        fontSize="8"
        letterSpacing="1.8"
      >
        HOMER, ALASKA
      </text>
    </svg>
  );
}
