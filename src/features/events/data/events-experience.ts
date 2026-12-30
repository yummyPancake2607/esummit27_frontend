import type { EventOrganizer, EventPrizePool, SummitEvent } from "@/features/events/types/event";

export interface EventCanvasLayout {
  label: string;
  rotation: number;
  x: number;
  y: number;
  labelX: number;
  labelY: number;
  labelWidth: number;
  labelRotation: number;
  fontSize: number;
}

const defaultTimeline = [
  { title: "Registration", description: "Dates and eligibility to be announced." },
  { title: "Event Day", description: "Schedule and venue to be announced." },
  { title: "Results", description: "Winner announcement details coming soon." },
];

const defaultRules: string[] = [];

const defaultPrizePool: EventPrizePool = {
  total: "TBA",
};

const defaultOrganizers: EventOrganizer[] = [];

/**
 * Mock events ordered bottom-to-top to match the Events canvas stacking order.
 */
export const mockEvents: SummitEvent[] = [
  {
    slug: "hackathon",
    title: "Forge-a-thon (Hackathon)",
    subtitle: "E-Cell, IIIT Nagpur • Build Sprint",
    description:
      "A 24-hour inter-college hackathon where undergraduate teams turn real business problems into working, commercially credible MVPs at IIIT Nagpur.",
    highlights: [
      { label: "Registration Fee", value: "₹800 per team" },
      { label: "Prize Pool", value: "₹45,000" },
      { label: "Venue", value: "Rooms 306 and 307" },
      { label: "Timing", value: "29th Jan – 10:00 AM onwards\n30th Jan – Until 2:00 PM (Judgement)" },
    ],
    details: [
      {
        title: "Build & Submission",
        points: [
          "Problem statements drop at Hour 0; lock your problem scope by Hour 3.",
          "Start a fresh GitHub repo at Hour 0 and commit throughout the sprint.",
          "Submit GitHub repo, runnable demo (.zip), and pitch deck by Hour 24.",
        ],
      },
      {
        title: "Pitch & Judging",
        points: [
          "Format: Online shortlisting (top 20 teams) + 24-hour onsite sprint.",
          "5-minute live pitch and demo (max 7 min; overtime incurs score penalty).",
          "Judged on problem relevance, innovation, MVP functionality, and business case.",
        ],
      },
    ],
    timeline: [
      { title: "Online Shortlisting", description: "Top 20 teams selected before the event." },
      { title: "Hour 0", description: "Check-in and problem statement release." },
      { title: "Hours 0–24", description: "Build sprint; code freeze and submission at Hour 24." },
      { title: "Judgement", description: "5-minute pitch and live demo; top 3 winners." },
    ],
    rules: [
      "Format: Online shortlisting (20 finalists) + 24-hour onsite sprint.",
      "Undergraduate teams of 3–4 members across India.",
      "No pre-built or recycled projects; standard open-source libraries and AI coding assistants permitted if explained.",
      "Ties resolved by MVP functionality, business potential, technical implementation, then presentation.",
    ],
    prizePool: { total: "₹45,000", first: "₹20,000", second: "₹15,000", third: "₹10,000" },
    organizers: [
      { name: "Krushna Sandeep Mali", role: "Event Lead", contact: "+91 85302 96969 • bt25csd037@iiitn.ac.in" },
      { name: "Agam Jain", role: "Event Lead", contact: "+91 94290 37894 • bt25csh031@iiitn.ac.in" },
    ],
    registrationUrl: null,
    teamSize: "3–4 members",
    timing: "29th Jan – 10:00 AM onwards\n30th Jan – Continues until 2:00 PM (Judgement)",
    venue: "Rooms 306 and 307",
    asset: "/images/events/container-hackathon.png",
    color: "dark green",
    status: "published",
  },
  {
    slug: "ipl-auction",
    title: "IPL Auction",
    subtitle: "E-Cell, IIIT Nagpur • Strategy & Bidding",
    description:
      "Lead an IPL franchise! Top 10 teams from the online cricket quiz enter a live auction at IIIT Nagpur to build a high-rated Playing XI within a virtual ₹70 Crore budget.",
    highlights: [
      { label: "Registration Fee", value: "₹50 per player (Round 1)" },
      { label: "Prize Pool", value: "₹10,000" },
      { label: "Venue", value: "Seminar Hall" },
      { label: "Timing", value: "29th Jan – 4:00 PM to 10:00 PM" },
    ],
    details: [
      {
        title: "Auction Format",
        points: [
          "Format: Online cricket quiz (top 10 teams qualify) + live offline auction.",
          "150–160 players across batters, bowlers, all-rounders, and wicketkeepers.",
          "Highest cumulative Playing XI performance rating wins.",
        ],
      },
      {
        title: "Squad Constraints",
        points: [
          "Total squad size: 12–15 players within ₹70 Crore virtual budget.",
          "Minimum 4 batters, 3 bowlers, 1 all-rounder, and 1 wicketkeeper.",
          "Maximum 5 overseas players and 5 bowling options (20 overs capable).",
        ],
      },
    ],
    timeline: [
      { title: "Registration", description: "Register on Unstop." },
      { title: "Online Quiz", description: "Top 10 quiz teams advance." },
      { title: "Offline Auction", description: "Live franchise bidding at Seminar Hall." },
      { title: "Results", description: "Highest Playing XI rating wins." },
    ],
    rules: [
      "Format: Online quiz + offline auction for UG/PG teams of 3–4 members.",
      "Budget: ₹70 Crore virtual purse per franchise.",
      "Squad of 12–15 players (min 4 BAT, 3 BOWL, 1 AR, 1 WK; max 5 overseas).",
      "Exceeding the budget or breaking squad rules leads to disqualification.",
    ],
    prizePool: { total: "₹10,000", first: "₹10,000" },
    organizers: [
      { name: "Devansh Gupta", role: "Event Lead", contact: "+91 97725 62418 • bt25csd064@iiitn.ac.in" },
      { name: "Madhur Rajore", role: "Event Lead", contact: "+91 95842 31751 • bt25csh006@iiitn.ac.in" },
    ],
    registrationUrl: null,
    teamSize: "3–4 members",
    timing: "29th Jan – 4:00 PM to 10:00 PM",
    venue: "Seminar Hall",
    asset: "/images/events/container-ipl-auction.png",
    color: "red",
    status: "published",
  },
  {
    slug: "pitchers",
    title: "Pitchers",
    subtitle: "E-Cell, IIIT Nagpur • Startup Pitching",
    description:
      "IIIT Nagpur’s flagship startup pitching competition. Turn an early-stage idea into a compelling business case and defend it in front of founders and investors.",
    highlights: [
      { label: "Registration Fee", value: "₹500 per team" },
      { label: "Prize Pool", value: "₹45,000" },
      { label: "Venue", value: "Conference Hall, Rooms 301 and 302" },
      { label: "Timing", value: "30th Jan – 10:00 AM to 4:00 PM" },
    ],
    details: [
      {
        title: "Idea Deck (Round 1)",
        points: [
          "Submit one startup idea in PPT/PPTX or PDF with team & member names on Slide 1.",
          "Cover problem, solution, target market, revenue model, and scalability.",
          "Cite all external market statistics and sources.",
        ],
      },
      {
        title: "Finale & Judging",
        points: [
          "8-minute live pitch + 7-minute Q&A with judges.",
          "Live prototypes or demos permitted within the 8-minute window.",
          "Judged on problem–solution fit, market viability, originality, and business model.",
        ],
      },
    ],
    timeline: [
      { title: "Registration", description: "Team registration for 1–4 members." },
      { title: "Round 1 • Online", description: "Idea deck submission for shortlisting." },
      { title: "Round 2 • Finale", description: "8-min pitch + 7-min Q&A at IIIT Nagpur." },
      { title: "Results", description: "Top 3 teams awarded from ₹45,000 pool." },
    ],
    rules: [
      "Format: Online idea deck + offline finale (8-min pitch + 7-min Q&A).",
      "Open to UG & PG students across India (1–4 members, cross-college allowed).",
      "One startup idea per team; plagiarism or fabricated data leads to disqualification.",
      "Judges’ decisions are final.",
    ],
    prizePool: { total: "₹45,000", first: "₹20,000", second: "₹15,000", third: "₹10,000" },
    organizers: [
      { name: "Daksh", role: "Event Lead", contact: "+91 92116 61560 • bt25cse088@iiitn.ac.in" },
    ],
    registrationUrl: null,
    teamSize: "1–4 members",
    timing: "30th Jan – 10:00 AM to 4:00 PM",
    venue: "Conference Hall, Rooms 301 and 302",
    asset: "/images/events/container-pitchers.png",
    color: "royal blue",
    status: "published",
  },
  {
    slug: "merger",
    title: "MergeX",
    subtitle: "MergeX • The Corporate Merger Challenge",
    description:
      "Combine two completely different companies and transform them into one successful business across wheel spins, a 3-hour strategy sprint, final pitch, and live investment voting.",
    highlights: [
      { label: "Registration Fee", value: "₹500 per team" },
      { label: "Prize Pool", value: "₹30,000" },
      { label: "Venue", value: "Seminar Hall + Communication Lab" },
      { label: "Timing", value: "30th Jan – 10:00 AM to 6:00 PM" },
    ],
    details: [
      {
        title: "Simulation & Strategy",
        points: [
          "Spin 2 wheels (similar & contrasting industries) to lock your two companies.",
          "3-hour sprint to design product modifications, marketing, identity, and feasibility.",
          "Final pitch must build directly on your submitted Round 2 deck.",
        ],
      },
      {
        title: "Scoring & Rules of Play",
        points: [
          "Task Cards:\nLevel 1: 5 pts (standard impact)\nLevel 2: 10 pts (high impact)",
          "Investment Points: 100 pts per team\n(Max 30 pts in any one opposing team; no self-investment)",
          "Task points and investment points are tracked independently toward final evaluation.",
        ],
      },
    ],
    timeline: [
      { title: "Round 1 • Online Screening", description: "PPT plan merging two self-chosen companies." },
      { title: "Round 2 • Simulation", description: "3-hr sprint: wheel spin, Level 1 & Level 2 task cards, and PPT." },
      { title: "Round 3 • Final Pitch", description: "Present merger strategy and defend feasibility." },
      { title: "Round 4 • Investment", description: "Allocate 100 pts across opposing teams (max 30 pts each)." },
    ],
    rules: [
      "Format: Online screening + 3-hr offline simulation + final pitch + investment round.",
      "Task Cards:\nLevel 1: 5 points\nLevel 2: 10 points",
      "Investment Points: 100 points per team\n(Max 30 points in any one opposing team; no self-investment)",
      "Team size: 2–3 members; organiser decisions regarding conduct are final.",
    ],
    prizePool: { total: "₹30,000", first: "₹15,000", second: "₹10,000", third: "₹5,000" },
    organizers: [
      { name: "Madhur Mitkari", role: "Event Lead", contact: "+91 89750 25879 • bt25cse156@iiitn.ac.in" },
      { name: "Krishna Lanjiwar", role: "Event Lead", contact: "+91 62641 43897 • bt25csd067@iiitn.ac.in" },
    ],
    registrationUrl: null,
    teamSize: "2–3 members",
    timing: "30th Jan – 10:00 AM to 6:00 PM",
    venue: "Seminar Hall + Communication Lab",
    asset: "/images/events/container-merger-crash.png",
    color: "blue",
    status: "published",
  },
  {
    slug: "rebranding-wars",
    title: "Rebranding Wars",
    subtitle: "E-Cell, IIIT Nagpur • Brand & Marketing",
    description:
      "The Creative Crisis Room: dissect a real company’s visual identity, pitch your redesign, and pivot live when a surprise Crisis Twist hits midway through the finale sprint.",
    highlights: [
      { label: "Registration Fee", value: "₹300 per team" },
      { label: "Prize Pool", value: "₹20,000" },
      { label: "Venue", value: "Rooms 203 and 204" },
      { label: "Timing", value: "29th Jan – 10:00 AM to 9:30 PM" },
    ],
    details: [
      {
        title: "Case Study (Round 1)",
        points: [
          "Redesign a real brand’s logo, website homepage, or app homescreen.",
          "Slide 1 must show team name, members, chosen category, and brand.",
          "Judged on research, problem clarity, creativity, and brand coherence.",
        ],
      },
      {
        title: "Crisis Sprint (Finale)",
        points: [
          "Build a core redesign plus supporting campaign/tagline from the scenario brief.",
          "Adapt quickly when a mid-event Crisis Twist alters market or audience conditions.",
          "Deliver final deck/design file (Figma link optional) in a 3–5 min pitch.",
        ],
      },
    ],
    timeline: [
      { title: "Round 1 • Online", description: "Submit PPT/PDF redesign case study." },
      { title: "Grand Finale", description: "Offline sprint with mid-event Crisis Twist." },
      { title: "Pitch", description: "3–5 minute presentation to judges." },
    ],
    rules: [
      "Format: Online case study + offline design sprint (Logo / Homepage / App Screen).",
      "Open to college students across India (2–5 members; one team per person).",
      "All work must be original; bring your own laptop or design equipment.",
      "Judges’ and organisers’ decisions are final.",
    ],
    prizePool: { total: "₹20,000", first: "₹10,000", second: "₹6,000", third: "₹4,000" },
    organizers: defaultOrganizers,
    registrationUrl: null,
    teamSize: "2–5 members",
    timing: "29th Jan – 10:00 AM to 9:30 PM",
    venue: "Rooms 203 and 204",
    asset: "/images/events/container-rebranding-wars.png",
    color: "pink",
    status: "published",
  },
  {
    slug: "startup-street",
    title: "Startup Street 2.0",
    subtitle: "E-Cell, IIIT Nagpur • Campus Venture",
    description:
      "Run a live mini-business from your own campus stall across two evenings! Attract visitors using virtual currency via the event app and adapt to surprise market shifts.",
    highlights: [
      { label: "Registration Fee", value: "₹400 per team" },
      { label: "Prize Pool", value: "₹30,000" },
      { label: "Venue", value: "Near Fountain Area" },
      { label: "Timing", value: "29th Jan – 5:00 PM to 10:00 PM\n30th Jan – 5:00 PM to 10:00 PM" },
    ],
    details: [
      {
        title: "Stall Operations",
        points: [
          "Set up an earning game or interactive challenge within your allotted stall.",
          "Manage pricing, marketing, and customer engagement independently.",
          "All sales run through virtual currency in the official event app.",
        ],
      },
      {
        title: "Leaderboard & Crises",
        points: [
          "Live revenue leaderboard tracks every transaction in real time.",
          "Adapt pricing or strategy when surprise market/cost crises trigger.",
          "Top 10 revenue leaders share the ₹30,000 prize pool.",
        ],
      },
    ],
    timeline: [
      { title: "Registration", description: "Register teams of 1–4 members." },
      { title: "Event Evenings", description: "Live stall operations with surprise challenges." },
      { title: "Results", description: "Top 10 revenue teams share ₹30,000 pool." },
    ],
    rules: [
      "Format: Two-day offline campus stall using official virtual-currency event app.",
      "Teams of 1–4 students; operate strictly within your allotted stall.",
      "Activities must remain safe and campus-appropriate.",
      "Unfair practices or rule violations result in disqualification.",
    ],
    prizePool: { total: "₹30,000", note: "Shared among top 10 revenue teams." },
    organizers: [
      { name: "Vedant Dhane", role: "Event Lead", contact: "+91 87939 29320 • bt25csh038@iiitn.ac.in" },
    ],
    registrationUrl: null,
    teamSize: "1–4 members",
    timing: "29th Jan – 5:00 PM to 10:00 PM\n30th Jan – 5:00 PM to 10:00 PM",
    venue: "Near Fountain Area",
    asset: "/images/events/container-startup-street.png",
    color: "orange",
    status: "published",
  },
  {
    slug: "workshops",
    title: "Workshops",
    subtitle: "Three hands-on sessions • 29th & 30th Jan 2027",
    description:
      "Hands-on workshops at E-Summit 2027: build an AI agent with Microsoft Foundry, learn personal finance & trading, and create automated AI content pipelines.",
    highlights: [
      { label: "Registration Fee", value: "₹250 – ₹500" },
      { label: "Total Sessions", value: "3 Workshops" },
      { label: "Venue", value: "Seminar Hall & Room 302" },
      { label: "Timing", value: "29th & 30th Jan 2027" },
    ],
    timeline: defaultTimeline,
    rules: defaultRules,
    prizePool: defaultPrizePool,
    organizers: defaultOrganizers,
    registrationUrl: null,
    timing: "29th & 30th Jan 2027",
    venue: "IIIT Nagpur",
    asset: "/images/events/container-workshops.png",
    color: "purple",
    status: "published",
  },
  {
    slug: "nagpur-startup",
    title: "Nagpur Startup",
    subtitle: "E-Cell, IIIT Nagpur • Ecosystem Showcase",
    description:
      "Discover Nagpur Startup at E-Summit ’27. Programme details, format, and registration information will be announced soon.",
    highlights: [
      { label: "Registration Fee", value: "TBA" },
      { label: "Prize Pool", value: "TBA" },
      { label: "Venue", value: "IIIT Nagpur" },
      { label: "Timing", value: "29th & 30th Jan 2027" },
    ],
    timeline: defaultTimeline,
    rules: defaultRules,
    prizePool: defaultPrizePool,
    organizers: defaultOrganizers,
    registrationUrl: null,
    timing: "29th & 30th Jan 2027",
    venue: "IIIT Nagpur",
    asset: "/images/events/container-nagpur-startup.png",
    color: "yellow",
    status: "published",
  },
  {
    slug: "arthniti",
    title: "अर्थनीति – The Monopoly",
    subtitle: "E-Cell, IIIT Nagpur • Business Strategy",
    description:
      "A high-stakes business board game where teams start with ₹10,00,000, buy companies, trade 10% shares, and navigate Risk & Crisis cards to finish with the highest wealth.",
    highlights: [
      { label: "Registration Fee", value: "₹200 per team" },
      { label: "Prize Pool", value: "₹10,000" },
      { label: "Venue", value: "Hall" },
      { label: "Timing", value: "30th Jan – 10:00 AM to 6:00 PM" },
    ],
    details: [
      {
        title: "Board Mechanics",
        points: [
          "Starting Cash: ₹10,00,000 per team (up to 6 teams per board).",
          "Roll two dice in fixed order to buy unowned companies or acquire 10% stocks.",
          "Passing Start pays ₹50,000; leaving Jail costs ₹1,00,000.",
        ],
      },
      {
        title: "Risk, Crisis & Scoring",
        points: [
          "Risk & Common Crisis spaces trigger dice-based market events.",
          "Shield power cards help defend cash flow during downturns.",
          "Highest total wealth (cash + company value) at round end wins.",
        ],
      },
    ],
    timeline: [
      { title: "Registration", description: "₹200 per team (2–3 members)." },
      { title: "Game Rounds", description: "Up to 2 hours per round across 30th Jan." },
      { title: "Results", description: "Highest combined cash and company value wins." },
    ],
    rules: [
      "Teams of 2–3 members; max 6 teams per board.",
      "Starting capital: ₹10,00,000 per team; 4 stocks of 10% per company.",
      "Unpaid debt triggers company seizure and auction.",
      "Banker or referee decisions are final.",
    ],
    prizePool: { total: "₹10,000", first: "₹5,000", second: "₹3,000", third: "₹2,000" },
    organizers: [
      { name: "Saksham Patelia", role: "Event Lead", contact: "+91 86020 98247 • bt25csd033@iiitn.ac.in" },
      { name: "Yogita Singh", role: "Event Lead", contact: "+91 95556 14154 • bt25csh039@iiitn.ac.in" },
    ],
    registrationUrl: null,
    teamSize: "2–3 members",
    timing: "30th Jan – 10:00 AM to 6:00 PM",
    venue: "Hall",
    asset: "/images/events/container-nagpur-startup.png",
    color: "yellow",
    status: "published",
  },
  {
    slug: "case-study",
    title: "CaseZero",
    subtitle: "E-Cell, IIIT Nagpur • Problem Solving",
    description:
      "Solve a real company case! Diagnose root business bottlenecks, craft a feasible implementation strategy in PDF format, and defend it in the offline boardroom finale.",
    highlights: [
      { label: "Registration Fee", value: "₹500 per team" },
      { label: "Prize Pool", value: "₹25,000" },
      { label: "Venue", value: "Hall (2nd Floor)" },
      { label: "Timing", value: "29th Jan – 1:30 PM to 7:00 PM" },
    ],
    details: [
      {
        title: "Case File (Round 1)",
        points: [
          "Submit one PDF named CaseZero_TeamName.pdf (suggested ~8 content slides).",
          "Diagnose root causes, propose feasible solutions, financials, and risks.",
          "Cite all public sources and state assumptions clearly.",
        ],
      },
      {
        title: "The Boardroom (Finale)",
        points: [
          "8-minute formal presentation followed by 4-minute judges’ Q&A.",
          "Defend research depth, financial feasibility, and execution roadmap.",
          "Every team member should contribute; roster changes require approval.",
        ],
      },
    ],
    timeline: [
      { title: "Registration", description: "Teams of 1–4 members." },
      { title: "Round 1 • Online", description: "PDF case submission (CaseZero_TeamName.pdf)." },
      { title: "Round 2 • Boardroom", description: "8-min pitch + 4-min Q&A at Hall (2nd Floor)." },
    ],
    rules: [
      "Format: Online PDF case submission + offline boardroom presentation.",
      "Teams of 2–4 members; one team per participant.",
      "AI tools allowed if team can explain all submitted work.",
      "Plagiarism or fabricated evidence causes disqualification; judges’ decisions are final.",
    ],
    prizePool: { total: "₹25,000", first: "₹12,000", second: "₹8,000", third: "₹5,000" },
    organizers: defaultOrganizers,
    registrationUrl: null,
    teamSize: "1–4 members",
    timing: "29th Jan – 1:30 PM to 7:00 PM",
    venue: "Hall (2nd Floor)",
    asset: "/images/events/container-merger-crash.png",
    color: "blue",
    status: "published",
  },
];

