import React from "react";
import type { LucideIcon } from "lucide-react";

export interface StackStep {
  id?: string;
  title: string;
  description?: string;
  icon?: LucideIcon | React.ReactNode;
  muted?: boolean;
}

interface Props {
  steps: StackStep[];
  className?: string;
  /** Accent colour for light mode. Dark mode is unchanged. */
  tone?: "blue" | "violet";
}

const TONES = {
  blue: {
    card: "border-slate-200 bg-white hover:border-blue-300 hover:shadow-blue-500/5",
    chip: "bg-blue-100 ring-blue-200/60",
    icon: "text-blue-700",
    title: "text-slate-900",
    body: "text-slate-500",
    line: "bg-slate-300",
    dot: "bg-blue-500",
  },
  violet: {
    card: "border-violet-100 bg-white/85 backdrop-blur hover:border-violet-300 hover:shadow-violet-500/10",
    chip: "bg-gradient-to-br from-violet-100 to-pink-50 ring-violet-200/70",
    icon: "text-violet-700",
    title: "text-slate-950",
    body: "text-slate-600",
    line: "bg-violet-200",
    dot: "bg-pink-400",
  },
} as const;

const StackDiagram = ({ steps, className = "", tone = "violet" }: Props) => {
  const t = TONES[tone];
  return (
  <div className={className} role="img" aria-label="Architecture flow">
    <ul className="flex flex-col items-stretch">
      {steps.map((step, i) => {
        const Icon = step.icon;
        const isNode = React.isValidElement(Icon);
        const IconComponent = isNode ? null : (Icon as LucideIcon | undefined);
        return (
          <li key={step.id ?? step.title} className="flex flex-col items-center">
            <div
              className={`w-full rounded-2xl border p-4 transition-all ${
                step.muted
                  ? `${t.card} shadow-sm opacity-70 dark:bg-white/[0.03] dark:border-white/[0.05]`
                  : `${t.card} shadow-sm hover:shadow-md dark:bg-white/[0.03] dark:border-white/10 dark:hover:border-blue-500/30 dark:hover:shadow-none`
              }`}
            >
              <div className="flex items-center gap-3">
                {Icon && (
                  <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1 dark:border dark:border-blue-500/20 dark:bg-blue-500/10 dark:ring-0 ${t.chip}`}>
                    {isNode ? Icon : <IconComponent className={`h-4.5 w-4.5 dark:text-blue-400 ${t.icon}`} />}
                  </div>
                )}
                <div className="min-w-0">
                  <p className={`truncate text-sm font-semibold dark:text-white ${t.title}`}>{step.title}</p>
                  {step.description && (
                    <p className={`mt-0.5 text-xs dark:text-slate-400 ${t.body}`}>{step.description}</p>
                  )}
                </div>
              </div>
            </div>
            {i < steps.length - 1 && (
              <div className={`relative h-8 w-px dark:bg-white/10 ${t.line}`} aria-hidden="true">
                <span className={`absolute left-1/2 top-0 h-1.5 w-1.5 rounded-full dark:bg-blue-400 animate-connect-flow motion-reduce:hidden ${t.dot}`} />
              </div>
            )}
          </li>
        );
      })}
    </ul>
  </div>
  );
};

export default StackDiagram;