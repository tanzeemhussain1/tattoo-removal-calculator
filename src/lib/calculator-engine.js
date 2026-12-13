/**
 * Tattoo Removal Cost Calculator Engine v1.1
 * Educational estimates only. Not medical advice.
 *
 * Changes from v1.0:
 *  - Size is now four square-inch bands (XS, Small, Medium, Large).
 *  - Per-session price comes from the size band, scaled by a state multiplier.
 *    (v1.0 priced by state only, so small tattoos were overpriced and large
 *    tattoos badly underpriced.)
 *  - Timeline uses 6-8 week spacing (1.5-2 months per session); v1.0 used 2-3.
 *  - Session range is +/- 2 (v1.0 used +/- 1; the Kirby-Desai paper reports
 *    roughly +/- 2.5 treatments).
 *  - Total cost range now follows the session range (v1.0 applied +/-10% to a
 *    single session count, so the range did not match the sessions shown).
 *
 * Verified against Kirby-Desai 2009 (PMC2923953): layering = 2 points (was +4 here);
 * head/neck has the lowest location score (Face was +1 here, now 0).
 * v1.2: location now follows the KD scores (verified against PMC2923953: head/neck 1,
 * upper trunk 2, lower trunk 3, proximal extremity 4, distal extremity 5), expressed
 * relative to the Arm/Leg baseline.
 *
 * Open assumptions (not yet verified against sources):
 *  - SIZE_BASE_RATE values are midpoints of published per-session ranges.
 *  - STATE_MULTIPLIER values are carried over from v1.0 state rates / 350.
 *  - XL (25+ sq in) added: $800/session (Tattoo Takeoff "$800+"), +5 sessions.
 */

// Size bands (square inches): XS < 1, Small 1-4, Medium 4-9, Large 9-25, XL 25+ (quote-level; sleeves, backpieces)
const SIZE_BASE_RATE = { XS: 170, Small: 250, Medium: 350, Large: 600, XL: 800 };

// US_AVG = 1. Carried over from v1.0 rates (CA 375, NY 360, ... divided by 350).
const STATE_MULTIPLIER = {
  CA: 375 / 350,
  NY: 360 / 350,
  FL: 325 / 350,
  TX: 315 / 350,
  IL: 340 / 350,
  US_AVG: 1,
};

const BASE_SESSIONS = 6;
const SESSION_MARGIN = 2;
const PRICE_MARGIN = 0.1;
const MIN_SESSIONS = 3;
const MAX_SESSIONS = 15;

const SIZE_SESSIONS = { XS: 0, Small: 0, Medium: 2, Large: 4, XL: 5 };

const COLOR_DIFFICULTY = { Black: 0, Red: 1, Blue: 2, Green: 3, Yellow: 4 };

// Kirby-Desai location points (2009): head/neck 1, upper trunk 2, lower trunk 3,
// proximal extremity 4, distal extremity 5. This engine's baseline is the
// proximal extremity (Arm, Leg = upper arm / thigh), so each value below is the
// Kirby-Desai difference from that baseline. Forearm and lower leg are distal (+1).
// Face = head/neck (-3); Back = upper trunk (-2); Torso = mixed upper/lower trunk (-1);
// Ankle, Foot, Finger = distal extremity (+1).
const LOCATION_DIFFICULTY = {
  Face: -3, Back: -2, Torso: -1,
  Arm: 0, Leg: 0,
  Ankle: 1, Foot: 1, Finger: 1,
};

export function calculateEstimate(input) {
  validateInput(input);

  const { sessions, factors } = calculateSessions(input);
  const sessionsLow = Math.max(MIN_SESSIONS, sessions - SESSION_MARGIN);
  const sessionsHigh = Math.min(MAX_SESSIONS, sessions + SESSION_MARGIN);

  const perSessionCost = Math.round(SIZE_BASE_RATE[input.size] * STATE_MULTIPLIER[input.state]);
  const totalCostLow = Math.round(perSessionCost * (1 - PRICE_MARGIN) * sessionsLow);
  const totalCostHigh = Math.round(perSessionCost * (1 + PRICE_MARGIN) * sessionsHigh);

  const { reliabilityStars, reliabilityLabel, reliabilityReason } = calculateReliability(input);

  return {
    perSessionCost,
    totalCostLow,
    totalCostHigh,
    sessionsLow,
    sessionsHigh,
    timelineMonthsLow: Math.round(sessions * 1.5),
    timelineMonthsHigh: sessions * 2,
    reliabilityStars,
    reliabilityLabel,
    reliabilityReason,
    whyFactors: factors,
    complexity: sessions <= 6 ? 'Simple' : sessions <= 10 ? 'Moderate' : 'Complex',
  };
}

