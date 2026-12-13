"use client";
import { useMemo, useState } from "react";
import { calculateEstimate, type Estimate, type Size } from "@/lib/calculator-engine";

const SIZES: { v: Size; label: string; range: string; hint: string }[] = [
  { v: "XS", label: "Extra small", range: "Under 1 sq in", hint: "about a coin" },
  { v: "Small", label: "Small", range: "1 to 4 sq in", hint: "about a matchbook" },
  { v: "Medium", label: "Medium", range: "4 to 9 sq in", hint: "credit card to palm" },
  { v: "Large", label: "Large", range: "9 to 25 sq in", hint: "bigger than a palm" },
  { v: "XL", label: "Extra large", range: "Over 25 sq in", hint: "sleeve or back piece" },
];
const COLORS: { name: string; hex: string }[] = [
  { name: "Black", hex: "#0F172A" }, { name: "Red", hex: "#DC2626" }, { name: "Blue", hex: "#2563EB" },
  { name: "Green", hex: "#16A34A" }, { name: "Yellow", hex: "#EAB308" },
];
const LOCATIONS = ["Arm", "Leg", "Torso", "Back", "Ankle", "Face", "Finger", "Foot"];
const AGES = [
  { v: "5+yr", l: "More than 5 years old" },
  { v: "1-5yr", l: "1 to 5 years old" },
  { v: "<1yr", l: "Less than 1 year old" },
];
const SKINS = [
  { v: "I", l: "Type I: very pale, always burns" },
  { v: "II", l: "Type II: fair, usually burns" },
  { v: "III", l: "Type III: light olive, sometimes burns" },
  { v: "IV", l: "Type IV: olive or light brown" },
  { v: "V", l: "Type V: brown, rarely burns" },
  { v: "VI", l: "Type VI: dark brown to black" },
];
const STATES = [
  { v: "US_AVG", l: "Other / US average" },
  { v: "CA", l: "California" }, { v: "NY", l: "New York" }, { v: "FL", l: "Florida" },
  { v: "TX", l: "Texas" }, { v: "IL", l: "Illinois" },
];

const usd = (n: number) => "$" + n.toLocaleString("en-US");
const fieldCls = "h-11 w-full rounded-lg border border-line bg-section px-3 text-base focus:outline-none focus:ring-2 focus:ring-primary";
const labelCls = "mb-1.5 block text-sm font-semibold";
const pillCls = (on: boolean) => `flex min-h-[76px] cursor-pointer flex-col justify-center rounded-xl border-2 px-3.5 py-3 text-left text-sm transition-colors ${on ? "border-primary bg-blue-50" : "border-line bg-white hover:border-gray-300"}`;
const segCls = (on: boolean) => `flex-1 cursor-pointer rounded-lg border-2 px-3 py-2.5 text-center text-sm font-medium transition-colors ${on ? "border-primary bg-blue-50 text-primary" : "border-line bg-white hover:border-gray-300"}`;

export type CalcInitial = { size?: string; colors?: string[]; location?: string; state?: string; coverup?: string };

const EXAMPLE = { size: "Medium", colors: ["Black"], location: "Arm", age: "5+yr", skin: "III", professional: "yes", coverup: "no", state: "US_AVG" };

