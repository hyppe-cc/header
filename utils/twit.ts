/**
 * fakeTweetGenerator.ts
 * Utility to generate realistic fake tweet data
 * Usage: generateFakeTweets(10) → Tweet[]
 */

// ─── Constants ────────────────────────────────────────────────────────────────

const FIRST_NAMES = [
  "Alex",
  "Jordan",
  "Morgan",
  "Taylor",
  "Casey",
  "Riley",
  "Avery",
  "Quinn",
  "Peyton",
  "Skyler",
  "Dakota",
  "Jamie",
  "Reese",
  "Finley",
  "Sage",
  "Blake",
  "Emery",
  "Rowan",
  "Drew",
  "Harper",
] as const;

const LAST_NAMES = [
  "Rivera",
  "Chen",
  "Patel",
  "Williams",
  "Johnson",
  "Kim",
  "Martinez",
  "Thompson",
  "Davis",
  "Garcia",
  "Wilson",
  "Anderson",
  "Taylor",
  "Moore",
  "Jackson",
  "White",
  "Harris",
  "Clark",
  "Lewis",
  "Robinson",
] as const;

const HANDLE_SUFFIXES = [
  "dev",
  "io",
  "xyz",
  "irl",
  "real",
  "official",
  "hq",
  "labs",
  "codes",
  "builds",
  "ships",
  "42",
  "99",
  "dot",
  "wtf",
  "_",
] as const;

const TWEET_TEMPLATES = [
  "Just shipped {feature} 🚀 The {adjective} part was dealing with {problem}. Took way longer than expected but so worth it.",
  "Hot take: {opinion}. Fight me in the comments.",
  "Been using {tool} for {time} now and I can confidently say {verdict}.",
  "Nobody talks about how {observation}. It's genuinely {adjective}.",
  "Thread on why {topic} matters more than you think 🧵 (1/{count})",
  "The {thing} scene in {city} is absolutely thriving right now. Something special is happening.",
  "Reminder that {reminder}. That's it. That's the tweet.",
  "Unpopular opinion: {tool} is actually {adjective} and the hate is {reaction}.",
  "3 years ago I {past_action}. Today I {present_state}. Keep going.",
  "If you're not {action} in {year}, what are you even doing?",
  "Current status: {status} ☕",
  "Me: I'll just {small_task}\nAlso me 4 hours later: {unexpected_outcome}",
  "The best {category} advice I ever got: {advice}",
  "Just realized {realization}. Mind blown 🤯",
  "Why does {thing} still work this way in {year}? Genuinely asking.",
] as const;

type FillKey =
  | "feature"
  | "adjective"
  | "problem"
  | "opinion"
  | "tool"
  | "time"
  | "verdict"
  | "observation"
  | "topic"
  | "count"
  | "thing"
  | "city"
  | "reminder"
  | "reaction"
  | "past_action"
  | "present_state"
  | "action"
  | "year"
  | "status"
  | "small_task"
  | "unexpected_outcome"
  | "category"
  | "advice"
  | "realization";

