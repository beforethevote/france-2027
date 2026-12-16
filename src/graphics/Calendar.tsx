import { useRef } from "react";
import { Cites } from "@/components/ui";
import { useApp } from "@/state/app";
import { useHeaderHeight, useReducedMotion, useScrollProgress } from "@/hooks/useMotion";
import { frDate } from "@/lib/format";

const DAY = 86400000, WIDTH = 210, LANES = 3;
const utc = (iso: string) => Date.parse(`${iso}T00:00:00Z`);
const iso = (t: number) => new Date(t).toISOString().slice(0, 10);

/** Le calendrier du scrutin : on avance dans le temps en faisant défiler la page. */
export function Calendar() {
  const { store } = useApp();
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const TOP = useHeaderHeight();
  const p = useScrollProgress(ref, TOP);
  const now = new Date(), start = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const { firstRound, secondRound, milestones } = store.election;
  // Au-delà de la passation de pouvoirs, les échéances restent dans « Tout le calendrier ».
  const list = milestones.filter((m) => utc(m.date) >= start && utc(m.date) <= utc(secondRound) + 14 * DAY);
  if (list.length < 2) return null;
  const end = utc(list.at(-1)!.date), days = (end - start) / DAY;
  const px = 15;
  const free = Array<number>(LANES).fill(-Infinity);
  const placed = list.map((m) => {
    const x = ((utc(m.date) - start) / DAY) * px;
    let lane = free.findIndex((f) => f <= x);
    if (lane < 0) lane = free.indexOf(Math.min(...free));
    free[lane] = x + WIDTH + 14;
    return { m, x, lane };
  });
  const day = reduced ? 0 : Math.round(p * days), date = iso(start + day * DAY);
  const target = date <= firstRound ? firstRound : secondRound;
  const left = Math.round((utc(target) - utc(date)) / DAY);
  const when = left < 0 ? "le scrutin est terminé" : target === firstRound ? "avant le premier tour" : "avant le second tour";
  return (
    <section aria-labelledby="calendrier-titre" className="no-print mb-12">
      <div ref={ref} style={reduced ? undefined : { height: "300vh" }}>
        <div className={reduced ? "" : "sticky overflow-hidden"} style={reduced ? undefined : { top: TOP, height: `calc(100dvh - ${TOP}px)` }}>
          <div className="rule-double pt-6">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <h2 id="calendrier-titre" className="kicker">Le calendrier du scrutin</h2>
              <a href="#apercu" className="link text-sm">Passer le calendrier</a>
            </div>
            <p className="t-display num mt-2" aria-hidden={!reduced}>{left > 0 ? `J−${left}` : left === 0 ? "Jour J" : frDate(date, true)}</p>
            <p className="mt-1 text-sm text-ink-2" aria-hidden={!reduced}>{frDate(date)}{left !== 0 ? `, ${when}` : target === firstRound ? ", premier tour" : ", second tour"}</p>
          </div>
          <div className={`relative mt-6 ${reduced ? "overflow-x-auto" : ""}`} style={{ height: 24 + LANES * 128 }}>
            {!reduced && <span aria-hidden="true" className="absolute left-[18%] top-0 z-10 size-3.5 -translate-x-1/2 bg-edition" />}
            <ol className="absolute top-0 h-full" style={reduced ? { width: days * px + WIDTH } : { left: "18%", width: days * px, transform: `translateX(${-p * days * px}px)` }}>
              <li aria-hidden="true" className="absolute left-0 right-0 top-1.5 h-px bg-line-strong" />
              {!reduced && <li aria-hidden="true" className="absolute left-0 top-[5px] h-[3px] bg-ink" style={{ width: p * days * px }} />}
              {placed.map(({ m, x, lane }) => <li key={`t-${m.date}${m.label}`} aria-hidden="true" className="absolute top-1.5 w-px bg-line-strong" style={{ left: x, height: 18 + lane * 128 }} />)}
              {placed.map(({ m, x, lane }) => {
                const past = reduced || utc(m.date) <= start + p * days * DAY + DAY / 2;
                return (
                  <li key={m.date + m.label} className="absolute top-1.5" style={{ left: x }}>
                    <div className={`absolute border-l bg-paper pl-2 pr-1 transition-colors ${past ? "border-ink" : "border-line-strong"}`} style={{ top: 14 + lane * 128, width: WIDTH }}>
                      <time dateTime={m.date} className={`num block text-sm font-bold transition-colors ${past ? "text-ink" : "text-muted"}`}>{frDate(m.date, true)}</time>
                      <p className={`text-[0.8125rem] leading-snug transition-colors ${past ? "text-ink" : "text-muted"}`}>{m.label}</p>
                      <Cites ids={m.sources} label={null} />
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