function calculateSessions(input) {
  let sessions = BASE_SESSIONS;
  const factors = [];
  const add = (points, factor) => {
    sessions += points;
    const n = Math.abs(points);
    factors.push({ ...factor, points, impact: `${points < 0 ? '-' : '+'}${n} session${n === 1 ? '' : 's'}` });
  };

  const sizePoints = SIZE_SESSIONS[input.size];
  if (sizePoints > 0) {
    add(sizePoints, {
      name: `${input.size} Size`,
      reason: 'Larger tattoos contain more ink and need more treatment coverage.',
      source: 'Kirby-Desai Scale 2009',
      learnMore: '/guides/tattoo-size-cost',
    });
  }

  const colorPoints = Math.max(...input.colors.map((c) => COLOR_DIFFICULTY[c]));
  if (colorPoints > 0) {
    const hardest = input.colors.find((c) => COLOR_DIFFICULTY[c] === colorPoints);
    const reasons = {
      Red: 'Red pigment needs specific laser wavelengths and may take extra treatments.',
      Blue: 'Blue pigment absorbs some wavelengths poorly and often takes more sessions.',
      Green: 'Green pigment usually needs additional wavelengths and more sessions than black ink.',
      Yellow: 'Yellow pigment is among the hardest to treat and may need specialized settings.',
    };
    add(colorPoints, {
      name: `${hardest} Ink`,
      reason: reasons[hardest],
      source: 'Kirby-Desai Scale 2009',
      learnMore: `/guides/${hardest.toLowerCase()}-tattoo-removal`,
    });
  }

  const locationPoints = LOCATION_DIFFICULTY[input.location];
  if (locationPoints !== 0) {
    const reasons = {
      Face: 'Head and neck tattoos have the lowest location score on the Kirby-Desai scale because of good blood supply, so they usually need fewer sessions. Clinics still treat the face conservatively.',
      Back: 'The upper trunk scores lower than the limbs on the Kirby-Desai scale because blood supply is better closer to the heart.',
      Torso: 'The trunk scores lower than the limbs on the Kirby-Desai scale because blood supply is better closer to the heart.',
      Ankle: 'Distal limbs (ankles, feet, hands, fingers) score highest on the Kirby-Desai scale because circulation is lower, so ink clears more slowly.',
      Finger: 'Distal limbs (ankles, feet, hands, fingers) score highest on the Kirby-Desai scale because circulation is lower, so ink clears more slowly.',
      Foot: 'Distal limbs (ankles, feet, hands, fingers) score highest on the Kirby-Desai scale because circulation is lower, so ink clears more slowly.',
    };
    add(locationPoints, {
      name: `${input.location} Placement`,
      reason: reasons[input.location],
      source: 'Kirby-Desai Scale 2009',
      learnMore: `/guides/${input.location.toLowerCase()}-tattoo-removal`,
    });
  }

  if (input.age === '1-5yr' || input.age === '<1yr') {
    const fresh = input.age === '<1yr';
    add(fresh ? 2 : 1, {
      name: fresh ? 'Fresh Tattoo' : 'Relatively New Tattoo',
      reason: fresh
        ? 'Very new tattoos have not faded naturally and hold maximum ink density.'
        : 'Newer tattoos have not faded naturally and tend to hold denser ink.',
      source: 'Kirby-Desai Scale 2009',
      learnMore: '/guides/tattoo-age-removal',
    });
  }

  if (input.skin === 'IV' || input.skin === 'V' || input.skin === 'VI') {
    add(input.skin === 'IV' ? 1 : 2, {
      name: `Skin Type ${input.skin}`,
      reason: 'Darker skin types need conservative laser settings to protect against pigment changes, which can mean more sessions.',
      source: 'Kirby-Desai Scale 2009',
      learnMore: '/guides/skin-type-and-laser',
    });
  }

  if (input.professional) {
    add(2, {
      name: 'Professional Tattoo',
      reason: 'Professional tattoos usually contain denser ink, which often takes more sessions.',
      source: 'Kirby-Desai Scale 2009',
      learnMore: '/guides/professional-vs-amateur',
    });
  }

  if (input.coverup) {
    add(2, {
      name: 'Cover-up Tattoo',
      reason: 'Cover-up tattoos contain multiple layers of ink, which makes removal more complex.',
      source: 'Kirby-Desai Scale 2009',
      learnMore: '/guides/coverup-tattoo-removal',
    });
  }

  const capped = Math.min(Math.max(sessions, MIN_SESSIONS), MAX_SESSIONS);
  const topFactors = factors.sort((a, b) => Math.abs(b.points) - Math.abs(a.points)).slice(0, 3);
  return { sessions: capped, factors: topFactors };
}

function calculateReliability(input) {
  let stars = 5;
  const reasons = [];
  if (input.colors.length >= 3) { stars -= 1; reasons.push('multiple ink colors'); }
  if (input.coverup) { stars -= 2; reasons.push('a cover-up tattoo'); }
  if (input.skin === 'V' || input.skin === 'VI') { stars -= 1; reasons.push('a darker skin type'); }
  if (input.location === 'Finger' || input.location === 'Foot') { stars -= 1; reasons.push('extremity placement'); }
  stars = Math.max(1, stars);

  const labels = { 5: 'High', 4: 'High', 3: 'Moderate', 2: 'Moderate', 1: 'Limited' };
  return {
    reliabilityStars: stars,
    reliabilityLabel: labels[stars],
    reliabilityReason: reasons.length
      ? `${reasons.join(' and ')} add uncertainty.`
      : 'Common case with predictable results.',
  };
}

function validateInput(input) {
  const missing =
    !input.size || !input.colors || !input.location || !input.age ||
    !input.skin || input.professional === undefined ||
    input.coverup === undefined || !input.state;
  if (missing) throw new Error('Missing required fields');
  if (!(input.size in SIZE_BASE_RATE)) throw new Error('Unknown tattoo size');
  if (!(input.state in STATE_MULTIPLIER)) throw new Error('Unknown state');
  if (input.colors.length === 0) throw new Error('At least one color required');
  if (input.colors.some((c) => !(c in COLOR_DIFFICULTY))) throw new Error('Unknown ink color');
}
