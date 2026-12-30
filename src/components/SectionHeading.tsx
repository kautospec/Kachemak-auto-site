export function Eyebrow({
  children,
  withRule = false,
}: {
  children: string;
  withRule?: boolean;
}) {
  return (
    <p className={`label-mono ${withRule ? "flex items-center gap-3" : ""}`}>
      {withRule ? <span className="h-px w-10 bg-primary" /> : null}
      {children}
    </p>
  );
}

export function SectionHeading({
  kicker,
  title,
  body,
}: {
  kicker?: string;
  title: string;
  body?: string;
}) {
  return (
    <div className="max-w-2xl">
      {kicker ? <Eyebrow>{kicker}</Eyebrow> : null}
      <h2 className="mt-3 font-heading text-4xl uppercase leading-[1.05] tracking-tight sm:text-5xl">
        {title}
      </h2>
      {body ? <p className="mt-4 text-muted-foreground">{body}</p> : null}
    </div>
  );
}

export function PageHero({
  kicker,
  title,
  accent,
  body,
}: {
  kicker?: string;
  title: string;
  accent: string;
  body?: string;
}) {
  return (
    <div>
      {kicker ? <Eyebrow withRule>{kicker}</Eyebrow> : null}
      <h1 className={`${kicker ? "mt-5 " : ""}max-w-4xl font-heading text-5xl uppercase leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl`}>
        {title} <span className="text-primary">{accent}</span>
      </h1>
      {body ? <p className="mt-6 max-w-2xl text-lg text-muted-foreground">{body}</p> : null}
    </div>
  );
}
