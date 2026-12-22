export type OccasionPriority = 1 | 2 | 3;

export type OccasionMotif =
  | "snowflake"
  | "sparkles"
  | "sun"
  | "flag"
  | "heart"
  | "flower"
  | "palette"
  | "moon"
  | "gift"
  | "flame"
  | "leaf"
  | "music";

export type OccasionTheme = {
  accent: string;
  accentStrong: string;
  accentSoft: string;
};

type OccasionBase = {
  id: string;
  name: string;
  start: string;
  end: string;
  priority: OccasionPriority;
  windowDays?: number;
};

export type PausedOccasion = OccasionBase & {
  autoTheme: false;
};

export type ThemedOccasion = OccasionBase & {
  autoTheme: true;
  motif: OccasionMotif;
  eyebrow: string;
  headline: string;
  description: string;
  orderItem: string;
  bannerCta: string;
  theme: OccasionTheme;
};

export type Occasion = ThemedOccasion | PausedOccasion;

export type OccasionTiming = {
  badge: string;
  phrase: string;
};

export type ActiveOccasion = {
  occasion: ThemedOccasion;
  today: string;
  timing: OccasionTiming;
};

export const DEFAULT_WINDOW_DAYS = 7;

const DAY_MS = 86_400_000;

const indiaDate = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" });

const christmasBase = {
  name: "Christmas",
  priority: 1,
  autoTheme: true,
  motif: "snowflake",
  eyebrow: "Festive season",
  headline: "A little Christmas magic for your table.",
  description: "Winter stars, soft florals and a cake made for the people gathered around you.",
  orderItem: "a Christmas celebration cake",
  bannerCta: "Order a Christmas cake",
  theme: { accent: "#377259", accentStrong: "#1e513a", accentSoft: "#f5f7f1" },
} as const satisfies Omit<ThemedOccasion, "id" | "start" | "end">;

const newYearBase = {
  name: "New Year",
  priority: 1,
  autoTheme: true,
  motif: "sparkles",
  eyebrow: "A sweet new start",
  headline: "Say hello to the new year, sweetly.",
  description: "Sparkle, gold details and a fresh-start cake for the first moments of the year.",
  orderItem: "a New Year celebration cake",
  bannerCta: "Order a New Year cake",
  theme: { accent: "#a8741e", accentStrong: "#7a5514", accentSoft: "#fdf6e8" },
} as const satisfies Omit<ThemedOccasion, "id" | "start" | "end">;

const tricolourTheme = {
  accent: "#b85f18",
  accentStrong: "#8a4610",
  accentSoft: "#f9f8f0",
} satisfies OccasionTheme;

