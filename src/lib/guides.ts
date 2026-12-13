import { calculateEstimate, type Estimate, type EstimateInput, type Size } from "@/lib/calculator-engine";

export const BASE: EstimateInput = {
  size: "Medium", colors: ["Black"], location: "Arm", age: "5+yr", skin: "II",
  professional: true, coverup: false, state: "US_AVG",
};

export const SIZE_LABEL: Record<Size, string> = {
  XS: "extra small (under 1 sq in)", Small: "small (1-4 sq in)", Medium: "medium (4-9 sq in)",
  Large: "large (9-25 sq in)", XL: "extra large (over 25 sq in)",
};
const STATE_NAME: Record<string, string> = { CA: "California", NY: "New York", FL: "Florida", TX: "Texas", IL: "Illinois" };

export type Guide = {
  path: string; slug: string; kind: "state" | "size" | "color" | "location" | "coverup" | "city" | "topic";
  title: string; h1: string; description: string; intro: string;
  input: EstimateInput; varyLabel: string; rows: { label: string; input: EstimateInput }[];
  why: string; faq: { q: string; a: string }[];
};

const sizes: Size[] = ["XS", "Small", "Medium", "Large", "XL"];
const sizeName: Record<Size, string> = { XS: "Extra small", Small: "Small", Medium: "Medium", Large: "Large", XL: "Extra large" };
const slugSize: Record<Size, string> = { XS: "extra-small", Small: "small", Medium: "medium", Large: "large", XL: "extra-large" };

export const GUIDES: Guide[] = [];

for (const [code, name] of Object.entries(STATE_NAME)) {
  const input = { ...BASE, state: code };
  GUIDES.push({ path: "",
    slug: `${name.toLowerCase().replace(" ", "-")}`, kind: "state",
    title: `Tattoo Removal Cost in ${name}: Estimate by Size`,
    h1: `How much does tattoo removal cost in ${name}?`,
    description: `Estimated laser tattoo removal cost in ${name} by tattoo size, with sessions and timeline. Free calculator, no email needed.`,
    intro: `This guide shows estimated laser tattoo removal prices in ${name}. Our model shows one national US planning range for every state, because we could not verify state-by-state clinic prices. Real prices in ${name} vary by city and clinic.`,
    input, varyLabel: "Tattoo size",
    rows: sizes.map((s) => ({ label: sizeName[s], input: { ...input, size: s } })),
    why: `The biggest driver of price in any state is tattoo size. Our figures are a national US planning range, not ${name} clinic prices. Clinic prices in ${name} vary by city, so get at least two quotes. For one published benchmark, Removery lists $328 per session for a tattoo under 4 sq in, with no location differences on its price page (see our Removery cost breakdown).`,
    faq: [
      { q: `Is tattoo removal more expensive in ${name} than the US average?`, a: `Our model uses the same US planning range for every state, $${calculateEstimate(input).perSessionCost} per session for a medium tattoo, because we have not verified state-by-state clinic prices. Real clinic prices vary by city and clinic, so get quotes.` },
      { q: "Is this a quote?", a: "No. It is an educational estimate. Only a clinic that examines your tattoo can give a quote." },
      ...(code === "NY" ? [{ q: "Are there published New York prices?", a: "One published example: a Manhattan dermatology practice lists $800 per session for tattoos under 20 cm², plus $50 for each additional 10 cm². It is a single practice, not a New York average, and it is well above our national planning range." }] : []),
    ],
  });
}

for (const s of sizes) {
  const input = { ...BASE, size: s };
  const nm = sizeName[s].toLowerCase();
  GUIDES.push({ path: "",
    slug: `${slugSize[s]}-tattoo`, kind: "size",
    title: `${sizeName[s]} Tattoo Removal Cost: Price & Sessions`,
    h1: `How much does ${nm} tattoo removal cost?`,
    description: `Estimated cost, sessions and timeline to remove a ${SIZE_LABEL[s]} tattoo, with the factors that change it. Free calculator.`,
    intro: `A ${SIZE_LABEL[s]} tattoo is priced from a size-based rate per session. Below is our estimate for a professional black-ink tattoo on the arm, compared with other sizes.`,
    input, varyLabel: "Tattoo size",
    rows: sizes.map((sz) => ({ label: sizeName[sz], input: { ...input, size: sz } })),
    why: "Size sets the price per session and adds sessions for larger pieces. Ink colors, skin type, body location and layering then adjust the session count using the Kirby-Desai factors.",
    faq: [
      { q: `How many sessions does a ${nm} tattoo need?`, a: `Our estimate for a professional black tattoo is ${calculateEstimate(input).sessionsLow} to ${calculateEstimate(input).sessionsHigh} sessions, spaced about 6 to 8 weeks apart.` },
      { q: "Can the cost be lower?", a: "On the Kirby-Desai scale, black-only ink and lighter skin types score the fewest points. Colored ink, darker skin types, locations farther from the heart (such as hands and feet) and layering add points and sessions." },
    ],
  });
}

