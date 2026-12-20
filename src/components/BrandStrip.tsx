import { brands } from "../data/site";

export function BrandStrip() {
  return (
    <section className="border-y border-border bg-card/40">
      <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
        <p className="label-mono text-center">Gear we install</p>
        <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {brands.map((brand) => (
            <li
              key={brand}
              className="font-heading text-lg uppercase tracking-[0.16em] text-muted-foreground/80"
            >
              {brand}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