export default function Calculator({ initial = {}, exampleDefaults = false }: { initial?: CalcInitial; exampleDefaults?: boolean }) {
  const ex = exampleDefaults ? EXAMPLE : null;
  const [size, setSize] = useState(initial.size ?? ex?.size ?? "");
  const [colors, setColors] = useState<string[]>(initial.colors ?? ex?.colors ?? []);
  const [location, setLocation] = useState(initial.location ?? ex?.location ?? "");
  const [age, setAge] = useState(ex?.age ?? "");
  const [skin, setSkin] = useState(ex?.skin ?? "");
  const [professional, setProfessional] = useState(ex?.professional ?? "");
  const [coverup, setCoverup] = useState(initial.coverup ?? ex?.coverup ?? "");
  const [state, setState] = useState(initial.state ?? ex?.state ?? "");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const complete = !!(size && colors.length && location && age && skin && professional && coverup && state);
  const result: Estimate | null = useMemo(() => {
    if (!complete) return null;
    return calculateEstimate({
      size: size as Size, colors, location, age, skin,
      professional: professional === "yes", coverup: coverup === "yes", state,
    });
  }, [complete, size, colors, location, age, skin, professional, coverup, state]);

  const isExample = !!ex && size === ex.size && colors.length === 1 && colors[0] === "Black" && location === ex.location && age === ex.age && skin === ex.skin && professional === ex.professional && coverup === ex.coverup && state === ex.state;

  function toggleColor(c: string) {
    setColors((p) => (p.includes(c) ? p.filter((x) => x !== c) : [...p, c]));
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const err: Record<string, string> = {};
    if (!size) err.size = "Choose a tattoo size.";
    if (!colors.length) err.colors = "Select at least one ink color.";
    if (!location) err.location = "Choose where the tattoo is.";
    if (!age) err.age = "Choose how old the tattoo is.";
    if (!skin) err.skin = "Choose a skin type.";
    if (!professional) err.professional = "Tell us if it was done professionally.";
    if (!coverup) err.coverup = "Tell us if it is a cover-up.";
    if (!state) err.state = "Choose your state.";
    setErrors(err);
    setSubmitted(true);
    if (Object.keys(err).length) return;
    setTimeout(() => document.getElementById("results")?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  }

  const Err = ({ k }: { k: string }) =>
    errors[k] ? <p className="mt-1 text-sm text-red-600" role="alert">{errors[k]}</p> : null;

  return (
    <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-5 lg:items-start">
      <form onSubmit={submit} noValidate className="rounded-2xl border border-line bg-white p-6 shadow-[0_10px_25px_-5px_rgba(15,23,42,0.08)] sm:p-8 lg:col-span-3">
        <div className="grid gap-5 sm:grid-cols-2">
          <fieldset className="sm:col-span-2">
            <legend className={labelCls}>Tattoo size *</legend>
            <div className="grid grid-cols-1 gap-2 min-[420px]:grid-cols-2">
              {SIZES.map((z) => (
                <label key={z.v} className={pillCls(size === z.v)}>
                  <input type="radio" name="size" value={z.v} checked={size === z.v} onChange={() => setSize(z.v)} className="sr-only" />
                  <span className="block font-semibold">{z.label} <span className="font-normal text-gray-500">· {z.range.replace("Under ", "<").replace("Over ", ">")}</span></span>
                  <span className="mt-0.5 block text-xs text-gray-500 first-letter:uppercase">{z.hint}</span>
                </label>
              ))}
            </div>
            <p className="mt-1 text-sm text-gray-500">Measure length times width in inches. Body tattoos only.</p>
            {size === "XL" && <p className="mt-1 text-sm text-amber-700">Very large pieces vary a lot, so treat this as a rough range and get a clinic quote.</p>}
            <Err k="size" />
          </fieldset>

          <fieldset className="sm:col-span-2">
            <legend className={labelCls}>Ink colors * <span className="font-normal text-gray-500">(select all that apply)</span></legend>
            <div className="flex flex-wrap gap-2">
              {COLORS.map((c) => (
                <button type="button" key={c.name} onClick={() => toggleColor(c.name)} aria-pressed={colors.includes(c.name)}
                  className={`flex items-center gap-2 rounded-full border-2 px-4 py-2 text-sm font-medium transition-colors ${colors.includes(c.name) ? "border-primary bg-blue-50 text-primary" : "border-line bg-white hover:border-gray-300"}`}>
                  <span aria-hidden="true" className="inline-block h-4 w-4 rounded-full border border-black/10" style={{ backgroundColor: c.hex }} />
                  {c.name}
                  {colors.includes(c.name) && <span aria-hidden="true">✓</span>}
                </button>
              ))}
            </div>
            <Err k="colors" />
          </fieldset>

          <div>
            <label className={labelCls} htmlFor="location">Body location *</label>
            <select id="location" className={fieldCls} value={location} onChange={(e) => setLocation(e.target.value)}>
              <option value="">Select location</option>
              {LOCATIONS.map((l) => <option key={l}>{l}</option>)}
            </select>
            <p className="mt-1 text-sm text-gray-500">Finger and foot tattoos usually fade more slowly.</p>
            <Err k="location" />
          </div>

          <div>
            <label className={labelCls} htmlFor="age">Tattoo age *</label>
            <select id="age" className={fieldCls} value={age} onChange={(e) => setAge(e.target.value)}>
              <option value="">Select age</option>
              {AGES.map((a) => <option key={a.v} value={a.v}>{a.l}</option>)}
            </select>
            <Err k="age" />
          </div>

          <div>
            <label className={labelCls} htmlFor="skin">Skin type (Fitzpatrick) *</label>
            <select id="skin" className={fieldCls} value={skin} onChange={(e) => setSkin(e.target.value)}>
              <option value="">Select skin type</option>
              {SKINS.map((s) => <option key={s.v} value={s.v}>{s.l}</option>)}
            </select>
            <Err k="skin" />
          </div>

          <div>
            <label className={labelCls} htmlFor="state">State *</label>
            <select id="state" className={fieldCls} value={state} onChange={(e) => setState(e.target.value)}>
              <option value="">Select state</option>
              {STATES.map((s) => <option key={s.v} value={s.v}>{s.l}</option>)}
            </select>
            <p className="mt-1 text-xs text-gray-500">Showing the national US planning range. Local clinic rates vary by city, so ask clinics for exact quotes.</p>
            <Err k="state" />
          </div>

          <fieldset>
            <legend className={labelCls}>Who did the tattoo? *</legend>
            <div className="flex gap-2">
              <label className={segCls(professional === "yes")}><input type="radio" name="pro" className="sr-only" checked={professional === "yes"} onChange={() => setProfessional("yes")} />Tattoo studio</label>
              <label className={segCls(professional === "no")}><input type="radio" name="pro" className="sr-only" checked={professional === "no"} onChange={() => setProfessional("no")} />Amateur or homemade</label>
            </div>
            <Err k="professional" />
          </fieldset>

          <fieldset>
            <legend className={labelCls}>Is it a cover-up? *</legend>
            <div className="flex gap-2">
              <label className={segCls(coverup === "no")}><input type="radio" name="cover" className="sr-only" checked={coverup === "no"} onChange={() => setCoverup("no")} />No</label>
              <label className={segCls(coverup === "yes")}><input type="radio" name="cover" className="sr-only" checked={coverup === "yes"} onChange={() => setCoverup("yes")} />Yes, over an older tattoo</label>
            </div>
            <Err k="coverup" />
          </fieldset>
        </div>

        <button type="submit" className="mt-8 h-[52px] w-full rounded-lg bg-primary px-6 text-base font-semibold text-white hover:bg-blue-700">
          Calculate Estimate →
        </button>
        <p className="mt-3 text-center text-sm text-gray-500">
          Educational estimate only. Not medical advice or a quote. No email required.
        </p>
      </form>

      {result && (
        <a href="#results" className="fixed inset-x-0 bottom-0 z-20 flex items-center justify-between border-t border-line bg-white px-4 py-3 shadow-[0_-4px_16px_rgba(15,23,42,0.08)] lg:hidden">
          <span className="text-sm text-gray-500">Estimated total</span>
          <span className="font-bold tabular-nums text-primary">{usd(result.totalCostLow)}-{usd(result.totalCostHigh)}</span>
        </a>
      )}

      <aside id="results" className="scroll-mt-4 lg:sticky lg:top-4 lg:col-span-2">
        {!result ? (
          <div className="rounded-2xl border border-dashed border-line bg-white p-6 text-center">
            <p className="font-semibold">Your estimate appears here</p>
            <p className="mt-1 text-sm text-gray-500">Answer all 8 questions and it updates instantly. {submitted ? "Some answers are still missing." : ""}</p>
          </div>
        ) : (
          <div className="rounded-2xl border border-line bg-white p-6 shadow-[0_10px_25px_-5px_rgba(15,23,42,0.08)]">
            {isExample && <p className="mb-3 inline-block rounded bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-900">Default example: change any answer to customize</p>}
            <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-500">Estimated total</h2>
            <p className="mt-1 text-3xl font-bold tabular-nums text-primary sm:text-4xl">{usd(result.totalCostLow)}-{usd(result.totalCostHigh)}</p>
            <div className="mt-4 grid grid-cols-3 gap-2">
              <Stat label="Per session" value={usd(result.perSessionCost)} />
              <Stat label="Sessions" value={`${result.sessionsLow}-${result.sessionsHigh}`} />
              <Stat label="Timeline" value={`${result.timelineMonthsLow}-${result.timelineMonthsHigh} mo`} />
            </div>
            <p className="mt-4 rounded-lg bg-section p-3 text-sm">
              <strong>Estimate reliability: {result.reliabilityLabel}</strong> ({"★".repeat(result.reliabilityStars)}{"☆".repeat(5 - result.reliabilityStars)}). {result.reliabilityReason}
            </p>
            <p className="mt-2 text-xs text-gray-500">Not included: consultation fees, aftercare products, or extra sessions beyond the range shown. Sessions are spaced about 6-8 weeks apart.</p>

            <h3 className="mt-6 text-lg font-bold">Why this is your estimate</h3>
            {result.whyFactors.length === 0 ? (
              <p className="mt-2 text-sm text-gray-600">Nothing about your tattoo adds extra sessions beyond the baseline, so this is the simplest case.</p>
            ) : (
              <ul className="mt-3 space-y-3">
                {result.whyFactors.map((f) => (
                  <li key={f.name} className="rounded-xl border border-line p-3">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-semibold">{f.name}</span>
                      <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-sm font-medium text-primary">{f.impact}</span>
                    </div>
                    <div className="mt-2 h-1.5 w-full rounded bg-section" aria-hidden="true">
                      <div className="h-1.5 rounded bg-primary" style={{ width: `${Math.min(100, Math.max(8, Math.abs(f.points) * 25))}%` }} />
                    </div>
                    <p className="mt-2 text-sm text-gray-600">{f.reason}</p>
                    <p className="mt-1 text-xs text-gray-500">Source: {f.source}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-line bg-white p-3">
      <div className="text-xs text-gray-500">{label}</div>
      <div className="mt-1 text-base font-bold tabular-nums sm:text-lg">{value}</div>
    </div>
  );
}