const FILL_VALUES: Record<FillKey, readonly string[]> = {
  feature: [
    "dark mode",
    "the new API",
    "v2.0",
    "auth system",
    "search",
    "offline mode",
  ],
  adjective: [
    "hardest",
    "wildest",
    "funniest",
    "most annoying",
    "best",
    "strangest",
    "most satisfying",
  ],
  problem: [
    "race conditions",
    "CSS specificity",
    "time zones",
    "caching",
    "state management",
    "hydration",
  ],
  opinion: [
    "tabs > spaces",
    "TypeScript is overrated",
    "dark mode is a personality",
    "monorepos are a trap",
    "REST is still fine",
  ],
  tool: [
    "Neovim",
    "Bun",
    "Cursor",
    "Figma",
    "Notion",
    "Linear",
    "Obsidian",
    "Zed",
  ],
  time: ["6 months", "2 weeks", "a year", "3 months", "30 days"],
  verdict: [
    "I'm never going back",
    "it's complicated",
    "the hype is real",
    "the docs need work",
    "it just works",
  ],
  observation: [
    "nobody actually reads the docs",
    "burnout is cumulative",
    "naming things is the hardest problem",
    "most bugs are communication bugs",
  ],
  topic: ["sleep", "compounding habits", "async work", "walking", "boredom"],
  count: ["12", "8", "5", "15", "20"],
  thing: ["indie hacker", "design", "startup", "coffee", "podcast", "tech"],
  city: ["Austin", "Lisbon", "Berlin", "Tokyo", "NYC", "Buenos Aires", "Bali"],
  reminder: [
    "you don't need permission to start",
    "shipping is better than perfect",
    "rest is productive",
    "comparison is the thief of joy",
  ],
  reaction: [
    "unwarranted",
    "hilarious",
    "misguided",
    "based",
    "understandable",
  ],
  past_action: [
    "dropped out",
    "quit my job",
    "started my first project",
    "cold emailed 100 people",
    "launched and got 0 users",
  ],
  present_state: [
    "run a profitable business",
    "work on my own terms",
    "help thousands of people",
    "wake up excited every day",
  ],
  action: [
    "building in public",
    "shipping weekly",
    "using AI tools",
    "working async",
  ],
  year: ["2024", "2025", "2026"],
  status: [
    "debugging a bug that doesn't exist",
    "in flow state",
    "waiting for CI",
    "reading someone else's code",
    "writing tests",
  ],
  small_task: [
    "fix this one bug",
    "refactor this one file",
    "add one feature",
    "update the README",
  ],
  unexpected_outcome: [
    "rebuilt the whole thing from scratch",
    "discovered 3 deeper issues",
    "rewrote it in Rust",
    "opened 12 new tabs",
  ],
  category: ["career", "creative", "technical", "life", "startup"],
  advice: [
    "ship ugly",
    "talk to users",
    "write more",
    "say no more often",
    "rest before you're tired",
  ],
  realization: [
    "I've been doing this wrong for years",
    "the answer was in the docs the whole time",
    "I actually love my job",
    "I haven't touched grass in days",
  ],
};

const HASHTAG_POOL = [
  "#buildinpublic",
  "#devlife",
  "#webdev",
  "#startups",
  "#indiehacker",
  "#typescript",
  "#react",
  "#oss",
  "#shipping",
  "#design",
  "#productivity",
  "#remotework",
  "#ai",
  "#coding",
  "#ux",
  "#saas",
  "#founder",
  "#javascript",
  "#learning",
  "#tech",
] as const;

const AVATAR_STYLES = [
  "adventurer",
  "avataaars",
  "bottts",
  "croodles",
  "fun-emoji",
  "lorelei",
  "micah",
  "miniavs",
  "open-peeps",
  "personas",
] as const;

type AvatarStyle = (typeof AVATAR_STYLES)[number];
type Platform =
  | "Twitter for iPhone"
  | "Twitter for Android"
  | "Twitter Web App"
  | "TweetDeck";

// ─── Public Types ─────────────────────────────────────────────────────────────

export type MediaType = "image" | "gif";

export interface TweetMedia {
  type: MediaType;
  url: string;
  width: number;
  height: number;
  alt: string;
}

export interface TweetTimestamp {
  /** Full ISO-8601 date string */
  iso: string;
  /** Human-friendly relative label: "just now", "4m", "2h", "3d" */
  relative: string;
  /** Formatted date: "Apr 2" */
  formatted: string;
}

export interface TweetUser {
  id: string;
  displayName: string;
  /** Always prefixed with @ */
  handle: string;
  avatarUrl: string;
  isVerified: boolean;
  followerCount: number;
  /** Pre-formatted: "12.3K", "1.2M", etc. */
  followerCountFormatted: string;
  bio: string;
}

