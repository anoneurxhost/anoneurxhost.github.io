import { LucideIcon } from "lucide-react";

interface Props {
  icon: LucideIcon;
  title: string;
  description: string;
  /** Accent colour for light mode. Dark mode is unchanged. */
  tone?: "blue" | "violet";
}

const TONES = {
  blue: {
    card: "border-slate-200 bg-white hover:shadow-blue-500/5 hover:border-blue-300",
    chip: "bg-blue-100 ring-blue-200/60",
    icon: "text-blue-700",
    title: "text-slate-900",
    body: "text-slate-500",
  },
  violet: {
    card: "border-violet-100 bg-white/85 backdrop-blur hover:shadow-violet-500/10 hover:border-violet-300",
    chip: "bg-gradient-to-br from-violet-100 to-pink-50 ring-violet-200/70",
    icon: "text-violet-700",
    title: "text-slate-950",
    body: "text-slate-600",
  },
} as const;

const CapabilityCard = ({ icon: Icon, title, description, tone = "violet" }: Props) => {
  const t = TONES[tone];
  return (
    <div className={`group rounded-2xl border p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md dark:border-white/[0.06] dark:bg-white/[0.02] dark:shadow-none dark:hover:border-blue-500/30 dark:hover:bg-white/[0.04] ${t.card}`}>
      <div className={`flex h-11 w-11 items-center justify-center rounded-xl ring-1 dark:border dark:border-blue-500/20 dark:bg-blue-500/10 dark:ring-0 ${t.chip}`}>
        <Icon className={`h-5 w-5 dark:text-blue-400 ${t.icon}`} />
      </div>
      <h3 className={`mt-4 text-base font-semibold dark:text-white ${t.title}`}>{title}</h3>
      <p className={`mt-2 text-sm leading-relaxed dark:text-slate-400 ${t.body}`}>{description}</p>
    </div>
  );
};

export default CapabilityCard;