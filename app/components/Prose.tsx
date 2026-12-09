export default function Prose({ sections }: { sections: { heading: string; body: string[] }[] }) {
  return (
    <section className="py-14">
      <div className="mx-auto max-w-3xl space-y-8 px-4 sm:px-6 lg:px-8">
        {sections.map((s) => (
          <div key={s.heading}>
            <h2 className="font-display text-xl font-medium text-foreground">{s.heading}</h2>
            {s.body.map((p) => (
              <p key={p} className="mt-3 text-sm leading-relaxed text-slate-600">{p}</p>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
