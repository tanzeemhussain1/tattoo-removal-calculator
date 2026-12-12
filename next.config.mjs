/** Old nested guide URLs permanently redirect to the new short ones. */
const old = {
  california: "tattoo-removal-california", "new-york": "tattoo-removal-new-york", florida: "tattoo-removal-florida",
  texas: "tattoo-removal-texas", illinois: "tattoo-removal-illinois",
  "laser-tattoo-removal-cost": "laser-tattoo-removal-cost",
  "tattoo-removal-cost-per-session": "tattoo-removal-cost-per-session",
  "how-many-sessions-to-remove-a-tattoo": "tattoo-removal-sessions",
  "cover-up-tattoo": "cover-up-tattoo-removal",
  houston: "tattoo-removal-houston", "los-angeles": "tattoo-removal-los-angeles", chicago: "tattoo-removal-chicago",
  atlanta: "tattoo-removal-atlanta", phoenix: "tattoo-removal-phoenix", "las-vegas": "tattoo-removal-las-vegas",
};
for (const s of ["extra-small", "small", "medium", "large", "extra-large"]) old[`${s}-tattoo`] = `${s}-tattoo-removal-cost`;
for (const c of ["black", "red", "blue", "green", "yellow"]) old[`${c}-ink-tattoo`] = `${c}-ink-removal`;
for (const l of ["face", "finger", "ankle", "foot"]) old[`${l}-tattoo`] = `${l}-tattoo-removal`;

/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return Object.entries(old).map(([from, to]) => ({ source: `/tattoo-removal-cost/${from}`, destination: `/${to}`, permanent: true }));
  },
};
export default nextConfig;
