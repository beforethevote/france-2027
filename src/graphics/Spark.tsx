import { useRef } from "react";
import { useSeen } from "@/hooks/useMotion";
import type { Indicator } from "@/types/schemas";

/** Courbe annuelle d'un indicateur, tracée à l'arrivée. Seulement pour les séries annuelles régulières. */
export function Spark({ ind }: { ind: Indicator }) {
  const ref = useRef<SVGSVGElement>(null);
  const seen = useSeen(ref);
  const s = ind.series;
  if (!s || s.length < 5 || ind.irregular || ind.projection) return null;
  const ys = s.map((p) => p.y), lo = Math.min(...ys), hi = Math.max(...ys);
  const at = (p: { y: number }, i: number) => [(i / (s.length - 1)) * 112 + 2, 30 - ((p.y - lo) / (hi - lo || 1)) * 26] as const;
  const pts = s.map(at), end = pts.at(-1)!;
  return (
    <span className="mt-auto block w-full pt-2">
      <svg ref={ref} viewBox="0 0 120 34" className={`spark h-9 w-full ${seen ? "spark-in" : ""}`} preserveAspectRatio="none" aria-hidden="true">
        <polyline points={pts.map((p) => p.join(",")).join(" ")} fill="none" stroke="var(--ink)" strokeWidth={1.75} vectorEffect="non-scaling-stroke" />
        <line x1={end[0]} x2={end[0]} y1={end[1]} y2={34} stroke="var(--edition)" strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
      </svg>
      <span className="num flex justify-between text-[0.6875rem] text-muted"><span>{s[0].x}</span><span>{s.at(-1)!.x}</span></span>
    </span>
  );
}
