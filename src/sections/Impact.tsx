import { useState, type ReactNode } from "react";
import { CandidateName, Cites, Note, Section } from "@/components/ui";
import { useApp } from "@/state/app";
import { csgScenario, currentLegalAgeMonths, currentQuarters, formatAge, RETIREMENT_RULES, retirementDiff, SMIC_NET, SMIC_PROPOSED, smicScenario, vatScenario } from "@/lib/calculators";
import { euro, frNumber, signed } from "@/lib/format";

function Calc({ title, who, children, formula, assumptions, limits, sources }: { title: string; who?: string; children: ReactNode; formula: string; assumptions: string[]; limits: string; sources: string[] }) {
  return (
    <article className="card p-5 md:p-7">
      <h3 className="font-serif text-2xl font-medium">{title}</h3>
      {who && <p className="mt-1 text-sm text-muted">{who}</p>}
      <div className="mt-5">{children}</div>
      <dl className="mt-6 grid gap-4 border-t border-line pt-4 text-sm md:grid-cols-3">
        <div><dt className="label">Formule</dt><dd className="mt-1 font-mono text-xs leading-relaxed text-ink2">{formula}</dd></div>
        <div><dt className="label">Hypothèses</dt><dd className="mt-1"><ul className="list-disc space-y-1 pl-4 text-ink2">{assumptions.map((a) => <li key={a}>{a}</li>)}</ul></dd></div>
        <div><dt className="label">Limites</dt><dd className="mt-1 text-ink2">{limits}</dd></div>
      </dl>
      <div className="mt-4"><Cites ids={sources} showId /></div>
    </article>
  );
}
const NumInput = ({ label, value, onChange, min, max, step = 1, suffix }: { label: string; value: number; onChange: (v: number) => void; min?: number; max?: number; step?: number; suffix?: string }) => (
  <label className="flex flex-col gap-1"><span className="label">{label}</span>
    <span className="flex items-center gap-2"><input className="input num max-w-40" type="number" inputMode="decimal" value={Number.isFinite(value) ? value : ""} min={min} max={max} step={step} onChange={(e) => onChange(e.target.value === "" ? NaN : Number(e.target.value))} />{suffix && <span className="text-sm text-muted">{suffix}</span>}</span>
  </label>
);
const Result = ({ label, value, sub }: { label: string; value: string; sub?: string }) => (
  <div className="rounded bg-surface2 p-4"><p className="label">{label}</p><p className="num mt-1 font-serif text-3xl font-medium leading-tight">{value}</p>{sub && <p className="mt-1 text-xs text-muted">{sub}</p>}</div>
);

