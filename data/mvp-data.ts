export type DayType = "training" | "comp" | "lay" | "travel";

export const weekSchedule = [
  { date: "2026-03-07", label: "Travel Out", type: "travel", summary: "Home → Morocco arrival" },
  { date: "2026-03-08", label: "Full Training", type: "training", summary: "2 surf sessions + video" },
  { date: "2026-03-09", label: "Half Comp / Half Lay", type: "comp", summary: "Heat window + recovery" },
  { date: "2026-03-10", label: "Full Competition", type: "comp", summary: "Heats and prep blocks" },
  { date: "2026-03-11", label: "Half Training / Half Lay", type: "training", summary: "Condition-based training" }
] as const;

export const priorities = [
  "Performance: Heat execution and wave selection",
  "Logistics: Event check-in + transfer timing",
  "Recovery: Hydration target and sleep window"
];

export const contacts = {
  emergency: [
    { name: "National Emergency", phone: "112" },
    { name: "Nearest Hospital", phone: "+212600000001" }
  ],
  team: [
    { name: "Head Coach", phone: "+212600000010" },
    { name: "Athlete 1", phone: "+212600000011" }
  ]
};

export const athletes = [
  { name: "Athlete 1", notes: "Shortboard A/B ready", next: "Warm-up 07:20" },
  { name: "Athlete 2", notes: "Ankle tape check", next: "Briefing 07:15" }
];