// Container placements and label coordinates on Events canvas.
export const eventLayouts: Record<string, EventCanvasLayout> = {
  arthniti: {
    label: "ARTHNITI",
    rotation: 5,
    x: 150,
    y: 218,
    labelX: 109,
    labelY: 145,
    labelWidth: 420,
    labelRotation: 0,
    fontSize: 52,
  },
  "case-study": {
    label: "CASEZERO",
    rotation: 4,
    x: 379,
    y: 20,
    labelX: 93,
    labelY: 145,
    labelWidth: 450,
    labelRotation: 0,
    fontSize: 50,
  },
  workshops: {
    label: "WORKSHOPS",
    rotation: 47.73,
    x: 1417,
    y: 175,
    labelX: 82,
    labelY: 144,
    labelWidth: 466,
    labelRotation: 0,
    fontSize: 52,
  },
  "nagpur-startup": {
    label: "NAGPUR\nSTARTUP",
    rotation: 0,
    x: -92,
    y: 466,
    labelX: 157,
    labelY: 120,
    labelWidth: 317,
    labelRotation: 0,
    fontSize: 54,
  },
  "startup-street": {
    label: "STARTUP\nSTREET",
    rotation: 0,
    x: 613,
    y: 266,
    labelX: 158,
    labelY: 118,
    labelWidth: 317,
    labelRotation: 0,
    fontSize: 56,
  },
  merger: {
    label: "MERGEX",
    rotation: 0,
    x: 351,
    y: 468,
    labelX: 157,
    labelY: 146,
    labelWidth: 317,
    labelRotation: 0,
    fontSize: 58,
  },
  "rebranding-wars": {
    label: "REBRANDING\nWARS",
    rotation: 0,
    x: 849,
    y: 470,
    labelX: 96,
    labelY: 128,
    labelWidth: 440,
    labelRotation: 0,
    fontSize: 48,
  },
  pitchers: {
    label: "PITCHERS",
    rotation: 0,
    x: 105,
    y: 672,
    labelX: 123,
    labelY: 150,
    labelWidth: 386,
    labelRotation: 0,
    fontSize: 56,
  },
  hackathon: {
    label: "FORGE-A-THON",
    rotation: 0,
    x: 611,
    y: 678,
    labelX: 98,
    labelY: 148,
    labelWidth: 435,
    labelRotation: 0,
    fontSize: 44,
  },
  "ipl-auction": {
    label: "IPL\nAUCTION",
    rotation: 0,
    x: 1101,
    y: 676,
    labelX: 123,
    labelY: 124,
    labelWidth: 386,
    labelRotation: 0,
    fontSize: 56,
  },
};

export function getEventLayout(event: SummitEvent, index: number): EventCanvasLayout {
  return (
    eventLayouts[event.slug] ?? {
      label: event.title.toUpperCase(),
      rotation: 0,
      x: 92 + (index % 3) * 480,
      y: 260 + Math.floor(index / 3) * 210,
      labelX: 119,
      labelY: 127,
      labelWidth: 386,
      labelRotation: 0,
      fontSize: 56,
    }
  );
}