for (const c of ["Black", "Red", "Blue", "Green", "Yellow"]) {
  const input = { ...BASE, colors: [c] };
  GUIDES.push({ path: "",
    slug: `${c.toLowerCase()}-ink-tattoo`, kind: "color",
    title: `${c} Ink Tattoo Removal Cost & Sessions`,
    h1: `How much does ${c.toLowerCase()} ink tattoo removal cost?`,
    description: `Estimated cost and sessions to remove a ${c.toLowerCase()} ink tattoo, compared with other ink colors. Free calculator.`,
    intro: `Ink color changes how many sessions removal usually takes. This page estimates a medium professional ${c.toLowerCase()} tattoo on the arm and compares it with other colors.`,
    input, varyLabel: "Ink color",
    rows: ["Black", "Red", "Blue", "Green", "Yellow"].map((k) => ({ label: k, input: { ...input, colors: [k] } })),
    why: "The Kirby-Desai scale gives the fewest points to black-only ink and the most to multi-colored tattoos, and more points means more sessions, which raises the total. Multi-colored tattoos are harder to estimate.",
    faq: [
      { q: `Is ${c.toLowerCase()} ink harder to remove than black?`, a: c === "Black" ? "On the Kirby-Desai scale black-only ink scores the fewest points, which means the fewest sessions." : `In our model ${c.toLowerCase()} adds sessions compared with black, so the total is higher.` },
      { q: "What about several colors?", a: "Use the calculator and select every color. Multi-color tattoos lower the reliability of the estimate." },
    ],
  });
}

const locDelta: Record<string, string> = { Face: "score about 3 points lower on the Kirby-Desai scale than an upper arm or thigh, which is roughly 3 fewer sessions", Finger: "score about 1 point higher on the Kirby-Desai scale than an upper arm or thigh, which is roughly 1 more session", Ankle: "score about 1 point higher on the Kirby-Desai scale than an upper arm or thigh, which is roughly 1 more session", Foot: "score about 1 point higher on the Kirby-Desai scale than an upper arm or thigh, which is roughly 1 more session" };
for (const [loc, note] of [["Face", "head and neck"], ["Finger", "fingers"], ["Ankle", "ankles"], ["Foot", "feet"]] as const) {
  const input = { ...BASE, location: loc };
  GUIDES.push({ path: "",
    slug: `${loc.toLowerCase()}-tattoo`, kind: "location",
    title: `${loc} Tattoo Removal Cost & Sessions`,
    h1: `How much does ${loc.toLowerCase()} tattoo removal cost?`,
    description: `Estimated cost, sessions and timeline for tattoo removal on the ${loc.toLowerCase()}, with comparison to other body locations.`,
    intro: `Body location affects how many sessions removal takes. This page estimates a medium professional black tattoo on the ${loc.toLowerCase()}.`,
    input, varyLabel: "Body location",
    rows: ["Face", "Back", "Arm", "Foot", loc].filter((v, i, a) => a.indexOf(v) === i).map((l) => ({ label: l, input: { ...input, location: l } })),
    why: `On the Kirby-Desai scale, location is scored by distance from the heart: head and neck 1, upper trunk 2, lower trunk 3, upper arm or thigh 4, and forearm, lower leg, hand, foot and fingers 5. Our model uses the upper arm or thigh as its baseline, so the ${note} ${locDelta[loc]}. Real clinics also weigh skin and ink, so treat this as a planning range.`,
    faq: [
      { q: `How many sessions for a ${loc.toLowerCase()} tattoo?`, a: `Our estimate is ${calculateEstimate(input).sessionsLow} to ${calculateEstimate(input).sessionsHigh} sessions for a medium professional black tattoo.` },
      { q: "Is this a quote?", a: "No. Only a clinic can quote after examining your tattoo." },
    ],
  });
}

