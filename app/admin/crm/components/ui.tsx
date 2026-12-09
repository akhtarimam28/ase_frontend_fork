import type { QuoteStatus, Stage } from "../lib/types";
import { QUOTE_STATUSES, stageMeta } from "../lib/constants";

export function StageBadge({ stage }: { stage: Stage }) {
  const s = stageMeta(stage);
  return <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${s.color}`}>{s.label}</span>;
}

export function QuoteStatusBadge({ status }: { status: QuoteStatus }) {
  const s = QUOTE_STATUSES.find((q) => q.value === status)!;
  return <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${s.color}`}>{s.label}</span>;
}

export function PageHeader({ title, subtitle, actions }: { title: string; subtitle?: string; actions?: React.ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4 print:hidden">
      <div>
        <h1 className="font-display text-2xl font-medium text-foreground sm:text-3xl">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-muted">{subtitle}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

export function ErrorText({ error }: { error?: string | null }) {
  return error ? <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p> : null;
}

export function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  return (
    <div className="fixed inset-0 z-40 flex items-start justify-center overflow-y-auto bg-black/40 p-4 sm:p-10" onClick={onClose}>
      <div className="hero-rise w-full max-w-2xl rounded-2xl bg-white p-6 shadow-xl" onClick={(e) => e.stopPropagation()}>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-xl font-medium text-foreground">{title}</h2>
          <button onClick={onClose} className="text-2xl leading-none text-muted/70 hover:text-foreground/80" aria-label="Close">
            ×
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
