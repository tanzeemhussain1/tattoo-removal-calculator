"use client";
import { useMemo, useState } from "react";
import { calculateEstimate, type Estimate, type Size } from "@/lib/calculator-engine";

const SIZES: { v: Size; label: string }[] = [
  { v: "XS", label: "Extra small (under 1 sq in, about a coin)" },
  { v: "Small", label: "Small (1-4 sq in, about a matchbook)" },
  { v: "Medium", label: "Medium (4-9 sq in, credit card to palm)" },
  { v: "Large", label: "Large (9-25 sq in, bigger than a palm)" },
  { v: "XL", label: "Extra large (over 25 sq in, sleeve or back piece)" },
];
const COLORS = ["Black", "Red", "Blue", "Green", "Yellow"];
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
const fieldCls = "w-full rounded-lg border border-line bg-white px-3 py-3 text-base focus:outline-none focus:ring-2 focus:ring-primary";
const labelCls = "mb-1.5 block text-sm font-semibold";

export type CalcInitial = { size?: string; colors?: string[]; location?: string; state?: string; coverup?: string };

export default function Calculator({ initial = {} }: { initial?: CalcInitial }) {
  const [size, setSize] = useState(initial.size ?? "");
  const [colors, setColors] = useState<string[]>(initial.colors ?? []);
  const [location, setLocation] = useState(initial.location ?? "");
  const [age, setAge] = useState("");
  const [skin, setSkin] = useState("");
  const [professional, setProfessional] = useState("");
  const [coverup, setCoverup] = useState(initial.coverup ?? "");
  const [state, setState] = useState(initial.state ?? "");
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
      <form onSubmit={submit} noValidate className="rounded-2xl border border-line bg-white p-6 sm:p-8 lg:col-span-3">
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className={labelCls} htmlFor="size">Tattoo size *</label>
            <select id="size" className={fieldCls} value={size} onChange={(e) => setSize(e.target.value)}>
              <option value="">Select size</option>
              {SIZES.map((s) => <option key={s.v} value={s.v}>{s.label}</option>)}
            </select>
            <p className="mt-1 text-sm text-gray-500">Measure length times width in inches. Body tattoos only.</p>
            {size === "XL" && <p className="mt-1 text-sm text-amber-700">Very large pieces vary a lot, so treat this as a rough range and get a clinic quote.</p>}
            <Err k="size" />
          </div>

          <fieldset className="sm:col-span-2">
            <legend className={labelCls}>Ink colors * <span className="font-normal text-gray-500">(select all that apply)</span></legend>
            <div className="flex flex-wrap gap-2">
              {COLORS.map((c) => (
                <button type="button" key={c} onClick={() => toggleColor(c)} aria-pressed={colors.includes(c)}
                  className={`rounded-full border px-4 py-2 text-sm font-medium ${colors.includes(c) ? "border-primary bg-primary text-white" : "border-line bg-white"}`}>
                  {c}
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

          <div>
            <label className={labelCls} htmlFor="pro">Professionally done? *</label>
            <select id="pro" className={fieldCls} value={professional} onChange={(e) => setProfessional(e.target.value)}>
              <option value="">Select</option>
              <option value="yes">Yes, a tattoo studio</option>
              <option value="no">No, amateur or homemade</option>
            </select>
            <Err k="professional" />
          </div>

          <div>
            <label className={labelCls} htmlFor="cover">Is it a cover-up? *</label>
            <select id="cover" className={fieldCls} value={coverup} onChange={(e) => setCoverup(e.target.value)}>
              <option value="">Select</option>
              <option value="no">No</option>
              <option value="yes">Yes, over an older tattoo</option>
            </select>
            <Err k="coverup" />
          </div>
        </div>

        <button type="submit" className="mt-8 h-[52px] w-full rounded-lg bg-primary px-6 text-base font-semibold text-white hover:bg-blue-700">
          Calculate Estimate →
        </button>
        <p className="mt-3 text-center text-sm text-gray-500">
          Educational estimate only. Not medical advice or a quote. No email required.
        </p>
      </form>

      <aside id="results" className="scroll-mt-4 lg:sticky lg:top-4 lg:col-span-2">
        {!result ? (
          <div className="rounded-2xl border border-dashed border-line bg-white p-6 text-center">
            <p className="font-semibold">Your estimate appears here</p>
            <p className="mt-1 text-sm text-gray-500">Answer all 8 questions and it updates instantly. {submitted ? "Some answers are still missing." : ""}</p>
          </div>
        ) : (
          <div className="rounded-2xl border border-line bg-white p-6">
            <h2 className="text-xl font-bold">Your estimate</h2>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <Stat label="Per session" value={usd(result.perSessionCost)} />
              <Stat label="Sessions" value={`${result.sessionsLow}-${result.sessionsHigh}`} />
              <div className="col-span-2"><Stat label="Estimated total" value={`${usd(result.totalCostLow)}-${usd(result.totalCostHigh)}`} /></div>
              <div className="col-span-2"><Stat label="Timeline" value={`${result.timelineMonthsLow}-${result.timelineMonthsHigh} months`} /></div>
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
    <div className="rounded-xl border border-line bg-white p-4">
      <div className="text-sm text-gray-500">{label}</div>
      <div className="mt-1 text-xl font-bold">{value}</div>
    </div>
  );
}
