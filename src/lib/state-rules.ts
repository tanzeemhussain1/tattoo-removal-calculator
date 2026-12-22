export type StateRule = {
  state: string;
  summary: string;
  points: string[];
  sources: { t: string; u: string }[];
  caveat?: string;
};

export const READ_DATE = "December 19, 2026";

// Every statement below was read on the official page linked in `sources`. Wording is paraphrased closely.
export const STATE_RULES: Record<string, StateRule> = {
  CA: {
    state: "California",
    summary: "The Medical Board of California says physicians may use lasers to remove tattoos, and that physician assistants and registered nurses may do so only under a physician's supervision.",
    points: [
      "The Medical Board's cosmetic-treatments FAQ says physicians may use lasers or intense pulse light devices to remove hair, spider veins and tattoos.",
      "It says physician assistants and registered nurses (not licensed vocational nurses) may perform these treatments under a physician's supervision, and not without that supervision.",
      "It says unlicensed medical assistants, licensed vocational nurses, cosmetologists, electrologists and estheticians may not perform them.",
    ],
    sources: [{ t: "Medical Board of California: Cosmetic Treatments FAQ", u: "https://www.mbc.ca.gov/FAQs/?cat=Licensees&topic=Cosmetic+Treatments" }],
    caveat: "The Board's FAQ page carries no date, so check the Board for current rules.",
  },
  NY: {
    state: "New York",
    summary: "The New York State Board for Medicine lists laser tattoo removal among energy-device treatments that it says are the practice of medicine under Education Law section 6521.",
    points: [
      "A statement the Board considered on March 7, 2025 lists tattoo removal, with laser skin rejuvenation, lesion removal and spider vein removal, as treatments that are the practice of medicine.",
      "The statement says these treatments \"must be conducted by or under the order of a licensed physician, physician assistant, or nurse practitioner.\" Its practitioner guidelines also describe registered professional nurses carrying out those orders under supervision. Read the statement itself for the exact terms.",
      "Laser hair removal is specifically left out of the Board's determination.",
    ],
    sources: [{ t: "NYSED Office of the Professions: Use of Energy Devices Including Lasers as the Practice of Medicine", u: "https://www.op.nysed.gov/sites/op/files/2025-02/Use%20of%20Energy%20Devices%20Including%20Lasers%20as%20the%20Practice%20of%20Medicine.pdf" }],
  },
  GA: {
    state: "Georgia",
    summary: "The Georgia Composite Medical Board's cosmetic laser FAQ says its list of covered lasers includes tattoo removal lasers, and that patients need a pre-treatment exam and on-site supervision for laser services other than hair removal.",
    points: [
      "The Board's cosmetic laser practitioner FAQ says the lasers covered \"would include tattoo removal lasers.\"",
      "It says patients receiving cosmetic laser treatment, other than laser hair removal or intense pulsed light, must be examined beforehand by a licensed physician, or a physician assistant or advanced practice nurse with delegated authority. It says a registered nurse does not qualify to do this exam.",
      "It says an assistant laser practitioner needs direct on-site supervision for any light-based cosmetic laser procedure other than hair removal or IPL.",
      "Rule 360-35-.05 describes assistant laser practitioners working under on-site supervision of a Board-licensed physician or a licensed senior laser practitioner, with a pre-treatment exam by a consulting physician or a licensed PA or APRN.",
    ],
    sources: [
      { t: "Georgia Composite Medical Board: Cosmetic Laser Practitioner FAQ", u: "https://medicalboard.georgia.gov/document/document/clpfaqtv-10312014pdf/download" },
      { t: "Georgia Rule 360-35-.05: Practice", u: "https://www.law.cornell.edu/regulations/georgia/Ga-Comp-R-Regs-R-360-35-.05" },
    ],
    caveat: "The FAQ carries no publication date and the Board has amended its laser rules since (a notice cites 2024 legislation), so confirm current requirements with the Board.",
  },
  IL: {
    state: "Illinois",
    summary: "The Illinois Department of Financial and Professional Regulation says procedures with a laser classified by the FDA as a medical device must be performed by a licensed physician or an APRN with full practice authority, who may delegate to an assistant.",
    points: [
      "IDFPR's Summer 2023 newsletter says the physician or APRN with full practice authority must examine the patient and determine an appropriate course of treatment before any laser procedure.",
      "It says that person may delegate laser procedures to someone functioning as their assistant.",
      "The rule is Section 1285.336 of the Illinois Administrative Code (68 Ill. Adm. Code 1285), Use of Lasers and Related Technology.",
      "A 2010 joint IDPH and IDFPR release said only a physician, or a person under the direct supervision of a physician, may lawfully perform laser tattoo removal. It predates the current rule text, so use the rule as the current source.",
    ],
    sources: [
      { t: "IDFPR Medical Minute, Summer 2023", u: "https://idfpr.illinois.gov/content/dam/soi/en/web/idfpr/forms/dpr/medical-minute-summer-2023.pdf" },
      { t: "Illinois General Assembly: 68 Ill. Adm. Code 1285 (Section 1285.336)", u: "https://www.ilga.gov/agencies/JCAR/EntirePart?titlepart=06801285" },
      { t: "IDPH: Tattoo Removal Is Serious Business (May 27, 2010)", u: "https://idph.illinois.gov/public/press10/5.27.10TattooRemoval.htm" },
    ],
  },
  FL: {
    state: "Florida",
    summary: "The Florida Board of Medicine says no laws or rules in the Florida Medical Practice Act directly address tattoo removal.",
    points: [
      "The Board's FAQ answer to \"Who can perform tattoo removals?\" says tattoo artists and tattoo establishments are regulated by Environmental Health, and that no laws or rules in the Medical Practice Act directly address tattoo removal.",
      "We did not find an official Florida source that names who may operate a laser for tattoo removal, so we do not state one. The Board's rule on laser hair removal (Rule 64B8-56.002) covers hair removal only.",
      "That is not the same as saying anyone may do it. Ask any clinic who will operate the laser, what their license is, and who supervises.",
    ],
    sources: [{ t: "Florida Board of Medicine: Frequently Asked Questions", u: "https://flboardofmedicine.gov/frequently-asked-questions/?pg=17" }],
  },
  TX: {
    state: "Texas",
    summary: "The Texas Department of Licensing and Regulation says laser-assisted skin treatments at medical spas are medical treatments that must be provided under the order and delegation of a licensed physician. Its page does not mention tattoo removal by name.",
    points: [
      "TDLR's medical spa page lists laser-assisted skin treatments among medical treatments that must be provided under the order and delegation of a licensed physician.",
      "The same page says TDLR regulates cosmetology, massage therapy and laser hair removal, that medical acts are regulated by the Texas Medical Board, and that tanning and permanent makeup are regulated by the Texas Department of State Health Services.",
      "The page does not name tattoo removal or say which agency covers it, so this guide does not claim a Texas rule specific to laser tattoo removal.",
    ],
    sources: [{ t: "TDLR: Medical Spas", u: "https://www.tdlr.texas.gov/barbering-and-cosmetology/medical-spas.htm" }],
  },
};
