export default function CapacityTable({
  title,
  note,
  rows,
}: {
  title: string;
  note: string;
  rows: { capacity: string; area: string; daily: string; monthly: string; idealFor: string }[];
}) {
  return (
    <section className="bg-surface py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl font-medium text-foreground sm:text-4xl">
          {title}
        </h2>
        <p className="mt-4 max-w-2xl text-slate-600">{note}</p>

        {/* Phones: one card per row instead of a sideways-scrolling table */}
        <div className="mt-8 grid gap-3 sm:hidden">
          {rows.map((row) => (
            <dl key={row.capacity} className="rounded-xl border border-slate-200 bg-white p-4 text-sm">
              <dt className="sr-only">Capacity</dt>
              <dd className="font-display text-lg font-semibold text-foreground">{row.capacity}</dd>
              <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2.5">
                {(
                  [
                    ["Area", row.area],
                    ["Daily generation", row.daily],
                    ["Monthly units", row.monthly],
                  ] as const
                ).map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-xs text-slate-500">{k}</dt>
                    <dd className="text-slate-700">{v}</dd>
                  </div>
                ))}
                <div className="col-span-2">
                  <dt className="text-xs text-slate-500">Ideal for</dt>
                  <dd className="text-slate-700">{row.idealFor}</dd>
                </div>
              </div>
            </dl>
          ))}
        </div>

        <div className="mt-8 hidden overflow-x-auto rounded-lg border border-slate-200 sm:block">
          <table className="w-full min-w-[40rem] text-left text-sm">
            <thead className="bg-surface text-foreground">
              <tr>
                <th className="px-5 py-3 font-semibold">Capacity</th>
                <th className="px-5 py-3 font-semibold">Area</th>
                <th className="px-5 py-3 font-semibold">Daily Generation</th>
                <th className="px-5 py-3 font-semibold">Monthly Units</th>
                <th className="px-5 py-3 font-semibold">Ideal For</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {rows.map((row) => (
                <tr key={row.capacity}>
                  <td className="px-5 py-4 font-semibold text-foreground">{row.capacity}</td>
                  <td className="px-5 py-4 text-slate-600">{row.area}</td>
                  <td className="px-5 py-4 text-slate-600">{row.daily}</td>
                  <td className="px-5 py-4 text-slate-600">{row.monthly}</td>
                  <td className="px-5 py-4 text-slate-600">{row.idealFor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
