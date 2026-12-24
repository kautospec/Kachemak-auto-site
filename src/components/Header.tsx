import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, Phone, X } from "lucide-react";
import { navLinks, shop } from "../data/site";
import { Logo, LogoMark } from "./Logo";

export function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 frosted">
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-3 px-5 sm:h-20 sm:gap-4 lg:h-24 lg:px-8">
        <Logo />
        <nav className="hidden items-center gap-6 md:flex lg:gap-8" aria-label="Primary">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `font-mono text-[11px] uppercase tracking-[0.22em] transition-colors hover:text-primary ${
                  isActive ? "text-primary" : "text-muted-foreground"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a
            href={shop.phoneHref}
            className="hidden items-center gap-2 font-mono text-xs tracking-wider text-foreground/90 transition-colors hover:text-primary lg:flex"
          >
            <Phone className="h-3.5 w-3.5" />
            {shop.phone}
          </a>
          <Link
            to="/book"
            className="hidden h-8 items-center rounded-sm bg-primary px-3 font-mono text-[11px] uppercase tracking-[0.18em] text-primary-foreground hover:bg-primary/90 sm:inline-flex"
          >
            Request a quote
          </Link>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-border text-foreground md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open
        ? createPortal(
            <div className="fixed inset-0 z-[80] md:hidden">
              <button
                type="button"
                className="absolute inset-0 bg-background/70"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
              />
              <div className="absolute inset-y-0 right-0 flex h-full w-[86%] max-w-sm flex-col border-l border-border bg-background px-6 py-8 shadow-2xl">
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <LogoMark className="h-9 w-9" />
                    <p className="label-mono">Menu</p>
                  </div>
                  <button
                    type="button"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-border"
                    aria-label="Close menu"
                    onClick={() => setOpen(false)}
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                <nav className="flex flex-col" aria-label="Mobile">
                  {navLinks.map((link) => (
                    <NavLink
                      key={link.to}
                      to={link.to}
                      className={({ isActive }) =>
                        `border-b border-border/60 py-4 font-heading text-2xl uppercase tracking-wide transition-colors hover:text-primary ${
                          isActive ? "text-primary" : "text-foreground"
                        }`
                      }
                    >
                      {link.label}
                    </NavLink>
                  ))}
                  <Link
                    to="/book"
                    className="border-b border-border/60 py-4 font-heading text-2xl uppercase tracking-wide text-primary"
                  >
                    Request a quote
                  </Link>
                </nav>
                <a
                  href={shop.phoneHref}
                  className="mt-8 flex items-center gap-3 font-mono text-sm text-muted-foreground"
                >
                  <Phone className="h-4 w-4 text-primary" />
                  {shop.phone}
                </a>
                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
                  {shop.street}
                  <br />
                  {shop.city}
                </p>
              </div>
            </div>,
            document.body,
          )
        : null}
    </header>
  );
}
