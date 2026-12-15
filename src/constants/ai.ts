export const RECOMMENDED_MODELS = [
  "gemini-4-hydrogen",
  "gemini-3.1-flash-lite",
  "gemini-2.5-pro",
  "gemini-2.5-flash"
];

export const MODEL_LABELS: Record<string, string> = {
  "gemini-4-hydrogen": "Gemini 4 Flash (Mặc định - Thế hệ 4 mới nhất, suy luận sâu & chuẩn xác)",
  "gemini-3.1-flash-lite": "Gemini 3.1 Flash Lite (Siêu tốc)",
  "gemini-2.5-pro": "Gemini 2.5 Pro (Chuyên sâu - Dự phòng)",
  "gemini-2.5-flash": "Gemini 2.5 Flash (Ổn định - Dự phòng)"
};

export const AI_DISCLAIMER = "";

export const AI_DISCLAIMER_HEADER = "";

export const stripAiDisclaimer = (text: string): string => {
  if (!text) return "";
  const res = text
    // 1. Remove disclaimer if enclosed in HTML tags or Markdown tags with optional divider
    .replace(/(?:<div[^>]*>\s*)?(?:<(?:p|em|i|small|span)[^>]*>\s*|\*|_|>|\s)*Ứng dụng là công cụ kỹ thuật hỗ trợ tính toán[\s\S]*?do hệ thống cung cấp\.?(?:\s*<\/(?:p|em|i|small|span)>|\*|_|\s)*(?:<hr\s*\/?>|[-_—*]{3,})?/gi, (match) => {
      if (match.trim().startsWith("<div")) {
        const divTag = match.match(/<div[^>]*>/i);
        return divTag ? divTag[0] + "\n" : "";
      }
      return "";
    })
    // 2. Also remove any lingering plain text disclaimer segments
    .replace(/Ứng dụng là công cụ kỹ thuật hỗ trợ tính toán[\s\S]*?do hệ thống cung cấp\.?/gi, "")
    // 3. Remove leftover empty divider lines at the very top of content
    .replace(/^(?:\s*(?:<hr\s*\/?>|[-_—*]{3,})\s*)+/g, "")
    .trimStart();
  return res;
};

export const ensureAiDisclaimer = (text: string): string => {
  return stripAiDisclaimer(text);
};

export const GEMINI_MODEL = "gemini-4-hydrogen";
export const PRO_MODEL = "gemini-4-hydrogen";

const MODEL_MIGRATION_KEY = "user_gemini_model_v4_hydrogen_migrated";

export const getGeminiModel = () => {
  try {
    if (typeof localStorage === "undefined") return GEMINI_MODEL;

    // One-time upgrade for existing browsers so they automatically switch to Gemini 4 Flash
    const migrated = localStorage.getItem(MODEL_MIGRATION_KEY);
    if (migrated !== "1") {
      try {
        localStorage.setItem("user_gemini_model", GEMINI_MODEL);
        localStorage.setItem(MODEL_MIGRATION_KEY, "1");
      } catch (_) {}
      return GEMINI_MODEL;
    }

    let stored = localStorage.getItem("user_gemini_model");
    if (stored) {
      if (
        stored === "gemini-3.1-flash-lite-preview" ||
        stored === "gemini-lite" ||
        stored === "flash-lite"
      ) {
        stored = "gemini-3.1-flash-lite";
        try { localStorage.setItem("user_gemini_model", stored); } catch (_) {}
      } else if (!RECOMMENDED_MODELS.includes(stored)) {
        stored = GEMINI_MODEL;
        try { localStorage.setItem("user_gemini_model", stored); } catch (_) {}
      }
      if (RECOMMENDED_MODELS.includes(stored)) return stored;
    }
  } catch {
    // Silence error
  }
  return GEMINI_MODEL;
};