export interface TweetContent {
  text: string;
  hashtags: string[];
  media: TweetMedia | null;
}

export interface TweetEngagement {
  likes: number;
  likesFormatted: string;
  retweets: number;
  retweetsFormatted: string;
  replies: number;
  repliesFormatted: string;
  views: number;
  viewsFormatted: string;
  bookmarks: number;
  bookmarksFormatted: string;
}

export interface TweetMeta {
  timestamp: TweetTimestamp;
  platform: Platform;
  isReply: boolean;
  /** Present only when isReply is true */
  replyTo: string | null;
  isPinned: boolean;
  isThread: boolean;
}

export interface Tweet {
  id: string;
  user: TweetUser;
  content: TweetContent;
  engagement: TweetEngagement;
  meta: TweetMeta;
}

export interface GeneratorOptions {
  /** Allow tweets to contain images/GIFs (default: true) */
  withMedia?: boolean;
  /** Allow some users to have verified badges (default: true) */
  withVerified?: boolean;
  /** Allow tweets to be replies to other users (default: true) */
  withReplies?: boolean;
}

// ─── Internal Types ───────────────────────────────────────────────────────────

type HandleStrategy = () => string;

// ─── Helpers ──────────────────────────────────────────────────────────────────

function randomItem<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function formatCount(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return String(n);
}

function generateHandle(firstName: string, lastName: string): string {
  const strategies: HandleStrategy[] = [
    () => `${firstName.toLowerCase()}${lastName.toLowerCase()}`,
    () => `${firstName.toLowerCase()}_${lastName.toLowerCase()}`,
    () => `${firstName.toLowerCase()}${randomItem(HANDLE_SUFFIXES)}`,
    () => `the${firstName.toLowerCase()}`,
    () => `${lastName.toLowerCase()}${randomInt(10, 999)}`,
    () => `${firstName.toLowerCase()}${lastName[0].toLowerCase()}`,
  ];
  return randomItem(strategies)();
}

function generateTweetText(): string {
  const template = randomItem(TWEET_TEMPLATES);
  return template.replace(/\{(\w+)\}/g, (_, key: string) => {
    const pool = FILL_VALUES[key as FillKey];
    return pool ? randomItem(pool) : `[${key}]`;
  });
}

function generateHashtags(count: number): string[] {
  if (count === 0) return [];
  return [...HASHTAG_POOL].sort(() => Math.random() - 0.5).slice(0, count);
}

function generateTimestamp(maxHoursAgo = 72): TweetTimestamp {
  const now = new Date();
  const date = new Date(
    now.getTime() - Math.random() * maxHoursAgo * 3_600_000,
  );

  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60_000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  let relative: string;
  if (diffMins < 1) relative = "just now";
  else if (diffMins < 60) relative = `${diffMins}m`;
  else if (diffHours < 24) relative = `${diffHours}h`;
  else relative = `${diffDays}d`;

  return {
    iso: date.toISOString(),
    relative,
    formatted: date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    }),
  };
}

function generateMedia(): TweetMedia | null {
  if (Math.random() >= 0.25) return null;

  const type: MediaType = Math.random() < 0.15 ? "gif" : "image";
  const topics = [
    "nature",
    "city",
    "abstract",
    "code",
    "workspace",
    "coffee",
  ] as const;
  const topic = randomItem(topics);
  const widths = [1200, 1080, 900] as const;
  const heights = [675, 720, 600] as const;
  const w = randomItem(widths);
  const h = randomItem(heights);

  return {
    type,
    url: `https://picsum.photos/seed/${Math.random().toString(36).slice(2)}/${w}/${h}`,
    width: w,
    height: h,
    alt: `${topic} photo`,
  };
}

// ─── Core Generator ───────────────────────────────────────────────────────────

