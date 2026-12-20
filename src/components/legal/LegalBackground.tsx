/**
 * Background for the legal pages, drawn in code: a guilloche (the interlaced line
 * pattern used on certificates and banknotes) over black with purple and red light.
 */
const point = (deg: number) => {
  const t = (deg * Math.PI) / 180;
  const r = 400 * (1 + 0.16 * Math.sin(9 * t) + 0.07 * Math.sin(18 * t + 0.8));
  return `${(r * Math.cos(t)).toFixed(1)} ${(r * Math.sin(t)).toFixed(1)}`;
};
const CURVE = `M${Array.from({ length: 180 }, (_, i) => point(i * 2)).join("L")}Z`;

const Rosette = ({ id, from, to, className }: { id: string; from: string; to: string; className: string }) => (
  <svg viewBox="-520 -520 1040 1040" className={`absolute ${className}`} fill="none">
    <defs>
      <linearGradient id={`${id}-ink`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor={from} />
        <stop offset="100%" stopColor={to} />
      </linearGradient>
      <path id={`${id}-curve`} d={CURVE} vectorEffect="non-scaling-stroke" />
    </defs>
    <g stroke={`url(#${id}-ink)`} strokeWidth="1">
      {Array.from({ length: 30 }, (_, i) => (
        <use key={i} href={`#${id}-curve`} transform={`rotate(${i * 2.6}) scale(${(1 - i * 0.027).toFixed(3)})`} opacity={(0.75 - i * 0.015).toFixed(2)} />
      ))}
    </g>
  </svg>
);

const LegalBackground = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none fixed inset-0 overflow-hidden bg-[#07060b] bg-[radial-gradient(60rem_42rem_at_88%_-8%,rgba(109,40,217,0.34),transparent_70%),radial-gradient(44rem_34rem_at_-6%_104%,rgba(190,24,50,0.22),transparent_70%)]"
  >
    <Rosette id="legal-a" from="#a78bfa" to="#e11d48" className="-right-[18rem] -top-[22rem] h-[58rem] w-[58rem] opacity-50 sm:-right-[14rem]" />
    <Rosette id="legal-b" from="#e11d48" to="#6d28d9" className="-bottom-[26rem] -left-[24rem] h-[50rem] w-[50rem] opacity-30" />
  </div>
);

export default LegalBackground;
