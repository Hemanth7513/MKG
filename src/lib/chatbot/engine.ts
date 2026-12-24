import {
  CHAT_FALLBACK,
  CHAT_INTENTS,
  CHAT_UNSUPPORTED_LANG,
  type ChatAction,
  type ChatIntentId,
} from "./knowledge";

export interface BotReply {
  text: string;
  intentId: ChatIntentId | "unsupported" | "fallback";
  actions?: readonly ChatAction[];
}

/** Reject any non-Latin scripts cleanly since the assistant is English-only. */
const NON_LATIN_SCRIPT_RE =
  /[\u0900-\u097F\u0980-\u09FF\u0A00-\u0A7F\u0A80-\u0AFF\u0B00-\u0B7F\u0B80-\u0BFF\u0C00-\u0C7F\u0C80-\u0CFF\u0D00-\u0D7F\u0600-\u06FF\u0400-\u04FF\u3040-\u30FF\u4E00-\u9FFF\uAC00-\uD7AF]/;

function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFC")
    .replace(/[^a-z0-9\s'-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tokenize(normalized: string): string[] {
  if (!normalized) return [];
  return normalized
    .split(/\s+/)
    .map((t) => t.replace(/^['-]+|['-]+$/g, ""))
    .filter(Boolean);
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
  if (token === target) return true;
  if (target.length < 5 || token.length < 4) return false;
  if (Math.abs(token.length - target.length) > 2) return false;
  const dist = levenshtein(token, target);
  if (target.length >= 8) return dist <= 2;
  if (target.length >= 6 && token[0] === target[0]) return dist <= 2;
  return dist <= 1;
}

function containsPhrase(normalizedInput: string, phrase: string): boolean {
  const normPhrase = normalizeText(phrase);
  if (!normPhrase) return false;
  const escaped = normPhrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(`(?:^|\\s)${escaped}(?:$|\\s)`);
  return re.test(normalizedInput);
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
  lastIntent?: ChatIntentId | null
): BotReply {
  if (NON_LATIN_SCRIPT_RE.test(input)) {
    return {
      text: CHAT_UNSUPPORTED_LANG,
      intentId: "unsupported",
    };
  }

  const normalized = normalizeText(input);
  const tokens = tokenize(normalized);

  if (
    lastIntent &&
    lastIntent !== "greeting" &&
    lastIntent !== "thanks" &&
    lastIntent !== "bye" &&
    (FOLLOWUP_PHRASES.some((p) => containsPhrase(normalized, p)) ||
      (tokens.length === 1 && (tokens[0] === "more" || tokens[0] === "details")))
  ) {
    const prev = CHAT_INTENTS.find((intent) => intent.id === lastIntent);
    if (prev) {
      return {
        text: prev.answer,
        intentId: prev.id,
        actions: prev.actions,
      };
    }
  }

  let bestIntent: (typeof CHAT_INTENTS)[number] | null = null;
  let bestScore = 0;

  for (const intent of CHAT_INTENTS) {
    let score = 0;

    for (const phrase of intent.phrases) {
      if (containsPhrase(normalized, phrase)) {
        score += 18;
      }
    }

    for (const token of tokens) {
      if (intent.tokens.includes(token)) {
        const isGenericModifier =
          token === "wholesale" && tokens.length > 1 && intent.id === "wholesale";
        score += isGenericModifier ? 3 : 8;
        continue;
      }
      if (intent.tokens.some((target) => isFuzzyMatch(token, target))) {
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
      text: bestIntent.answer,
      intentId: bestIntent.id,
      actions: bestIntent.actions,
    };
  }

  return {
    text: CHAT_FALLBACK.text,
    intentId: "fallback",
    actions: CHAT_FALLBACK.actions,
  };
}
