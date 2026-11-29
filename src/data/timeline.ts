export type DuelSide = "light" | "l";

export interface TimelineMove {
  id: string;
  moveNumber: number;
  notation: string;
  side: DuelSide;
  title: string;
  dateLabel: string;
  summary: string;
  advantage: string;
}

export const TIMELINE_MOVES: TimelineMove[] = [
  {
    id: "move-1",
    moveNumber: 1,
    notation: "1. e4",
    side: "light",
    title: "The First Broadcast Judgment",
    dateLabel: "PHASE 01 // OPENING",
    summary:
      "Light initiates the purge across high-profile criminal registries, establishing an unmistakable pattern of sudden cardiac arrests.",
    advantage: "Initiative: Light",
  },
  {
    id: "move-2",
    moveNumber: 2,
    notation: "1... c5",
    side: "l",
    title: "The Lind L. Tailor Trap",
    dateLabel: "PHASE 02 // COUNTER-GAMBIT",
    summary:
      "L stages a live regional broadcast restricted to Kanto, baiting an impulsive strike that narrows Kira's location from the entire globe to a single prefecture.",
    advantage: "Positional Edge: L",
  },
  {
    id: "move-3",
    moveNumber: 3,
    notation: "2. Nf3",
    side: "light",
    title: "Police Telemetry Pivot",
    dateLabel: "PHASE 03 // TEMPO SHIFT",
    summary:
      "By staggering execution times through accessed NPA records, Light reveals he has insider reach—forcing the task force to turn inward.",
    advantage: "Tension: Even",
  },
  {
    id: "move-4",
    moveNumber: 4,
    notation: "2... d6",
    side: "l",
    title: "Sixty-Four Cameras in the Dark",
    dateLabel: "PHASE 04 // SURVEILLANCE",
    summary:
      "L installs hidden micro-cameras and wiretaps inside the Yagami residence, testing Light's micro-expressions around the clock.",
    advantage: "Pressure: L",
  },
  {
    id: "move-5",
    moveNumber: 5,
    notation: "3. Bb5+",
    side: "light",
    title: "The Potato Chip Alibi",
    dateLabel: "PHASE 05 // CHECK",
    summary:
      "Using a concealed mini-TV inside a snack bag, Light executes targets on camera while appearing to study—neutralizing domestic surveillance.",
    advantage: "Alibi Secured: Light",
  },
  {
    id: "move-6",
    moveNumber: 6,
    notation: "3... Bd7",
    side: "l",
    title: "To-Oh University Confrontation",
    dateLabel: "PHASE 06 // FACE-TO-FACE",
    summary:
      "L breaks cover at the entrance ceremony, whispering his identity directly to Light to observe whether composure fractures under shock.",
    advantage: "Deadlock: Mutual",
  },
  {
    id: "move-7",
    moveNumber: 7,
    notation: "4. O-O",
    side: "light",
    title: "Voluntary Confinement & Memory Reset",
    dateLabel: "PHASE 07 // CASTLING",
    summary:
      "Light surrenders himself to blindfolded detention and relinquishes notebook ownership, erasing his own culpability while the Yotsuba proxy continues.",
    advantage: "Decisive Setup: Light",
  },
  {
    id: "move-8",
    moveNumber: 8,
    notation: "5. Qe2#",
    side: "light",
    title: "The Rain-Soaked Endgame",
    dateLabel: "PHASE 08 // CHECKMATE",
    summary:
      "With memories restored at the moment of capture, Light maneuvers Rem into eliminating L—claiming both the board and the title of L itself.",
    advantage: "Board Control: Kira",
  },
];
