export default function SectionHeading({
  eyebrow,
  title,
  aside,
  dark = false,
  className = "",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  aside?: React.ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={`flex flex-col justify-between gap-6 md:flex-row md:items-end ${className}`}>
      <div className="max-w-xl">
        {eyebrow && <span className={`text-sm ${dark ? "text-white/70" : "text-muted"}`}>{eyebrow}</span>}
        <h2 className={`mt-3 font-display text-3xl font-medium leading-tight sm:text-[2.6rem] ${dark ? "text-white" : "text-foreground"}`}>
          {title}
        </h2>
      </div>
      {aside && <div className={`max-w-xs text-sm leading-relaxed ${dark ? "text-white/70" : "text-muted"}`}>{aside}</div>}
    </div>
  );
}
