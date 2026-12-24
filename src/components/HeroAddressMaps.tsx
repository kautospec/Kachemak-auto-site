import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown, MapPin } from "lucide-react";
import { shop, shopMapLinks } from "../data/site";

const mapOptions = [
  { id: "apple", label: "Apple Maps", href: shopMapLinks.apple },
  { id: "google", label: "Google Maps", href: shopMapLinks.google },
] as const;

export function HeroAddressMaps() {
  const menuId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const focusMenuOnOpen = useRef(false);
  const [open, setOpen] = useState(false);

  const openMenu = (fromKeyboard: boolean) => {
    focusMenuOnOpen.current = fromKeyboard;
    setOpen(true);
  };

  const closeMenu = (restoreFocus: boolean) => {
    setOpen(false);
    if (restoreFocus) triggerRef.current?.focus();
  };

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (!target || rootRef.current?.contains(target)) return;
      closeMenu(false);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu(true);
        return;
      }

      const active = document.activeElement;
      if (!rootRef.current?.contains(active)) return;

      const items = itemRefs.current.filter((item): item is HTMLAnchorElement => item !== null);
      if (items.length === 0) return;

      const currentIndex = items.findIndex((item) => item === active);

      if (event.key === "ArrowDown") {
        event.preventDefault();
        const next = currentIndex < 0 ? 0 : (currentIndex + 1) % items.length;
        items[next]?.focus();
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        const next = currentIndex <= 0 ? items.length - 1 : currentIndex - 1;
        items[next]?.focus();
      } else if (event.key === "Home") {
        event.preventDefault();
        items[0]?.focus();
      } else if (event.key === "End") {
        event.preventDefault();
        items[items.length - 1]?.focus();
      } else if (event.key === "Tab") {
        closeMenu(false);
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    if (!open || !focusMenuOnOpen.current) return;
    const frame = window.requestAnimationFrame(() => {
      itemRefs.current[0]?.focus();
    });
    return () => window.cancelAnimationFrame(frame);
  }, [open]);

  return (
    <div ref={rootRef} className="w-full sm:w-auto">
      <button
        ref={triggerRef}
        type="button"
        className={`hero-address-trigger group inline-flex w-full max-w-full items-center gap-2 rounded-sm border bg-card/80 px-2.5 py-2 text-left font-heading text-sm uppercase leading-tight tracking-wide transition-colors sm:w-auto sm:px-3 sm:text-base lg:text-lg ${
          open ? "bg-secondary/70 text-primary" : "text-foreground hover:bg-secondary/50 hover:text-primary"
        }`}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-controls={menuId}
        aria-label={`${shop.street}, ${shop.city}. Choose Apple Maps or Google Maps`}
        onClick={() => {
          if (open) {
            closeMenu(false);
            return;
          }
          openMenu(false);
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            if (!open) openMenu(true);
          }
        }}
      >
        <MapPin
          className={`h-3.5 w-3.5 shrink-0 transition-colors sm:h-4 sm:w-4 ${
            open ? "text-primary" : "text-primary/80 group-hover:text-primary"
          }`}
          aria-hidden="true"
        />
        <span className="min-w-0 flex-1">
          41551 Wandering St, Unit 4
          <br />
          {shop.city}
        </span>
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${
            open ? "rotate-180 text-primary" : "text-muted-foreground group-hover:text-primary"
          }`}
          aria-hidden="true"
        />
      </button>
      {open ? (
        <div
          id={menuId}
          role="menu"
          aria-label="Open shop address in maps"
          className="mt-2 w-full overflow-hidden rounded-sm border border-border bg-popover/95 shadow-[0_16px_40px_-18px_rgba(0,0,0,0.85)] backdrop-blur-md sm:w-[232px]"
        >
          <p className="border-b border-border/80 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
            Open in maps
          </p>
          {mapOptions.map((option, index) => (
            <a
              key={option.id}
              ref={(node) => {
                itemRefs.current[index] = node;
              }}
              href={option.href}
              role="menuitem"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 px-3 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-foreground transition-colors hover:bg-secondary hover:text-primary focus-visible:bg-secondary focus-visible:text-primary"
              onClick={() => closeMenu(false)}
            >
              {option.label}
              <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            </a>
          ))}
        </div>
      ) : null}
    </div>
  );
}
