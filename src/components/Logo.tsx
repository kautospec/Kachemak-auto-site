import { Link } from "react-router-dom";

export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <span
      className={`flex items-center justify-center rounded-sm bg-primary text-primary-foreground glow-cyan ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
        <path
          d="M12 3.5v10"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="square"
        />
        <path
          d="M6 13.5h12"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="square"
        />
        <path
          d="M8 17h8"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="square"
        />
        <path
          d="M10 20.5h4"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="square"
        />
      </svg>
    </span>
  );
}

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-3" aria-label="Kachemak Auto Specialties home">
      <LogoMark />
      <span className="leading-none">
        <span className="block font-heading text-lg font-semibold uppercase tracking-[0.14em] sm:text-xl">
          Kachemak Auto
        </span>
        <span className="block font-heading text-lg font-semibold uppercase tracking-[0.14em] sm:text-xl">
          Specialties
        </span>
      </span>
    </Link>
  );
}
