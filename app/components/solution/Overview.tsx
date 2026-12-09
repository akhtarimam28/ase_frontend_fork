export default function Overview({
  eyebrow,
  title,
  paragraphs,
}: {
  eyebrow: string;
  title: string;
  paragraphs: string[];
}) {
  return (
    <section className="bg-surface py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <span className="text-sm font-bold text-foreground">
          {eyebrow}
        </span>
        <h2 className="mt-3 font-display text-2xl font-medium text-foreground sm:text-3xl">
          {title}
        </h2>
        <div className="mt-6 space-y-4">
          {paragraphs.map((p, i) => (
            <p key={i} className="text-slate-600">
              {p}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