{
  const input = { ...BASE, coverup: true };
  GUIDES.push({ path: "",
    slug: "cover-up-tattoo", kind: "coverup",
    title: "Cover-Up Tattoo Removal Cost: Fading vs Full Removal",
    h1: "How much does it cost to fade a tattoo for a cover-up?",
    description: "Estimate the cost of fading an old tattoo for a cover-up versus full removal, with sessions and timeline.",
    intro: "Fading for a cover-up may take fewer sessions than full removal, which can lower the cost. Below is our full-removal estimate for a layered tattoo, shown next to a standard tattoo.",
    input, varyLabel: "Tattoo type",
    rows: [{ label: "Standard tattoo", input: BASE }, { label: "Cover-up (layered)", input }],
    why: "A tattoo that has been covered up has layered ink, which adds sessions in the Kirby-Desai scale. If your goal is only to fade it enough for a new design, you may need fewer sessions than a full course, but there is no standard number, so your artist and clinic should advise.",
    faq: [
      { q: "How many sessions to fade for a cover-up?", a: "There is no standard number. You stop once the tattoo is light enough for your artist to cover, so it depends on the tattoo and the new design. Ask your artist and clinic." },
      { q: "Should I pay per session or buy a package?", a: "Per-session pricing suits fading. For full removal a package can be cheaper overall, but check what counts as a session." },
    ],
  });
}


const CITIES: [string, string, string | null][] = [
  ["Houston", "TX", "Texas"], ["Los Angeles", "CA", "California"], ["Chicago", "IL", "Illinois"], ["New York", "NY", "New York"],
  ["Atlanta", "US_AVG", null], ["Phoenix", "US_AVG", null], ["Las Vegas", "US_AVG", null],
];
for (const [city, st, stName] of CITIES) {
  const input = { ...BASE, state: st };
  const adj = stName
    ? `Our figures are a national US planning range, not ${stName} or ${city} clinic prices.`
    : `Our figures are a national US planning range, not ${city} clinic prices, and real prices may differ.`;
  GUIDES.push({ path: "",
    slug: `${city.toLowerCase().replace(" ", "-")}`, kind: "city",
    title: `Tattoo Removal in ${city}: Cost, Sessions & Timeline`,
    h1: `How much does tattoo removal cost in ${city}?`,
    description: `Estimated laser tattoo removal cost in ${city} by tattoo size, with sessions and timeline. Free calculator, and what to ask local clinics.`,
    intro: `Thinking about tattoo removal in ${city}? ${adj} Use the table as a planning range, then compare it with quotes from local clinics.`,
    input, varyLabel: "Tattoo size",
    rows: sizes.map((s) => ({ label: sizeName[s], input: { ...input, size: s } })),
    why: `Size is the biggest driver of price. Skin type, ink colors, body location and layering change how many sessions you need. Clinic prices in ${city} vary by clinic and laser, so get at least two quotes.`,
    faq: [
      { q: `How many sessions of tattoo removal do I need in ${city}?`, a: `Our estimate for a medium professional black tattoo is ${calculateEstimate(input).sessionsLow} to ${calculateEstimate(input).sessionsHigh} sessions, spaced about 6 to 8 weeks apart. Session counts do not depend on the city.` },
      { q: "Is this a quote?", a: "No. Only a clinic that examines your tattoo can give a quote." },
      ...(city === "New York" ? [{ q: "Are there published New York City prices?", a: "One published example: a Manhattan dermatology practice lists $800 per session for tattoos under 20 cm², plus $50 for each additional 10 cm². It is a single practice, not a city average, and it is well above our national planning range." }] : []),
    ],
  });
}

const topicBase = (slug: string, title: string, h1: string, description: string, intro: string, why: string, faq: Guide["faq"], varyLabel: string, rows: Guide["rows"], input: EstimateInput) =>
  GUIDES.push({ path: "", slug, kind: "topic", title, h1, description, intro, input, varyLabel, rows, why, faq });