function generateFakeTweet(
  seed: number,
  options: Required<GeneratorOptions>,
): Tweet {
  const { withMedia, withVerified, withReplies } = options;

  const firstName = randomItem(FIRST_NAMES);
  const lastName = randomItem(LAST_NAMES);
  const handle = generateHandle(firstName, lastName);

  const followerCount = randomInt(120, 980_000);
  const isVerified = withVerified && Math.random() < 0.3;
  const isReply = withReplies && Math.random() < 0.2;

  const avatarStyle: AvatarStyle = randomItem(AVATAR_STYLES);
  const avatarSeed = `${handle}${seed}`;

  const hashtagCount = Math.random() < 0.4 ? randomInt(1, 3) : 0;
  const hashtags = generateHashtags(hashtagCount);
  const rawText = generateTweetText();
  const fullText = hashtags.length
    ? `${rawText}\n\n${hashtags.join(" ")}`
    : rawText;

  const platforms: readonly Platform[] = [
    "Twitter for iPhone",
    "Twitter for Android",
    "Twitter Web App",
    "TweetDeck",
  ];

  const likesRaw = randomInt(0, 48_000);
  const retweetsRaw = randomInt(0, 12_000);
  const repliesRaw = randomInt(0, 3_200);
  const viewsRaw = randomInt(500, 2_400_000);
  const bookmarksRaw = randomInt(0, 8_000);

  return {
    id: `tweet_${Date.now()}_${seed}_${Math.random().toString(36).slice(2)}`,

    user: {
      id: `user_${handle}`,
      displayName: `${firstName} ${lastName}`,
      handle: `@${handle}`,
      avatarUrl: `https://api.dicebear.com/9.x/${avatarStyle}/svg?seed=${avatarSeed}`,
      isVerified,
      followerCount,
      followerCountFormatted: formatCount(followerCount),
      bio: [
        randomItem(["Building", "Shipping", "Designing", "Writing about"]),
        "things |",
        randomItem(["prev", "@"]),
        randomItem(["Google", "Meta", "YC", "Stripe", "indie"]),
        "|",
        randomItem(["he/him", "she/her", "they/them"]),
      ].join(" "),
    },

    content: {
      text: fullText,
      hashtags,
      media: withMedia ? generateMedia() : null,
    },

    engagement: {
      likes: likesRaw,
      likesFormatted: formatCount(likesRaw),
      retweets: retweetsRaw,
      retweetsFormatted: formatCount(retweetsRaw),
      replies: repliesRaw,
      repliesFormatted: formatCount(repliesRaw),
      views: viewsRaw,
      viewsFormatted: formatCount(viewsRaw),
      bookmarks: bookmarksRaw,
      bookmarksFormatted: formatCount(bookmarksRaw),
    },

    meta: {
      timestamp: generateTimestamp(),
      platform: randomItem(platforms),
      isReply,
      replyTo: isReply
        ? `@${generateHandle(randomItem(FIRST_NAMES), randomItem(LAST_NAMES))}`
        : null,
      isPinned: Math.random() < 0.05,
      isThread: Math.random() < 0.15,
    },
  };
}

// ─── Public API ───────────────────────────────────────────────────────────────

/**
 * Generates an array of fully-typed fake tweet objects.
 *
 * @param count   Number of tweets to generate (default: 10)
 * @param options Fine-tune which features are included
 * @returns       `Tweet[]`
 *
 * @example
 * const tweets = generateFakeTweets(5);
 * const noMedia = generateFakeTweets(20, { withMedia: false });
 */
export function generateFakeTweets(
  count = 10,
  options: GeneratorOptions = {},
): Tweet[] {
  const resolved: Required<GeneratorOptions> = {
    withMedia: options.withMedia ?? true,
    withVerified: options.withVerified ?? true,
    withReplies: options.withReplies ?? true,
  };

  return Array.from({ length: count }, (_, i) =>
    generateFakeTweet(i, resolved),
  );
}

export default generateFakeTweets;
