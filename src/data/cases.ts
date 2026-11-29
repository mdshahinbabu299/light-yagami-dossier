export type CaseCategory =
  | "Infiltration"
  | "Broadcast"
  | "Counter-Intel"
  | "Alliance"
  | "Protocol";

export interface CaseFile {
  id: string;
  code: string;
  title: string;
  category: CaseCategory;
  summary: string;
  tags: string[];
  objective: string;
  methodology: string;
  outcome: string;
  tacticalNote: string;
}

export const CASE_FILES: CaseFile[] = [
  {
    id: "task-force-infiltration",
    code: "CASE // 01",
    title: "Task Force Infiltration",
    category: "Infiltration",
    summary:
      "Embedding directly inside the Japanese National Police Agency investigation to control the flow of intelligence from within.",
    tags: ["NPA Access", "Surveillance", "Misdirection"],
    objective:
      "Eliminate the information asymmetry between Kira and the task force by earning an irreplaceable seat beside L.",
    methodology:
      "Leveraged familial trust with Chief Soichiro Yagami, demonstrated disciplined analytical restraint, and survived 24/7 domestic wiretap observation without breaking routine.",
    outcome:
      "Secured full clearance to task force briefings, suspect profiles, and L's live deductive hypotheses.",
    tacticalNote:
      "The safest place to hide from a hunter is directly behind his shoulder, reading the same map.",
  },
  {
    id: "sakura-tv-broadcast",
    code: "CASE // 02",
    title: "Sakura TV Broadcast Network",
    category: "Broadcast",
    summary:
      "Managing a rogue media crisis when an uncoordinated second actor weaponized live television across Kanto.",
    tags: ["Media Control", "Damage Containment", "Signal Analysis"],
    objective:
      "Prevent an impulsive copycat from exposing Notebook mechanics while neutralizing task force interception.",
    methodology:
      "Dispatched Task Force patrols as a controlled buffer, intercepted physical courier tapes, and established covert back-channel signaling to steer the second Kira.",
    outcome:
      "Contained public panic, prevented forensic linkage to Shibuya, and converted an existential liability into a loyal asset.",
    tacticalNote:
      "Chaos is only dangerous when someone else holds the microphone.",
  },
  {
    id: "the-duel-with-l",
    code: "CASE // 03",
    title: "The Duel with L",
    category: "Counter-Intel",
    summary:
      "A protracted psychological chess match conducted in plain sight across To-Oh University, tennis courts, and chained confinement.",
    tags: ["Psychological Warfare", "To-Oh", "Zero-Sum"],
    objective:
      "Identify L's true name while maintaining absolute plausible deniability under constant mutual suspicion.",
    methodology:
      "Mirrored L's deductive traps with staged innocence, turned voluntary solitary confinement into a forced alibi, and weaponized Shinigami rules against L's own logic.",
    outcome:
      "Neutralized the world's greatest detective and inherited the title of L, consolidating global investigative authority.",
    tacticalNote:
      "When two minds share the same board, victory belongs to the one willing to sacrifice his own memory.",
  },
  {
    id: "misa-alliance",
    code: "CASE // 04",
    title: "Misa Alliance",
    category: "Alliance",
    summary:
      "Integrating an unpredictable devotee possessing Shinigami Eyes into a disciplined operational cell.",
    tags: ["Asset Management", "Shinigami Eyes", "Compartmentalization"],
    objective:
      "Harness Misa Amane's lethal perception advantage without inheriting her reckless operational footprint.",
    methodology:
      "Enforced strict communication protocols, separated physical custody of notebooks, and used Rem's protective devotion as a structural failsafe.",
    outcome:
      "Acquired an unmatched reconnaissance capability while isolating Light Yagami from direct forensic exposure.",
    tacticalNote:
      "Loyalty without discipline is a blade without a hilt; structure turns devotion into precision.",
  },
  {
    id: "the-notebook-protocol",
    code: "CASE // 05",
    title: "The Notebook Protocol",
    category: "Protocol",
    summary:
      "An airtight ownership-transfer and memory-reset architecture engineered to defeat involuntary interrogation.",
    tags: ["Memory Reset", "Ownership Chain", "Contingency"],
    objective:
      "Pass every behavioral, neurological, and circumstantial test L could devise during prolonged captivity.",
    methodology:
      "Buried ownership trails, scripted third-party proxy activation via Yotsuba, and pre-positioned a physical trigger to restore memories only upon touching the recovered page.",
    outcome:
      "Achieved genuine innocence under confinement, forcing L to release his prime suspect and hand over investigative initiative.",
    tacticalNote:
      "You cannot betray a secret you no longer remember—and you cannot lose a game whose board you reset.",
  },
];
