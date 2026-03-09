export type DayType = "training" | "comp" | "lay" | "travel";

export type ScheduleDay = {
  date: string;
  label: string;
  type: DayType;
  summary: string;
  blocks: { time: string; title: string; owner: string }[];
};

export const weekSchedule: ScheduleDay[] = [
  {
    date: "2026-03-07",
    label: "Travel Out",
    type: "travel",
    summary: "Home → Morocco arrival and check-in",
    blocks: [
      { time: "06:30", title: "Airport check-in", owner: "All" },
      { time: "14:00", title: "Arrival + transfer", owner: "Coach" },
      { time: "18:00", title: "Accommodation briefing", owner: "All" }
    ]
  },
  {
    date: "2026-03-08",
    label: "Full Training",
    type: "training",
    summary: "2 surf sessions + video review",
    blocks: [
      { time: "07:00", title: "Warm-up + Session 1", owner: "Athletes" },
      { time: "12:00", title: "Recovery + nutrition", owner: "All" },
      { time: "16:00", title: "Session 2 + debrief", owner: "Coach" }
    ]
  },
  {
    date: "2026-03-09",
    label: "Half Comp / Half Lay",
    type: "comp",
    summary: "Heat window + recovery block",
    blocks: [
      { time: "07:15", title: "Heat readiness", owner: "Athletes" },
      { time: "10:00", title: "QS heat window", owner: "Athletes" },
      { time: "15:00", title: "Recovery + mobility", owner: "All" }
    ]
  },
  {
    date: "2026-03-10",
    label: "Full Competition",
    type: "comp",
    summary: "Heats, support and tactical review",
    blocks: [
      { time: "06:45", title: "Conditions + plan update", owner: "Coach" },
      { time: "08:30", title: "Competition rounds", owner: "Athletes" },
      { time: "18:00", title: "Post-heat analysis", owner: "Coach" }
    ]
  },
  {
    date: "2026-03-11",
    label: "Half Training / Half Lay",
    type: "training",
    summary: "Condition-based training + recovery",
    blocks: [
      { time: "08:00", title: "Technical surf block", owner: "Athletes" },
      { time: "13:00", title: "Admin + recovery", owner: "All" },
      { time: "17:00", title: "Next-day prep", owner: "Coach" }
    ]
  }
];

export const prioritiesByDay = {
  "2026-03-07": [
    "Logistics: travel documents + transfers",
    "Safety: local emergency contacts confirmed",
    "Recovery: hydration after travel"
  ],
  "2026-03-08": [
    "Performance: calibrate boards to conditions",
    "Logistics: confirm comp call windows",
    "Recovery: sleep and mobility protocol"
  ]
};

export const contacts = {
  emergency: [
    { name: "National Emergency", phone: "112", role: "Emergency services" },
    { name: "Nearest Hospital", phone: "+212600000001", role: "Medical" }
  ],
  team: [
    { name: "Head Coach", phone: "+212600000010", role: "Coach" },
    { name: "Athlete 1", phone: "+212600000011", role: "Athlete" },
    { name: "Athlete 2", phone: "+212600000012", role: "Athlete" }
  ],
  logistics: [
    { name: "Accommodation Desk", phone: "+212600000020", role: "Hotel" },
    { name: "Transport Driver", phone: "+212600000021", role: "Transfer" }
  ]
};

export const athletes = [
  {
    name: "Athlete 1",
    next: "Warm-up 07:20",
    notes: "Shortboard A/B ready",
    focus: "Early takeoff commitment"
  },
  {
    name: "Athlete 2",
    next: "Briefing 07:15",
    notes: "Ankle tape check",
    focus: "Heat pacing and priority management"
  }
];
