import Image from "next/image";
export default function HowItWorks({
  title,
  steps,
  configs,
  image,
}: {
  title: string;
  steps: string[];
  configs: { title: string; desc: string; highlighted?: boolean }[];
  image?: string;
}) {
  return (
    <section className="bg-surface py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <div>
            <span className="text-sm font-bold text-foreground">
              How It Works
            </span>
            <h2 className="mt-3 font-display text-2xl font-medium text-foreground sm:text-3xl">
              {title}
            </h2>
            <ol className="mt-6 space-y-3">
              {steps.map((step, i) => (
                <li key={i} className="flex gap-3 text-sm text-slate-600">
                  <span className="font-semibold text-foreground">{i + 1}.</span>
                  {step}
                </li>
              ))}
            </ol>
          </div>

          <div className="relative h-64 overflow-hidden rounded-lg lg:h-full">
            <div className="absolute inset-0 bg-linear-to-br from-slate-400 via-slate-500 to-slate-700" />
            {image && <Image src={image} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />}
          </div>
        </div>

        <p className="mt-10 max-w-2xl text-slate-600">
          Astral Solar installs two types of configurations, depending on
          your load profile and grid connection:
        </p>

        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {configs.map((config) => (
            <div
              key={config.title}
              className={`rounded-xl p-8 ${
                config.highlighted
                  ? "bg-brand-navy/10 border-2 border-[#0b0b0c]/20"
                  : "border border-slate-200 bg-white"
              }`}
            >
              <h3 className="text-lg font-semibold text-foreground">
                {config.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {config.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
