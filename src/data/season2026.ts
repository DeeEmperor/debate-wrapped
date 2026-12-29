export interface TournamentRecord {
  id: string;
  name: string;
  shortName: string;
  result: string;
  badgeText: string;
  badgeTone: 'lime' | 'vermilion' | 'ink' | 'sand';
  speakerAward?: string;
  extraHighlight?: string;
  sideQuest?: string;
  note?: string;
  location?: string;
  isChampion?: boolean;
  isBirthdayWin?: boolean;
  isFinalBoss?: boolean;
}

export interface PartnerCredit {
  name: string;
  roleTag: string;
  featured?: boolean;
}

export interface ShoutoutEntry {
  id: string;
  group: 'mentors' | 'real-ones';
  names: string;
  tag?: string;
  highlight?: string;
  copy: string;
  accent?: 'lime' | 'vermilion' | 'sand' | 'cream';
}

export interface SlideConfig {
  id: string;
  label: string;
  durationMs: number;
  theme: 'vermilion' | 'cream' | 'ink' | 'lime';
}

export const PRELOAD_IMAGES = [
  '/images/paudc-hero.jpg',
  '/images/ashish.jpg',
  '/images/squad-medals.jpg',
  '/images/trio-wall.jpg',
  '/images/auditorium.jpg',
] as const;

export const SEASON_2026 = {
  debater: 'Dave',
  year: 2026,
  tagline: '8 TOURNAMENTS • 8 BREAKS • ZERO CHILL',
  signatureRole: {
    short: 'Whip',
    benchLabel: 'THE WHIP BENCH.',
    full: 'Government Whip / Opposition Whip',
    prompt: 'Where did Dave cause the most damage?',
    description:
      'No new matter. Just 7 minutes of pure weighing, surgical rebuttal, and closing the room.',
    telemetry: [
      { label: 'Extensions Defended', value: '100%', fillPercent: 100 },
      { label: 'Opponents Rattled', value: 'HIGH', fillPercent: 92 },
    ],
  },
  headlineStats: [
    {
      id: 'breaks',
      value: 8,
      padTwo: true,
      label: 'Outround Breaks',
      tag: '100% BREAK RATE',
      accent: 'lime' as const,
    },
    {
      id: 'titles',
      value: 2,
      padTwo: true,
      label: 'Championship Titles',
      tag: 'PRE-EVC + EWW VII',
      accent: 'vermilion' as const,
    },
    {
      id: 'speaker-awards',
      value: 4,
      padTwo: true,
      label: 'Top Speaker Awards',
      tag: 'PODIUM REGULAR',
      accent: 'lime' as const,
    },
  ],
  tournaments: [
    {
      id: 'ant-2026',
      name: 'African Novice Tournament 2026',
      shortName: 'African Novice Tournament',
      result: '3rd Breaking Team, 9th Best Speaker, Finalist',
      badgeText: 'FINALIST',
      badgeTone: 'lime',
      speakerAward: '9th Best Speaker',
      extraHighlight: '3rd Breaking Team',
    },
    {
      id: 'ivorian-iv',
      name: 'Ivorian IV',
      shortName: 'Ivorian IV',
      result: 'Quarterfinalist',
      badgeText: 'QUARTERFINALIST',
      badgeTone: 'sand',
    },
    {
      id: 'pre-evc-2026',
      name: 'Prof. Saudat Salah AbdulBaqi Pre-EVC 2026',
      shortName: 'Pre-EVC 2026',
      result: 'Champion',
      badgeText: 'CHAMPION',
      badgeTone: 'vermilion',
      note: 'Won on his birthday',
      isChampion: true,
      isBirthdayWin: true,
    },
    {
      id: 'evc-2026',
      name: 'Emirates Verbal Combat (EVC) 2026',
      shortName: 'EVC 2026',
      result: 'Semi-finalist',
      badgeText: 'SEMI-FINALIST',
      badgeTone: 'sand',
    },
    {
      id: 'anudc-2026',
      name: 'All Nigerian Universities Debate Championship (ANUDC / Nationals) 2026',
      shortName: 'ANUDC (Nationals) 2026',
      result: 'Novice Finalist & 3rd Best New Speaker',
      badgeText: 'NOVICE FINALIST',
      badgeTone: 'lime',
      speakerAward: '3rd Best New Speaker',
    },
    {
      id: 'eww-vii',
      name: 'Emirate Word War VII',
      shortName: 'Emirate Word War VII',
      result: 'Novice Champion & 3rd Best Speaker',
      badgeText: 'NOVICE CHAMPION',
      badgeTone: 'vermilion',
      speakerAward: '3rd Best Speaker',
      isChampion: true,
    },
    {
      id: 'toc-2026',
      name: 'Tournament of Champions',
      shortName: 'Tournament of Champions',
      result: 'Finalist & 3rd Best Speaker',
      badgeText: 'FINALIST',
      badgeTone: 'lime',
      speakerAward: '3rd Best Speaker',
      sideQuest: "SIDE QUEST COMPLETE: MET ASHISH KUMAR (WUDC '15 TOP SPEAKER)",
    },
    {
      id: 'paudc-2026',
      name: '18th PAUDC 2026',
      shortName: '18th PAUDC 2026',
      result: 'Quarterfinalist',
      badgeText: 'QUARTERFINALIST',
      badgeTone: 'lime',
      location: 'ABUJA',
      isFinalBoss: true,
    },
  ] satisfies TournamentRecord[],
  circuitRunOrder: [
    'eww-vii',
    'anudc-2026',
    'toc-2026',
    'ant-2026',
    'evc-2026',
    'ivorian-iv',
  ] as const,
  partners: {
    coSpeakers: [
      { name: 'Peace Atere', roleTag: 'CO-SPEAKER' },
      { name: 'David Adeniyi', roleTag: 'CO-SPEAKER' },
      { name: 'Solomon Iheci', roleTag: 'CO-SPEAKER' },
    ] satisfies PartnerCredit[],
    featured: {
      name: 'Sanni Hadiza',
      roleTag: 'MOST IMPORTANTLY',
      featured: true,
    } satisfies PartnerCredit,
  },
  shoutouts: [
    {
      id: 'victor-alex',
      group: 'mentors',
      names: 'Victor & Alex',
      highlight: 'PAUDC Champions.',
      copy: 'Still not over them shouting out Hadiza and me during their finals speech.',
      accent: 'lime',
    },
    {
      id: 'alex-muideen',
      group: 'mentors',
      names: 'Alex & Muideen',
      copy: 'Taught us last session and always had my back.',
      accent: 'vermilion',
    },
    {
      id: 'ganiyat',
      group: 'mentors',
      names: 'Ganiyat',
      copy: 'Amazing all through. Nationals & Word War finalist, and the reason I know how to frame experientially.',
      accent: 'lime',
    },
    {
      id: 'farhan',
      group: 'mentors',
      names: 'Farhan',
      copy: 'Constantly supported all through TOC, Word War, and PAUDC.',
      accent: 'vermilion',
    },
    {
      id: 'tshii',
      group: 'mentors',
      names: 'Tshii',
      copy: 'Taught Hadiza and me how to be crazy thinkers.',
      accent: 'lime',
    },
    {
      id: 'derayo',
      group: 'mentors',
      names: 'Derayo',
      copy: 'Top Judge at TOC. Real ones know.',
      accent: 'vermilion',
    },
    {
      id: 'mitchell',
      group: 'real-ones',
      names: 'Mitchell',
      copy: 'Low-key my favourite person.',
      accent: 'lime',
    },
    {
      id: 'ray',
      group: 'real-ones',
      names: 'Ray',
      copy: 'Got surprisingly close and turned out to be amazing.',
      accent: 'cream',
    },
    {
      id: 'hassana',
      group: 'real-ones',
      names: 'Hassana',
      copy: 'Always around to cheer me on; grew really fond of you.',
      accent: 'sand',
    },
    {
      id: 'tinuola',
      group: 'real-ones',
      names: 'Tinuola',
      copy: 'Who is very fond of me.',
      accent: 'cream',
    },
    {
      id: 'haleem-starlight',
      group: 'real-ones',
      names: 'Haleem & Starlight',
      copy: 'Always solid.',
      accent: 'cream',
    },
    {
      id: 'peace-eniola',
      group: 'real-ones',
      names: 'Peace & Eniola',
      copy: 'Big love.',
      accent: 'sand',
    },
  ] satisfies ShoutoutEntry[],
  judgesShoutout: {
    badge: 'TO THE JUDGES',
    copy: "Finally, shoutout to every judge who wasn't mean to us when we fumbled—and especially the ones who judged with the fear of God.",
  },
  uildcShoutout: {
    tag: 'HOME BASE',
    copy: 'BIGGEST SHOUTOUT TO UILDC — UNIVERSITY OF ILORIN DEBATE COMMUNITY. BUILT HERE.',
  },
  receipt: {
    header: 'DAVE // 2026 CIRCUIT LOG',
    serial: 'BP-2026-WHIP-0808',
    clubLine: 'CLUB // UILDC',
    items: [
      { label: 'TITLES', value: '2x Champion' },
      { label: 'OUTROUNDS', value: '8x Breaker' },
      { label: 'SPEAKER TABS', value: '4x Speaker Awards' },
      { label: 'CONTINENTAL', value: 'PAUDC QF (Abuja)' },
      { label: 'SIGNATURE ROLE', value: 'Whip' },
    ],
  },
} as const;

