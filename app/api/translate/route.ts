import { NextResponse } from "next/server";

const SERVER_CACHE = new Map<string, string>();
const SEPARATOR = "\n[[[SC_SEP_99]]]\n";

function normalizeZhTerms(text: string): string {
  return text
    .replace(/太空捕捉/g, "SpaceCapture")
    .replace(/Veritas[Gg]raph\s*抹布/g, "VeritasGraph RAG")
    .replace(/字段捕获/g, "现场采集");
}

async function translateBatch(texts: string[], target: string): Promise<string[]> {
  if (texts.length === 0) return [];

  const joined = texts.join(SEPARATOR);
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${encodeURIComponent(
    target
  )}&dt=t&q=${encodeURIComponent(joined)}`;

  const res = await fetch(url, {
    method: "GET",
    headers: {
      "User-Agent": "Mozilla/5.0",
    },
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`Translation upstream returned ${res.status}`);
  }

  const data = (await res.json()) as Array<Array<[string, string]>>;
  const fullTranslated = (data?.[0] ?? [])
    .map((segment) => segment?.[0] ?? "")
    .join("");

  const split = fullTranslated.split(/\s*\[\[\[SC_SEP_99\]\]\]\s*/);
  if (split.length === texts.length) {
    return split.map((s, i) => normalizeZhTerms(s.trim() || texts[i]));
  }

  // Fallback: translate individually if delimiter split count differs
  const individualResults = await Promise.all(
    texts.map(async (text) => {
      try {
        const singleUrl = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${encodeURIComponent(
          target
        )}&dt=t&q=${encodeURIComponent(text)}`;
        const r = await fetch(singleUrl, { cache: "no-store" });
        if (!r.ok) return text;
        const d = (await r.json()) as Array<Array<[string, string]>>;
        const out = (d?.[0] ?? []).map((seg) => seg?.[0] ?? "").join("").trim();
        return out ? normalizeZhTerms(out) : text;
      } catch {
        return text;
      }
    })
  );

  return individualResults;
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      texts?: unknown;
      target?: string;
    };

    if (!Array.isArray(body.texts)) {
      return NextResponse.json({ translations: {} }, { status: 400 });
    }

    const target = body.target || "zh-CN";
    const uniqueTexts = Array.from(
      new Set(
        body.texts.filter(
          (t): t is string => typeof t === "string" && t.trim().length > 0
        )
      )
    ).slice(0, 120);

    const translations: Record<string, string> = {};
    const toFetch: string[] = [];

    for (const t of uniqueTexts) {
      const cacheKey = `${target}:${t}`;
      const cached = SERVER_CACHE.get(cacheKey);
      if (cached) {
        translations[t] = cached;
      } else {
        toFetch.push(t);
      }
    }

    // Batch in groups of 20 so query URL stays well within limits
    const CHUNK_SIZE = 20;
    for (let i = 0; i < toFetch.length; i += CHUNK_SIZE) {
      const chunk = toFetch.slice(i, i + CHUNK_SIZE);
      try {
        const translatedChunk = await translateBatch(chunk, target);
        chunk.forEach((orig, idx) => {
          const translated = translatedChunk[idx] || orig;
          translations[orig] = translated;
          SERVER_CACHE.set(`${target}:${orig}`, translated);
        });
      } catch {
        chunk.forEach((orig) => {
          translations[orig] = orig;
        });
      }
    }

    return NextResponse.json({ translations });
  } catch {
    return NextResponse.json({ translations: {} }, { status: 500 });
  }
}