export const festivalOccasions: Occasion[] = [
  {
    ...christmasBase,
    id: "christmas-2026",
    start: "2026-12-25",
    end: "2026-12-25",
  },
  {
    ...newYearBase,
    id: "new-year-2027",
    start: "2027-01-01",
    end: "2027-01-01",
  },
  {
    id: "makar-sankranti-2027",
    name: "Makar Sankranti",
    start: "2027-01-14",
    end: "2027-01-14",
    priority: 2,
    autoTheme: true,
    motif: "sun",
    eyebrow: "Bright skies, warm gatherings",
    headline: "A sunny little cake for Sankranti.",
    description: "Kite-day colours and sunshine details for the family gathering after the festivities.",
    orderItem: "a Makar Sankranti gathering cake",
    bannerCta: "Order a Sankranti cake",
    theme: { accent: "#377a9e", accentStrong: "#245d78", accentSoft: "#f3f6f7" },
  },
  {
    id: "republic-day-2027",
    name: "Republic Day",
    start: "2027-01-26",
    end: "2027-01-26",
    priority: 1,
    autoTheme: true,
    motif: "flag",
    eyebrow: "A proud little moment",
    headline: "Tricolour touches for the day.",
    description: "Soft saffron, white and green details for a family or school celebration.",
    orderItem: "a Republic Day celebration cake",
    bannerCta: "Order a Republic Day cake",
    theme: tricolourTheme,
  },
  {
    id: "valentine-week-2027",
    name: "Valentine Week",
    start: "2027-02-07",
    end: "2027-02-14",
    priority: 1,
    autoTheme: true,
    motif: "heart",
    eyebrow: "For your favourite person",
    headline: "Something sweet for your favourite person.",
    description: "Rose-pink details, little hearts and a message made just for the two of you.",
    orderItem: "a Valentine's Week celebration cake",
    bannerCta: "Plan a Valentine's cake",
    theme: { accent: "#c44f66", accentStrong: "#a73650", accentSoft: "#fdf1f1" },
  },
  {
    id: "vasant-panchami-2027",
    name: "Vasant Panchami",
    start: "2027-02-11",
    end: "2027-02-11",
    priority: 3,
    autoTheme: true,
    motif: "flower",
    eyebrow: "Spring is on its way",
    headline: "Yellow blooms for a spring day.",
    description: "Fresh floral details for families planning a gathering to mark the day.",
    orderItem: "a spring celebration cake",
    bannerCta: "Plan a spring cake",
    theme: { accent: "#a97d14", accentStrong: "#7e600f", accentSoft: "#fdf7e7" },
  },
  {
    id: "eid-ul-fitr-2027",
    name: "Eid-ul-Fitr",
    start: "2027-03-09",
    end: "2027-03-11",
    priority: 2,
    autoTheme: true,
    motif: "moon",
    eyebrow: "Eid Mubarak",
    headline: "An elegant sweet for your Eid table.",
    description: "Moonlit details and a graceful palette, made for your family's gathering. Please confirm your local date.",
    orderItem: "an Eid celebration cake",
    bannerCta: "Plan an Eid cake",
    theme: { accent: "#33758a", accentStrong: "#235b6b", accentSoft: "#f3f6f5" },
  },
  {
    id: "holi-2027",
    name: "Holi",
    start: "2027-03-22",
    end: "2027-03-24",
    priority: 1,
    autoTheme: true,
    motif: "palette",
    eyebrow: "A splash of colour",
    headline: "A bright cake for the colours of Holi.",
    description: "Playful colours for the family gathering after the festivities.",
    orderItem: "a Holi celebration cake",
    bannerCta: "Order a Holi cake",
    theme: { accent: "#aa487f", accentStrong: "#863265", accentSoft: "#fdf1f4" },
  },
  {
    id: "ambedkar-jayanti-2027",
    name: "Ambedkar Jayanti",
    start: "2027-04-14",
    end: "2027-04-14",
    priority: 3,
    autoTheme: true,
    motif: "flag",
    eyebrow: "A day to remember",
    headline: "Blue and white for a thoughtful day.",
    description: "Calm blue details for a civic or family occasion planned around the day.",
    orderItem: "a blue and white celebration cake",
    bannerCta: "Plan a blue and white cake",
    theme: { accent: "#3464a6", accentStrong: "#254e7e", accentSoft: "#f3f5f7" },
  },
  {
    id: "ram-navami-2027",
    name: "Ram Navami",
    start: "2027-04-15",
    end: "2027-04-15",
    priority: 3,
    autoTheme: false,
  },
  {
    id: "mothers-day-2027",
    name: "Mother's Day",
    start: "2027-05-09",
    end: "2027-05-09",
    priority: 2,
    autoTheme: true,
    motif: "flower",
    eyebrow: "For mum",
    headline: "A little thank you, made sweet.",
    description: "Soft florals and a handwritten message for the person who makes everything feel like home.",
    orderItem: "a Mother's Day cake",
    bannerCta: "Order a Mother's Day cake",
    theme: { accent: "#b96077", accentStrong: "#96415a", accentSoft: "#fdf2f2" },
  },
  {
    id: "eid-ul-zuha-2027",
    name: "Eid-ul-Zuha",
    start: "2027-05-17",
    end: "2027-05-17",
    priority: 2,
    autoTheme: true,
    motif: "moon",
    eyebrow: "Eid Mubarak",
    headline: "A sweet centrepiece for your Eid gathering.",
    description: "Warm, elegant details for a family celebration — share your local date and we'll plan around it.",
    orderItem: "an Eid-ul-Zuha celebration cake",
    bannerCta: "Plan an Eid cake",
    theme: { accent: "#467f72", accentStrong: "#2c6155", accentSoft: "#f3f7f3" },
  },
  {
    id: "fathers-day-2027",
    name: "Father's Day",
    start: "2027-06-20",
    end: "2027-06-20",
    priority: 3,
    autoTheme: true,
    motif: "gift",
    eyebrow: "For dad",
    headline: "Made for the things dad loves.",
    description: "His favourite colours, a little hobby detail, or a simple message on something sweet.",
    orderItem: "a Father's Day cake",
    bannerCta: "Order a Father's Day cake",
    theme: { accent: "#405f96", accentStrong: "#2c4c75", accentSoft: "#f5f6f7" },
  },
  {
    id: "independence-day-2027",
    name: "Independence Day",
    start: "2027-08-15",
    end: "2027-08-15",
    priority: 1,
    autoTheme: true,
    motif: "flag",
    eyebrow: "A proud little moment",
    headline: "Tricolour touches for the day.",
    description: "Clear, tasteful saffron, white and green details for a family or school celebration.",
    orderItem: "an Independence Day celebration cake",
    bannerCta: "Order a tricolour cake",
    theme: tricolourTheme,
  },
  {
    id: "raksha-bandhan-2027",
    name: "Raksha Bandhan",
    start: "2027-08-17",
    end: "2027-08-17",
    priority: 1,
    autoTheme: true,
    motif: "heart",
    eyebrow: "For the bond you share",
    headline: "Two sweet somethings, made for siblings.",
    description: "Shared memories, playful details or a two-piece treat box to make the day a little sweeter.",
    orderItem: "a Raksha Bandhan celebration cake",
    bannerCta: "Order a Rakhi cake",
    theme: { accent: "#b56a3a", accentStrong: "#8a4a26", accentSoft: "#fdf3ec" },
  },
  {
    id: "krishna-janmashtami-2027",
    name: "Krishna Janmashtami",
    start: "2027-08-25",
    end: "2027-08-25",
    priority: 3,
    autoTheme: true,
    motif: "music",
    eyebrow: "A festive blue",
    headline: "Peacock-blue details for a joyful day.",
    description: "Flute-inspired and handmade details for families planning a gathering to celebrate.",
    orderItem: "a Janmashtami celebration cake",
    bannerCta: "Plan a Janmashtami cake",
    theme: { accent: "#2b7594", accentStrong: "#1d556b", accentSoft: "#f2f6f6" },
  },
  {
    id: "teej-2027",
    name: "Teej",
    start: "2027-09-03",
    end: "2027-09-03",
    priority: 2,
    autoTheme: true,
    motif: "leaf",
    eyebrow: "Green and flowering",
    headline: "A festive green for Teej.",
    description: "Fresh green tones and floral details for a family or friends' gathering.",
    orderItem: "a Teej celebration cake",
    bannerCta: "Plan a Teej cake",
    theme: { accent: "#437b54", accentStrong: "#2c5e3d", accentSoft: "#f3f7f1" },
  },
  {
    id: "ganesh-chaturthi-2027",
    name: "Ganesh Chaturthi",
    start: "2027-09-04",
    end: "2027-09-04",
    priority: 2,
    autoTheme: true,
    motif: "flower",
    eyebrow: "A sweet celebration",
    headline: "Something warm for your Ganesh Chaturthi gathering.",
    description: "Modak-inspired touches for a family celebration — tell us your customs and we'll keep it just right.",
    orderItem: "a Ganesh Chaturthi celebration cake",
    bannerCta: "Plan a celebration cake",
    theme: { accent: "#b26e25", accentStrong: "#875214", accentSoft: "#fdf5ea" },
  },
  {
    id: "jitiya-2027",
    name: "Jitiya",
    start: "2027-09-23",
    end: "2027-09-23",
    priority: 2,
    autoTheme: false,
  },
  {
    id: "durga-puja-2027",
    name: "Durga Puja",
    start: "2027-10-05",
    end: "2027-10-09",
    priority: 1,
    autoTheme: true,
    motif: "flower",
    eyebrow: "Festive days",
    headline: "Colours of pujo, on your table.",
    description: "Red, white and marigold details for the day your family chooses to celebrate.",
    orderItem: "a Durga Puja celebration cake",
    bannerCta: "Order a festive cake",
    theme: { accent: "#b0433a", accentStrong: "#8a2f28", accentSoft: "#fdf2ed" },
  },
  {
    id: "karwa-chauth-2027",
    name: "Karwa Chauth",
    start: "2027-10-18",
    end: "2027-10-18",
    priority: 2,
    autoTheme: false,
  },
  {
    id: "diwali-2027",
    name: "Diwali",
    start: "2027-10-27",
    end: "2027-10-31",
    priority: 1,
    autoTheme: true,
    motif: "flame",
    eyebrow: "Season of lights",
    headline: "A little glow for Diwali.",
    description: "Marigold, gold and diya-inspired details for a sweet moment with your people.",
    orderItem: "a Diwali celebration cake",
    bannerCta: "Order a Diwali cake",
    theme: { accent: "#b56c1a", accentStrong: "#84480e", accentSoft: "#fdf4e8" },
  },
  {
    id: "chhath-puja-2027",
    name: "Chhath Puja",
    start: "2027-11-04",
    end: "2027-11-05",
    priority: 1,
    autoTheme: false,
  },
  {
    ...christmasBase,
    id: "christmas-2027",
    start: "2027-12-25",
    end: "2027-12-25",
  },
  {
    ...newYearBase,
    id: "new-year-2028",
    start: "2028-01-01",
    end: "2028-01-01",
  },
];