export const SLIDES: SlideConfig[] = [
  { id: 'cover', label: 'COVER', durationMs: 6500, theme: 'vermilion' },
  { id: 'numbers', label: 'NUMBERS', durationMs: 7000, theme: 'cream' },
  { id: 'whip', label: 'WHIP ERA', durationMs: 9000, theme: 'ink' },
  { id: 'birthday', label: 'BIRTHDAY WIN', durationMs: 7500, theme: 'vermilion' },
  { id: 'run', label: '2026 RUN', durationMs: 8500, theme: 'cream' },
  { id: 'paudc', label: 'FINAL BOSS', durationMs: 7500, theme: 'ink' },
  { id: 'partners', label: 'CO-SPEAKERS', durationMs: 8000, theme: 'lime' },
  { id: 'shoutouts-mentors', label: 'SHOUTOUTS PT. 1', durationMs: 7500, theme: 'ink' },
  { id: 'shoutouts-real-ones', label: 'SHOUTOUTS PT. 2', durationMs: 7500, theme: 'cream' },
  { id: 'receipt', label: 'RECEIPT', durationMs: 12000, theme: 'cream' },
];

export function getShoutoutsByGroup(group: ShoutoutEntry['group']): ShoutoutEntry[] {
  return SEASON_2026.shoutouts.filter((entry) => entry.group === group);
}

export function getCircuitRunTournaments(): TournamentRecord[] {
  return SEASON_2026.circuitRunOrder.map((id) => {
    const found = SEASON_2026.tournaments.find((t) => t.id === id);
    if (!found) {
      throw new Error(`Missing tournament record: ${id}`);
    }
    return found;
  });
}

export function getAllPartnerNames(): string[] {
  return [
    ...SEASON_2026.partners.coSpeakers.map((p) => p.name),
    SEASON_2026.partners.featured.name,
  ];
}
