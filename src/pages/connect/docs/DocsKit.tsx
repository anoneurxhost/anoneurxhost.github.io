import { ReactNode, useState } from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, Check, Copy, Info, Lightbulb } from "lucide-react";

/* Building blocks for the Black Link guides: one look for every page. */

export const H2 = ({ id, children }: { id: string; children: ReactNode }) => (
  <h2 id={id} className="mt-12 scroll-mt-28 text-xl font-semibold tracking-tight text-slate-900 first:mt-0 sm:text-2xl">
    <a href={`#${id}`} className="hover:text-violet-700">
      {children}
    </a>
  </h2>
);

export const H3 = ({ children }: { children: ReactNode }) => (
  <h3 className="mt-8 text-base font-semibold text-slate-900">{children}</h3>
);

export const P = ({ children }: { children: ReactNode }) => (
  <p className="mt-4 leading-7 text-slate-600">{children}</p>
);

export const UL = ({ children }: { children: ReactNode }) => (
  <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-slate-600 marker:text-violet-400">{children}</ul>
);

export const C = ({ children }: { children: ReactNode }) => (
  <code className="rounded-md bg-violet-50 px-1.5 py-0.5 font-mono text-[0.85em] text-violet-800 ring-1 ring-violet-100">
    {children}
  </code>
);

export const DocLink = ({ to, children }: { to: string; children: ReactNode }) => (
  <Link to={to} className="font-medium text-violet-700 underline decoration-violet-300 underline-offset-2 hover:decoration-violet-600">
    {children}
  </Link>
);

/**
 * A terminal block. Lines starting with "#" are comments; other lines are
 * commands and get a "$" prompt. Copy copies only the commands.
 */
export const Cmd = ({ children, label }: { children: string; label?: string }) => {
  const [copied, setCopied] = useState(false);
  const lines = children.replace(/^\n+|\s+$/g, "").split("\n");
  const commands = lines.filter((l) => l.trim() && !l.trim().startsWith("#")).join("\n");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(commands);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <div className="mt-5 overflow-hidden rounded-xl border border-slate-800 bg-slate-950 shadow-sm">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2">
        <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">{label ?? "Terminal"}</span>
        <button
          type="button"
          onClick={copy}
          aria-label={copied ? "Copied" : "Copy commands"}
          className="inline-flex h-7 items-center gap-1.5 rounded-md px-2 text-xs text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="overflow-x-auto px-4 py-4 font-mono text-[13px] leading-relaxed">
        {lines.map((line, i) =>
          line.trim().startsWith("#") ? (
            <div key={i} className="text-slate-500">{line}</div>
          ) : line.trim() ? (
            <div key={i} className="text-slate-100">
              <span className="select-none text-violet-400">$ </span>
              {line}
            </div>
          ) : (
            <div key={i}>&nbsp;</div>
          )
        )}
      </pre>
    </div>
  );
};

/** Plain text output or a file, no prompt. */
export const Pre = ({ children, label }: { children: string; label?: string }) => (
  <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
    {label && (
      <div className="border-b border-slate-200 px-4 py-2 text-[10px] font-semibold uppercase tracking-widest text-slate-500">
        {label}
      </div>
    )}
    <pre className="overflow-x-auto px-4 py-4 font-mono text-[13px] leading-relaxed text-slate-700">
      {children.replace(/^\n+|\s+$/g, "")}
    </pre>
  </div>
);

const calloutStyles = {
  note: { icon: Info, box: "border-violet-200 bg-violet-50 text-violet-900", iconCls: "text-violet-600" },
  tip: { icon: Lightbulb, box: "border-emerald-200 bg-emerald-50 text-emerald-900", iconCls: "text-emerald-600" },
  warn: { icon: AlertTriangle, box: "border-amber-300 bg-amber-50 text-amber-900", iconCls: "text-amber-600" },
};

export const Callout = ({
  kind = "note",
  title,
  children,
}: {
  kind?: keyof typeof calloutStyles;
  title?: string;
  children: ReactNode;
}) => {
  const s = calloutStyles[kind];
  return (
    <div className={`mt-6 flex gap-3 rounded-xl border px-4 py-3.5 text-sm leading-6 ${s.box}`}>
      <s.icon className={`mt-0.5 h-4 w-4 shrink-0 ${s.iconCls}`} />
      <div>
        {title && <p className="font-semibold">{title}</p>}
        <div className={title ? "mt-1" : ""}>{children}</div>
      </div>
    </div>
  );
};

/** Numbered steps; each item is one step. */
export const Steps = ({ items }: { items: ReactNode[] }) => (
  <ol className="mt-6 space-y-6">
    {items.map((step, i) => (
      <li key={i} className="flex gap-4">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-violet-600 text-xs font-bold text-white">
          {i + 1}
        </span>
        <div className="min-w-0 flex-1 pt-0.5 leading-7 text-slate-600">{step}</div>
      </li>
    ))}
  </ol>
);

/** A simple two-or-more column table; the first row is the header. */
export const Table = ({ rows }: { rows: ReactNode[][] }) => {
  const [head, ...body] = rows;
  return (
    <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
      <table className="w-full min-w-[520px] text-left text-sm">
        <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
          <tr>
            {head.map((h, i) => (
              <th key={i} className="px-4 py-2.5 font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {body.map((r, i) => (
            <tr key={i} className="align-top">
              {r.map((cell, j) => (
                <td key={j} className={`px-4 py-3 leading-6 ${j === 0 ? "font-medium text-slate-800" : "text-slate-600"}`}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

/** A symptom → fix block for troubleshooting. */
export const Problem = ({ id, title, children }: { id: string; title: string; children: ReactNode }) => (
  <section id={id} className="mt-8 scroll-mt-28 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
    <h3 className="text-base font-semibold text-slate-900">
      <a href={`#${id}`} className="hover:text-violet-700">
        {title}
      </a>
    </h3>
    <div className="text-sm [&_p]:mt-3 [&_p]:leading-6 [&_ul]:mt-3 [&_ul]:leading-6">{children}</div>
  </section>
);
