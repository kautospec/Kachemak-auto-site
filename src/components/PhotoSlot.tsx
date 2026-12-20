export function PhotoSlot({
  label,
  number,
  compact = false,
}: {
  label: string;
  number?: string;
  compact?: boolean;
}) {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[#0f1215]">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,242,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(0,242,255,0.08) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div className="pointer-events-none absolute inset-3 rounded-sm border border-dashed border-primary/25" />
      {number ? (
        <span className="absolute left-3 top-3 font-mono text-[10px] tracking-[0.24em] text-primary">
          {number}
        </span>
      ) : null}
      <p className="label-mono relative">Photo slot ready</p>
      <p
        className={`relative mt-2 px-4 text-center font-heading uppercase tracking-wide text-foreground/80 ${
          compact ? "text-lg" : "text-2xl"
        }`}
      >
        {label}
      </p>
      <p className="relative mt-2 px-6 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
        Swap in a shop photo
      </p>
    </div>
  );
}
