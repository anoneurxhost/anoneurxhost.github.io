import { ReactNode } from "react";

interface Props {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
  /** Accent colour for light mode. Dark mode is unchanged. */
  tone?: "blue" | "violet";
}

const SectionHeading = ({
  eyebrow,
  title,
  description,
  align = "center",
  className = "",
  tone = "violet",
}: Props) => (
  <div className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""} ${className}`}>
    {eyebrow && (
      <p className={`text-[11px] font-semibold uppercase tracking-[0.3em] dark:text-blue-400/90 ${tone === "violet" ? "text-violet-700" : "text-blue-600"}`}>
        {eyebrow}
      </p>
    )}
    <h2 className={`mt-3 text-3xl font-bold tracking-tight dark:text-white sm:text-4xl ${tone === "violet" ? "text-slate-950" : "text-slate-900"}`}>{title}</h2>
    {description && (
      <p className={`mt-4 text-base leading-relaxed dark:text-slate-400 sm:text-lg ${tone === "violet" ? "text-slate-600" : "text-slate-500"}`}>{description}</p>
    )}
  </div>
);

export default SectionHeading;