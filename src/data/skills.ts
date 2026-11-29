export interface AbilitySkill {
  id: string;
  name: string;
  code: string;
  score: number;
  note: string;
}

export const ABILITIES: AbilitySkill[] = [
  {
    id: "strategy",
    name: "Strategy",
    code: "TAC-01",
    score: 99,
    note: "Multi-layered contingency trees designed to turn an opponent's own investigation into a shield.",
  },
  {
    id: "deduction",
    name: "Deduction",
    code: "INT-02",
    score: 96,
    note: "Rapid synthesis of fragmented police telemetry, broadcast schedules, and behavioral anomalies.",
  },
  {
    id: "persuasion",
    name: "Persuasion",
    code: "PSY-03",
    score: 95,
    note: "Calibrated sincerity and social engineering across allies, investigators, and unwitting proxies.",
  },
  {
    id: "planning",
    name: "Planning",
    code: "OPS-04",
    score: 98,
    note: "Long-horizon memory erasure and timed recovery protocols executed without leaving forensic residue.",
  },
  {
    id: "composure",
    name: "Composure",
    code: "EMO-05",
    score: 94,
    note: "Unflinching pulse control under direct surveillance, polygraph scrutiny, and face-to-face interrogation.",
  },
  {
    id: "tennis",
    name: "Tennis",
    code: "PHY-06",
    score: 91,
    note: "Former junior national champion; rhythmic baseline reads used to mirror and probe L's tempo.",
  },
];
