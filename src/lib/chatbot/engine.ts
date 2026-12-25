import {
  CHAT_FALLBACK,
  CHAT_INTENTS,
  type ChatAction,
  type ChatIntentId,
  type ChatLang,
} from "./knowledge";

export interface BotReply {
  text: string;
  lang: ChatLang;
  intentId: ChatIntentId | "fallback";
  actions?: readonly ChatAction[];
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function matchesTerm(lowerText: string, term: string): boolean {
  const lowerTerm = term.toLowerCase();
  if (/[\u0900-\u097F\u0C00-\u0C7F]/.test(lowerTerm) || lowerTerm.includes(" ")) {
    return lowerText.includes(lowerTerm);
  }
  return new RegExp(`\\b${escapeRegex(lowerTerm)}\\b`, "i").test(lowerText);
}

export function detectChatLanguage(input: string, fallbackLang: ChatLang): ChatLang {
  if (/[\u0C00-\u0C7F]/.test(input)) return "te";
  if (/[\u0900-\u097F]/.test(input)) return "hi";

  const lower = input.toLowerCase();
  const teluguTranslit = [
    "ekkada", "ekada", "enti", "entha", "eppudu", "epudu", "evaru",
    "cheppandi", "chepandi", "dhara", "dharalu", "kavali", "namaskaram",
    "kurtilu", "battalu", "dhanyavadalu", "isthara", "istara",
    "unda", "unnaya", "moostaru", "terustaru", "pampistara", "yazamani",
    "garu", "undi", "andi",
  ];
  if (teluguTranslit.some((w) => matchesTerm(lower, w))) return "te";

  const hindiTranslit = [
    "kya", "hai", "kahan", "kaha", "kab", "kitna", "kitne", "baje", "batao",
    "shukriya", "dhanyavad", "bhaiya", "kapda", "kapde", "bataiye",
    "chahiye", "hoga", "milega", "namaste ji", "kaise",
  ];
  if (hindiTranslit.some((w) => matchesTerm(lower, w))) return "hi";

  return fallbackLang;
}

function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFC")
    .replace(/[\u200C\u200D]/g, "")
    .replace(/[^\p{L}\p{M}\p{N}\s'-]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (a.length === 0) return b.length;
  if (b.length === 0) return a.length;
  const prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  const curr = new Array<number>(b.length + 1);
  for (let i = 1; i <= a.length; i++) {
    curr[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(curr[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost);
    }
    for (let j = 0; j <= b.length; j++) prev[j] = curr[j];
  }
  return prev[b.length];
}

function isFuzzyMatch(token: string, target: string): boolean {
  if (/[\u0900-\u097F\u0C00-\u0C7F]/.test(target)) return false;
  if (token === target) return true;
  if (target.length < 5 || token.length < 4) return false;
  if (Math.abs(token.length - target.length) > 2) return false;
  const dist = levenshtein(token, target);
  if (target.length >= 8) return dist <= 2;
  if (target.length >= 6 && token[0] === target[0]) return dist <= 2;
  return dist <= 1;
}

const FOLLOWUP_PHRASES = [
  "more info",
  "more details",
  "tell me more",
  "and what else",
  "what about it",
];

export function resolveChatReply(
  input: string,
  preferredLang: ChatLang = "en",
  lastIntent?: ChatIntentId | null
): BotReply {
  const replyLang = detectChatLanguage(input, preferredLang);
  const normalized = normalizeText(input);
  const tokens = normalized.split(/\s+/).filter(Boolean);

  if (
    lastIntent &&
    lastIntent !== "greeting" &&
    lastIntent !== "thanks" &&
    lastIntent !== "bye" &&
    (FOLLOWUP_PHRASES.some((p) => matchesTerm(normalized, p)) ||
      (tokens.length === 1 && (tokens[0] === "more" || tokens[0] === "details")))
  ) {
    const prev = CHAT_INTENTS.find((intent) => intent.id === lastIntent);
    if (prev) {
      return {
        text: prev.answers[replyLang],
        lang: replyLang,
        intentId: prev.id,
        actions: prev.actions ? prev.actions[replyLang] : undefined,
      };
    }
  }

  let bestIntent: (typeof CHAT_INTENTS)[number] | null = null;
  let bestScore = 0;

  for (const intent of CHAT_INTENTS) {
    let score = 0;

    for (const phrase of intent.phrases) {
      if (matchesTerm(normalized, phrase)) score += 18;
    }

    for (const token of intent.tokens) {
      const lowerTok = token.toLowerCase();
      if (/[\u0900-\u097F\u0C00-\u0C7F]/.test(lowerTok)) {
        if (normalized.includes(lowerTok)) score += 10;
        continue;
      }
      if (tokens.includes(lowerTok)) {
        const isGenericModifier =
          lowerTok === "wholesale" && tokens.length > 1 && intent.id === "wholesale";
        score += isGenericModifier ? 3 : 8;
        continue;
      }
      if (tokens.some((userTok) => isFuzzyMatch(userTok, lowerTok))) {
        score += 6;
      }
    }

    if (score > bestScore) {
      bestScore = score;
      bestIntent = intent;
    }
  }

  if (bestIntent && bestScore >= 6) {
    return {
      text: bestIntent.answers[replyLang],
      lang: replyLang,
      intentId: bestIntent.id,
      actions: bestIntent.actions ? bestIntent.actions[replyLang] : undefined,
    };
  }

  return {
    text: CHAT_FALLBACK[replyLang].text,
    lang: replyLang,
    intentId: "fallback",
    actions: CHAT_FALLBACK[replyLang].actions,
  };
}
