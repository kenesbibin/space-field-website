import { NextResponse } from "next/server";

const SERVER_CACHE = new Map<string, string>();
const SEPARATOR = "\n9988776655\n";

function normalizeTerms(text: string, target: string): string {
  if (target === "ar") {
    return text
      .replace(/التقاط الفضاء/g, "SpaceCapture")
      .replace(/سبيس كابتشر/g, "SpaceCapture")
      .replace(/منظمة العفو الدولية/g, "AI")
      .replace(/VeritasGraph\s*خرقة/gi, "VeritasGraph RAG");
  }
  if (target === "vi") {
    return text
      .replace(/Chụp không gian/gi, "SpaceCapture")
      .replace(/Thu thập không gian/gi, "SpaceCapture")
      .replace(/VeritasGraph\s*giẻ rách/gi, "VeritasGraph RAG");
  }
  return text
    .replace(/太空捕捉/g, "SpaceCapture")
    .replace(/Veritas[Gg]raph\s*抹布/g, "VeritasGraph RAG")
    .replace(/字段捕获/g, "现场采集");
}

async function callGoogleGtx(joined: string, target: string): Promise<string> {
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${encodeURIComponent(
    target
  )}&dt=t`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
      "User-Agent": "Mozilla/5.0",
    },
    body: new URLSearchParams({ q: joined }).toString(),
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`GTX returned ${res.status}`);
  }
  const data = (await res.json()) as Array<Array<[string, string]>>;
  return (data?.[0] ?? []).map((segment) => segment?.[0] ?? "").join("");
}

async function callClients5(joined: string, target: string): Promise<string> {
  const url = `https://clients5.google.com/translate_a/t?client=dict-chrome-ex&sl=en&tl=${encodeURIComponent(
    target
  )}`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
      "User-Agent": "Mozilla/5.0",
    },
    body: new URLSearchParams({ q: joined }).toString(),
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`Clients5 returned ${res.status}`);
  }
  const data = (await res.json()) as unknown;
  if (Array.isArray(data)) {
    const first = data[0];
    if (typeof first === "string") return first;
    if (Array.isArray(first) && typeof first[0] === "string") return first[0];
  }
  throw new Error("Unexpected Clients5 format");
}

async function translateJoinedWithFallback(
  joined: string,
  target: string
): Promise<string> {
  try {
    return await callGoogleGtx(joined, target);
  } catch {
    return await callClients5(joined, target);
  }
}

async function translateBatch(texts: string[], target: string): Promise<string[]> {
  if (texts.length === 0) return [];

  const joined = texts.join(SEPARATOR);
  let fullTranslated = "";
  try {
    fullTranslated = await translateJoinedWithFallback(joined, target);
  } catch {
    return texts;
  }

  const split = fullTranslated.split(/\s*9988776655\s*/);
  if (split.length === texts.length) {
    return split.map((s, i) => {
      if (texts[i].trim() === "AI") return "AI";
      return normalizeTerms(s.trim() || texts[i], target);
    });
  }

  // Fallback: translate individually using dual-provider fallback
  const individualResults: string[] = [];
  for (const text of texts) {
    if (text.trim() === "AI") {
      individualResults.push("AI");
      continue;
    }
    try {
      const out = (await translateJoinedWithFallback(text, target)).trim();
      individualResults.push(out ? normalizeTerms(out, target) : text);
    } catch {
      individualResults.push(text);
    }
  }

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

    // Batch in groups of 25 for fast, reliable translation
    const CHUNK_SIZE = 25;
    for (let i = 0; i < toFetch.length; i += CHUNK_SIZE) {
      const chunk = toFetch.slice(i, i + CHUNK_SIZE);
      try {
        const translatedChunk = await translateBatch(chunk, target);
        chunk.forEach((orig, idx) => {
          const translated = translatedChunk[idx] || orig;
          translations[orig] = translated;
          if (translated !== orig) {
            SERVER_CACHE.set(`${target}:${orig}`, translated);
          }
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
