export type Alignment = "Shinigami" | "Rival" | "Ally" | "Family" | "Successor";
export type MotifType = "apple" | "l-crest" | "seal" | "shield" | "knight" | "ember";

export interface NetworkProfile {
  id: string;
  name: string;
  jpName: string;
  role: string;
  alignment: Alignment;
  motifType: MotifType;
  quote: string;
  dossierNote: string;
}

export const NETWORK_PROFILES: NetworkProfile[] = [
  {
    id: "ryuk",
    name: "Ryuk",
    jpName: "リューク",
    role: "Observer / Shinigami",
    alignment: "Shinigami",
    motifType: "apple",
    quote: "Humans are so very interesting.",
    dossierNote:
      "Neutral catalyst driven purely by boredom. Neither ally nor enemy—an amused spectator bound only by the rules of the notebook.",
  },
  {
    id: "l-lawliet",
    name: "L",
    jpName: "エル・ローライト",
    role: "Lead Investigator / Arch-Rival",
    alignment: "Rival",
    motifType: "l-crest",
    quote: "I am justice.",
    dossierNote:
      "The sole intellect capable of matching Light's tempo move for move. Operates from intuition sharpened into mathematical certainty.",
  },
  {
    id: "misa-amane",
    name: "Misa Amane",
    jpName: "弥 海砂",
    role: "Second Kira / Reconnaissance Asset",
    alignment: "Ally",
    motifType: "seal",
    quote: "I don't mind being used, as long as it's by you.",
    dossierNote:
      "Possesses the Shinigami Eyes. High-value tactical asset requiring strict compartmentalization to prevent emotional exposure.",
  },
  {
    id: "soichiro-yagami",
    name: "Soichiro Yagami",
    jpName: "夜神 総一郎",
    role: "NPA Chief / Father",
    alignment: "Family",
    motifType: "shield",
    quote: "The law is imperfect, yet it is all that stands between order and ruin.",
    dossierNote:
      "Unshakeable moral compass of the Task Force. His unwavering integrity serves as both Light's sharpest cover and quietest mirror.",
  },
  {
    id: "near",
    name: "Near",
    jpName: "ニア",
    role: "Wammy's House Successor",
    alignment: "Successor",
    motifType: "knight",
    quote: "If you can't beat the game, you're just another loser.",
    dossierNote:
      "Detached, patient, and methodical. Approaches the Kira case like an unfinished puzzle box left behind by L.",
  },
  {
    id: "mello",
    name: "Mello",
    jpName: "メロ",
    role: "Wildcard / Syndicate Tactician",
    alignment: "Successor",
    motifType: "ember",
    quote: "I'll beat Near—no matter what it takes.",
    dossierNote:
      "Volatile, relentless, and willing to cross lines Near won't touch. Forces unplanned variables into even the cleanest contingency.",
  },
];