export function Impact() {
  const { store } = useApp();
  const src = (re: RegExp) => store.sources.filter((s) => re.test(s.url)).map((s) => s.id);
  const [year, setYear] = useState(1970);
  const [month, setMonth] = useState(6);
  const [share, setShare] = useState(100);
  const [gross, setGross] = useState(2200);
  const [rate, setRate] = useState(9.2);
  const [base, setBase] = useState(98.25);
  const [bill, setBill] = useState(1800);
  const [vatShare, setVatShare] = useState(100);
  const [pass, setPass] = useState(100);

  const age = currentLegalAgeMonths(year, month), quarters = currentQuarters(year, month);
  const smic = smicScenario(share / 100);
  const csg = csgScenario(gross, rate / 100, base / 100);
  const vat = vatScenario(bill, vatShare / 100, pass / 100);

  return (
    <Section id="impact" letter="I" title="Ce que cela changerait" lead={<p>Quatre simulateurs simples, construits uniquement sur des règles documentées. Ce sont des scénarios, pas des promesses de résultat. Ce que vous saisissez reste dans votre navigateur : rien n'est envoyé.</p>}>
      <div className="space-y-6">
        <Calc title="Âge de départ à la retraite" who="Règle en vigueur comparée à l'âge cible de chaque programme."
          formula="écart = âge cible du programme − âge légal en vigueur pour votre génération"
          assumptions={["Âge légal en vigueur : suspension de la réforme de 2023 par la loi de financement de la sécurité sociale pour 2026.", "Âges cibles : tels qu'écrits dans les programmes, sans calendrier de transition."]}
          limits="Aucun programme ne publie le calendrier génération par génération. L'âge cible n'est donc pas l'âge qui s'appliquerait forcément à vous. Carrières longues, pénibilité et décote ne sont pas simulées."
          sources={[...src(/A18825/), ...src(/programme\/retraites|theme\/retraites|reforme-des-retraites|programme\.pdf|melenchon-444841|ambition-francaise/)]}>
          <div className="flex flex-wrap gap-4">
            <NumInput label="Année de naissance" value={year} onChange={setYear} min={1950} max={2010} />
            {year === 1965 && <NumInput label="Mois de naissance" value={month} onChange={setMonth} min={1} max={12} />}
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <Result label="Âge légal en vigueur" value={age ? formatAge(age) : "Non couvert"} sub={age ? `Durée d'assurance requise : ${quarters} trimestres.` : "La fiche officielle consultée couvre les générations nées à partir de 1964."} />
          </div>
          {age && (
            <div className="mt-4 overflow-x-auto">
              <table className="tbl">
                <thead><tr><th scope="col">Candidat</th><th scope="col">Règle proposée</th><th scope="col" className="text-right">Écart avec la règle en vigueur</th></tr></thead>
                <tbody>
                  {RETIREMENT_RULES.map((r) => {
                    const d = retirementDiff(r, age);
                    const fmt = (m: number) => (m === 0 ? "aucun" : `${m > 0 ? "+" : "−"}${formatAge(Math.abs(m))}`);
                    return <tr key={r.candidate}><td><CandidateName id={r.candidate} /></td><td>{r.label}<span className="block text-xs text-muted">{r.caveat}</span></td><td className="num text-right font-medium">{d ? (d.min === d.max ? fmt(d.min) : `de ${fmt(d.min)} à ${fmt(d.max)}`) : "Non calculable"}</td></tr>;
                  })}
                </tbody>
              </table>
              <p className="mt-2 text-xs text-muted">Raphaël Glucksmann et Dominique de Villepin : aucun âge de départ documenté dans les sources consultées.</p>
            </div>
          )}
        </Calc>

        <Calc title="Smic à 1 700 € net" who="Proposition de Jean-Luc Mélenchon, appliquée « immédiatement » selon le programme."
          formula="gain mensuel = (1 700 − 1 477,93) × quotité de travail"
          assumptions={[`Smic net en vigueur depuis le 1er juin 2026 : ${euro(SMIC_NET)} pour un temps plein.`, "Le montant proposé s'applique au prorata du temps de travail."]}
          limits="Montant net indicatif. Les effets sur les prestations sous conditions de ressources, sur l'impôt, sur l'emploi et sur les salaires proches du Smic ne sont pas simulés."
          sources={[...src(/A18916/), ...src(/melenchon-444841/)]}>
          <NumInput label="Temps de travail" value={share} onChange={setShare} min={10} max={100} step={5} suffix="% d'un temps plein" />
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <Result label="Aujourd'hui" value={euro(smic.now)} sub="net par mois" />
            <Result label="Avec la mesure" value={euro(smic.after)} sub="net par mois" />
            <Result label="Différence" value={`+${euro(smic.monthly)}`} sub={`par mois, soit +${euro(smic.yearly)} par an (${signed(smic.pct)} %)`} />
          </div>
          <p className="mt-2 text-xs text-muted">Montant proposé : {euro(SMIC_PROPOSED, 0)} net pour un temps plein.</p>
        </Calc>

        <Calc title="Suppression de la CSG sur les salaires" who="Proposition de Gabriel Attal : jusqu'à 270 € de plus par mois."
          formula="gain mensuel = min(salaire brut × assiette × taux de CSG ; 270 €)"
          assumptions={[`Taux de CSG de ${frNumber(rate, 2)} % appliqué à ${frNumber(base, 2)} % du salaire brut : hypothèse de droit actuel, modifiable, qui ne vient pas des sources consultées.`, "Plafond de 270 € par mois : chiffre du candidat."]}
          limits="Le candidat donne un exemple : 270 € pour un salaire de 2 200 € net. Avec l'hypothèse par défaut, le calcul peut donner un peu moins ; l'écart peut tenir au salaire brut retenu ou à la prise en compte de la CRDS. Les économies prévues pour financer la mesure ne sont pas simulées."
          sources={[...src(/plan-salaires-travail/), ...src(/programme\.pdf/)]}>
          <div className="flex flex-wrap gap-4">
            <NumInput label="Salaire brut mensuel" value={gross} onChange={setGross} min={0} step={50} suffix="€" />
            <NumInput label="Taux de CSG (hypothèse)" value={rate} onChange={setRate} min={0} max={20} step={0.1} suffix="%" />
            <NumInput label="Assiette (hypothèse)" value={base} onChange={setBase} min={0} max={100} step={0.25} suffix="% du brut" />
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <Result label="CSG estimée aujourd'hui" value={euro(csg.csg)} sub="par mois, selon l'hypothèse" />
            <Result label="Gain mensuel estimé" value={`+${euro(csg.gain)}`} sub={csg.capped ? "Plafond de 270 € atteint." : "Sous le plafond de 270 €."} />
            <Result label="Sur un an" value={`+${euro(csg.yearly, 0)}`} />
          </div>
        </Calc>

        <Calc title="TVA sur l'énergie à 5,5 %" who="Proposition de Marine Le Pen."
          formula="économie = part taxée − (part taxée ÷ (1 + 20 %)) × (1 + 5,5 %), multipliée par le taux de répercussion"
          assumptions={["Taux de TVA actuel de 20 % sur la part de la facture indiquée : hypothèse modifiable, non tirée des sources consultées.", "Répercussion de la baisse sur le prix payé : 100 % par défaut, modifiable."]}
          limits="Une partie des factures (abonnements, certaines taxes) peut déjà relever d'un autre taux. Rien ne garantit que la baisse soit entièrement répercutée. La conformité de la mesure au droit européen de la TVA n'a pas été vérifiée dans cette version. Coût pour les finances publiques non précisé dans les sources."
          sources={src(/renaissance-europeenne|europe-des-nations/)}>
          <div className="flex flex-wrap gap-4">
            <NumInput label="Facture annuelle d'énergie" value={bill} onChange={setBill} min={0} step={50} suffix="€ TTC" />
            <NumInput label="Part taxée à 20 %" value={vatShare} onChange={setVatShare} min={0} max={100} step={5} suffix="%" />
            <NumInput label="Baisse répercutée" value={pass} onChange={setPass} min={0} max={100} step={5} suffix="%" />
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <Result label="Facture aujourd'hui" value={euro(bill || 0, 0)} sub="par an" />
            <Result label="Facture estimée" value={euro(vat.after, 0)} sub="par an" />
            <Result label="Économie estimée" value={`−${euro(vat.saving, 0)}`} sub={`soit ${frNumber(vat.pct, 1)} % de la facture`} />
          </div>
        </Calc>
      </div>
      <div className="mt-6"><Note>D'autres simulateurs (impôt sur le revenu, allocations familiales, succession) demanderaient des paramètres que les programmes ne publient pas encore. Ils ne sont pas proposés plutôt que d'être inventés.</Note></div>
    </Section>
  );
}
