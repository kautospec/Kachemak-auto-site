import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Link } from "react-router-dom";

const base =
  "inline-flex items-center justify-center rounded-sm font-mono uppercase transition-colors disabled:pointer-events-none disabled:opacity-60";

const sizes = {
  sm: "h-8 px-3 text-[11px] tracking-[0.18em]",
  lg: "h-10 px-8 text-xs tracking-[0.2em]",
};

type Common = {
  children: ReactNode;
  className?: string;
  size?: keyof typeof sizes;
};

export function PrimaryLink({
  to,
  children,
  className = "",
  size = "lg",
}: Common & { to: string }) {
  return (
    <Link to={to} className={`${base} ${sizes[size]} bg-primary text-primary-foreground hover:bg-primary/90 ${className}`}>
      {children}
    </Link>
  );
}

export function OutlineLink({
  href,
  to,
  children,
  className = "",
  size = "lg",
  external = false,
}: Common & { href?: string; to?: string; external?: boolean }) {
  const classes = `${base} ${sizes[size]} border border-primary/40 bg-transparent text-foreground hover:border-primary hover:text-primary ${className}`;
  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    );
  }
  return (
    <a
      href={href}
      className={classes}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

export function PrimaryButton({
  children,
  className = "",
  size = "lg",
  ...props
}: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={`${base} ${sizes[size]} bg-primary text-primary-foreground hover:bg-primary/90 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export function OutlineButton({
  children,
  className = "",
  size = "lg",
  ...props
}: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={`${base} ${sizes[size]} border border-border bg-transparent text-foreground hover:border-primary hover:text-primary ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export function TextLink({
  to,
  children,
  className = "",
}: {
  to: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      to={to}
      className={`group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-primary ${className}`}
    >
      {children}
    </Link>
  );
}
