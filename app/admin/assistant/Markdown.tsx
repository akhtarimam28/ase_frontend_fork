import { Fragment } from "react";

/** Small, safe markdown renderer for agent replies (no HTML injection): headings, lists, tables, bold, italics, code, links. */
function inline(text: string, key = 0): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  const re = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\((https?:\/\/[^)\s]+)\)|https?:\/\/[^\s)]+|\*[^*\s][^*]*\*)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const t = m[0];
    const k = `${key}-${i++}`;
    if (t.startsWith("**")) out.push(<strong key={k} className="font-semibold text-foreground">{t.slice(2, -2)}</strong>);
    else if (t.startsWith("`")) out.push(<code key={k} className="rounded bg-surface px-1.5 py-0.5 text-[0.85em]">{t.slice(1, -1)}</code>);
    else if (t.startsWith("[")) {
      const label = t.slice(1, t.indexOf("]"));
      out.push(<a key={k} href={m[2]} target="_blank" rel="noopener noreferrer" className="text-brand-red underline underline-offset-2">{label}</a>);
    } else if (t.startsWith("http")) {
      let host = t;
      try { host = new URL(t).hostname.replace(/^www\./, ""); } catch {}
      out.push(<a key={k} href={t} target="_blank" rel="noopener noreferrer" className="text-brand-red underline underline-offset-2">{host}</a>);
    } else out.push(<em key={k}>{t.slice(1, -1)}</em>);
    last = m.index + t.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export default function Markdown({ text }: { text: string }) {
  const lines = text.replace(/\r/g, "").split("\n");
  const blocks: React.ReactNode[] = [];
  let i = 0;
  let k = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    // fenced block: client-ready message
    if (/^\s*```/.test(line)) {
      const body: string[] = [];
      i++;
      while (i < lines.length && !/^\s*```/.test(lines[i])) body.push(lines[i++]);
      i++;
      blocks.push(
        <div key={k++} className="my-3 rounded-xl border-l-4 border-green-500 bg-green-50 px-4 py-3">
          <div className="mb-1 text-[11px] font-medium uppercase tracking-[0.12em] text-green-700">Message for client</div>
          <p className="whitespace-pre-wrap text-sm text-foreground">{body.join("\n")}</p>
        </div>,
      );
      continue;
    }
    // table
    if (/^\s*\|.*\|\s*$/.test(line) && i + 1 < lines.length && /^\s*\|?\s*:?-{2,}/.test(lines[i + 1])) {
      const cells = (l: string) => l.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
      const head = cells(line);
      const rows: string[][] = [];
      i += 2;
      while (i < lines.length && /^\s*\|.*\|\s*$/.test(lines[i])) rows.push(cells(lines[i++]));
      blocks.push(
        <div key={k++} className="my-3 overflow-x-auto rounded-xl border border-black/5">
          <table className="w-full text-left text-sm">
            <thead className="bg-surface text-xs text-muted"><tr>{head.map((h, j) => <th key={j} className="px-3 py-2 font-medium">{inline(h, j)}</th>)}</tr></thead>
            <tbody>{rows.map((r, ri) => <tr key={ri} className="border-t border-black/5">{r.map((c, j) => <td key={j} className="px-3 py-2 tabular-nums">{inline(c, j)}</td>)}</tr>)}</tbody>
          </table>
        </div>,
      );
      continue;
    }
    const h = line.match(/^(#{1,4})\s+(.*)/);
    if (h) {
      blocks.push(<p key={k++} className={`mt-4 font-display font-medium text-foreground first:mt-0 ${h[1].length <= 2 ? "text-lg" : "text-base"}`}>{inline(h[2])}</p>);
      i++;
      continue;
    }
    if (/^\s*([-*•]|\d+[.)])\s+/.test(line)) {
      const ordered = /^\s*\d+[.)]/.test(line);
      const items: string[] = [];
      while (i < lines.length && /^\s*([-*•]|\d+[.)])\s+/.test(lines[i])) items.push(lines[i++].replace(/^\s*([-*•]|\d+[.)])\s+/, ""));
      const Tag = ordered ? "ol" : "ul";
      blocks.push(
        <Tag key={k++} className={`my-2 space-y-1 pl-5 ${ordered ? "list-decimal" : "list-disc"} marker:text-brand-red`}>
          {items.map((it, j) => <li key={j}>{inline(it, j)}</li>)}
        </Tag>,
      );
      continue;
    }
    if (/^---+$/.test(line.trim())) { blocks.push(<hr key={k++} className="my-3 border-black/10" />); i++; continue; }
    const para: string[] = [];
    while (i < lines.length && lines[i].trim() && !/^(#{1,4}\s|\s*([-*•]|\d+[.)])\s|\s*\||\s*```)/.test(lines[i])) para.push(lines[i++]);
    if (!para.length) para.push(lines[i++]);
    blocks.push(<p key={k++} className="my-2 leading-relaxed">{para.map((p, j) => <Fragment key={j}>{j > 0 && <br />}{inline(p, j)}</Fragment>)}</p>);
  }
  return <div className="text-sm text-foreground/90">{blocks}</div>;
}