function dateToUtcDay(date: string) {
  const [year, month, day] = date.split("-").map(Number);
  return Date.UTC(year, month - 1, day);
}

function daysBetween(from: string, to: string) {
  return Math.round((dateToUtcDay(to) - dateToUtcDay(from)) / DAY_MS);
}

export function istDateString(date: Date) {
  return indiaDate.format(date);
}

export function isOccasionActive(occasion: ThemedOccasion, today: string) {
  const windowDays = occasion.windowDays ?? DEFAULT_WINDOW_DAYS;
  const windowStart = dateToUtcDay(occasion.start) - windowDays * DAY_MS;
  const todayDay = dateToUtcDay(today);
  return todayDay >= windowStart && todayDay <= dateToUtcDay(occasion.end);
}

export function getActiveOccasion(
  today: string,
  occasions: readonly Occasion[] = festivalOccasions,
): ThemedOccasion | null {
  const active = occasions.filter(
    (occasion): occasion is ThemedOccasion =>
      occasion.autoTheme && isOccasionActive(occasion, today),
  );

  active.sort(
    (a, b) =>
      a.priority - b.priority ||
      dateToUtcDay(a.end) - dateToUtcDay(b.end) ||
      dateToUtcDay(a.start) - dateToUtcDay(b.start) ||
      a.id.localeCompare(b.id),
  );

  return active[0] ?? null;
}

export function getOccasionTiming(occasion: ThemedOccasion, today: string): OccasionTiming {
  const daysUntilStart = daysBetween(today, occasion.start);

  if (daysUntilStart > 0) {
    return {
      badge: daysUntilStart === 1 ? "Tomorrow" : `In ${daysUntilStart} days`,
      phrase:
        daysUntilStart === 1
          ? `${occasion.name} is tomorrow`
          : `${occasion.name} is in ${daysUntilStart} days`,
    };
  }

  const isSingleDay = dateToUtcDay(occasion.start) === dateToUtcDay(occasion.end);
  const isFinalDay = dateToUtcDay(today) === dateToUtcDay(occasion.end);

  return {
    badge: isSingleDay && isFinalDay ? "Today" : "Happening now",
    phrase: `${occasion.name} is here`,
  };
}