topicBase("laser-tattoo-removal-cost",
  "Laser Tattoo Removal Cost: Price per Session & Total",
  "How much does laser tattoo removal cost?",
  "Laser tattoo removal cost by size: price per session, total cost, number of sessions and timeline. Free calculator with a clear explanation of why.",
  "Laser is the standard method for removing tattoos, and its price depends mostly on tattoo size and how many sessions you need. Most sources put laser removal at roughly $200 to $500 per session, with the American Society of Plastic Surgeons reporting a higher national average of about $700. Below is our estimate by size for a professional black tattoo.",
  "Cost per session rises with size, and larger or more colorful tattoos need more sessions. Total cost is the price per session times the number of sessions, so both matter. Packages can lower the total for full removal, but check what counts as a session.",
  [
    { q: "How much is laser tattoo removal per session?", a: `Our estimate for a medium tattoo is $${calculateEstimate(BASE).perSessionCost} per session at the US average. Small tattoos cost less and large ones more.` },
    { q: "Is laser the only way to remove a tattoo?", a: "No, but it is the most common. This calculator only estimates laser removal." },
    { q: "Does insurance cover tattoo removal?", a: "Tattoo removal is often treated as cosmetic, so coverage is unlikely, but ask your insurer." },
  ],
  "Tattoo size", sizes.map((s) => ({ label: sizeName[s], input: { ...BASE, size: s } })), BASE);

topicBase("tattoo-removal-cost-per-session",
  "Tattoo Removal Cost per Session: What You Will Pay by Size",
  "How much does tattoo removal cost per session?",
  "Price per session for laser tattoo removal by tattoo size, and how that adds up over a full course.",
  "Clinics usually price removal per session or as a package. Per-session prices depend mainly on the size of the tattoo.",
  "Per-session pricing suits fading for a cover-up. For full removal, a package can cost less overall, but check what counts as one session and what happens if you need extra ones.",
  [
    { q: "Is it cheaper to pay per session or buy a package?", a: "Packages can lower the total for full removal, and per-session pricing can suit fading before a cover-up, but it depends on the clinic. Compare the total, not just the per-session price." },
    { q: "What counts as one session?", a: "It varies by clinic. Ask whether passes, areas or time define a session." },
  ],
  "Tattoo size", sizes.map((s) => ({ label: sizeName[s], input: { ...BASE, size: s } })), BASE);

topicBase("how-many-sessions-to-remove-a-tattoo",
  "How Many Sessions Does Tattoo Removal Take?",
  "How many sessions does it take to remove a tattoo?",
  "How many laser sessions tattoo removal usually takes, and how skin type, ink color, size and layering change the number.",
  "A 2015 clinical review says an average of 7 to 10 treatments are often needed, but the range is wide. The Kirby-Desai scale scores skin type, location, ink colors, ink amount, scarring and layering.",
  "Our estimate starts from a baseline and adds sessions for larger tattoos, professional ink, colored ink, difficult locations and layering. Sessions are spaced about 6 to 8 weeks apart.",
  [
    { q: "How long between sessions?", a: "A 2015 clinical review says treatments can be repeated approximately every 8 weeks, with studies using 6 to 12 weeks. Our estimates use 6 to 8 weeks per session." },
    { q: "Can I speed it up?", a: "The American Academy of Dermatology says time between treatments is necessary, because skin needs to heal and the body needs time to flush out the ink. Ask your provider before shortening any interval." },
  ],
  "Ink color", ["Black", "Red", "Blue", "Green", "Yellow"].map((k) => ({ label: k, input: { ...BASE, colors: [k] } })), BASE);

export const usd = (n: number) => "$" + n.toLocaleString("en-US");
export function est(i: EstimateInput): Estimate { return calculateEstimate(i); }

const TOPIC_PATH: Record<string, string> = {
  "laser-tattoo-removal-cost": "laser-tattoo-removal-cost",
  "tattoo-removal-cost-per-session": "tattoo-removal-cost-per-session",
  "how-many-sessions-to-remove-a-tattoo": "tattoo-removal-sessions",
};
function pathFor(g: { slug: string; kind: string }): string {
  switch (g.kind) {
    case "state": return `tattoo-removal-${g.slug}`;
    case "city": return g.slug === "new-york" ? "tattoo-removal-new-york-city" : `tattoo-removal-${g.slug}`;
    case "size": return `${g.slug.replace(/-tattoo$/, "")}-tattoo-removal-cost`;
    case "color": return `${g.slug.replace(/-tattoo$/, "")}-removal`;
    case "location": return `${g.slug.replace(/-tattoo$/, "")}-tattoo-removal`;
    case "coverup": return "cover-up-tattoo-removal";
    default: return TOPIC_PATH[g.slug] ?? g.slug;
  }
}
for (const g of GUIDES) g.path = pathFor(g);
