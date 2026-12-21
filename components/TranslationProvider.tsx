"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { usePathname } from "next/navigation";
import { ZH_DICTIONARY } from "@/lib/zh-dictionary";
import { AR_DICTIONARY } from "@/lib/ar-dictionary";
import { VI_DICTIONARY } from "@/lib/vi-dictionary";

export type SiteLanguage = "en" | "cn" | "ar" | "vi";
type TranslatedLanguage = Exclude<SiteLanguage, "en">;

interface TranslationContextValue {
  lang: SiteLanguage;
  setLang: (lang: SiteLanguage) => void;
  isTranslating: boolean;
}

const TranslationContext = createContext<TranslationContextValue>({
  lang: "en",
  setLang: () => {},
  isTranslating: false,
});

export function useLanguage() {
  return useContext(TranslationContext);
}

const STORAGE_LANG_KEY = "sc_lang";
const STORAGE_CACHE_KEYS: Record<TranslatedLanguage, string> = {
  cn: "sc_zh_cache_v2",
  ar: "sc_ar_cache_v3",
  vi: "sc_vi_cache_v1",
};
const DICTIONARIES: Record<TranslatedLanguage, Record<string, string>> = {
  cn: ZH_DICTIONARY,
  ar: AR_DICTIONARY,
  vi: VI_DICTIONARY,
};
const API_TARGETS: Record<TranslatedLanguage, string> = {
  cn: "zh-CN",
  ar: "ar",
  vi: "vi",
};
const HTML_LANGS: Record<TranslatedLanguage, string> = {
  cn: "zh-CN",
  ar: "ar",
  vi: "vi",
};

const SKIP_TAGS = new Set([
  "SCRIPT",
  "STYLE",
  "NOSCRIPT",
  "CODE",
  "PRE",
  "SVG",
  "TEXTAREA",
  "INPUT",
]);

function shouldSkipElement(el: Element | null): boolean {
  let curr: Element | null = el;
  while (curr) {
    if (
      SKIP_TAGS.has(curr.tagName) ||
      curr.classList.contains("notranslate") ||
      curr.getAttribute("translate") === "no"
    ) {
      return true;
    }
    curr = curr.parentElement;
  }
  return false;
}

function isTranslatableText(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length < 2) return false;
  // Skip pure numbers, punctuation, symbols, URLs, or emails
  if (/^[\d\s.,:%+\-/$€£¥@#&*()[\]{}|\\/<>="'`~!?·•→←↑↓]+$/.test(trimmed)) {
    return false;
  }
  if (/^https?:\/\//i.test(trimmed)) return false;
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return false;
  // Must contain at least one Latin letter
  if (!/[a-zA-Z]/.test(trimmed)) return false;
  return true;
}

function preserveWhitespace(original: string, translated: string): string {
  const leading = original.match(/^\s*/)?.[0] ?? "";
  const trailing = original.match(/\s*$/)?.[0] ?? "";
  return `${leading}${translated}${trailing}`;
}

export default function TranslationProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [lang, setLangState] = useState<SiteLanguage>("en");
  const [isTranslating, setIsTranslating] = useState(false);

  const originalTextMap = useRef<WeakMap<Text, string>>(new WeakMap());
  const originalAttrMap = useRef<
    WeakMap<Element, { placeholder?: string; title?: string }>
  >(new WeakMap());
  const clientCaches = useRef<Record<TranslatedLanguage, Record<string, string>>>({
    cn: {},
    ar: {},
    vi: {},
  });
  const isApplyingRef = useRef(false);
  const isFetchingRef = useRef(false);
  const queuedPassRef = useRef(false);
  const langRef = useRef<SiteLanguage>("en");
  const debounceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const translateFnRef = useRef<((targetLang: TranslatedLanguage) => Promise<void>) | null>(null);

  // Hydrate saved language & translation caches
  useEffect(() => {
    try {
      (["cn", "ar", "vi"] as TranslatedLanguage[]).forEach((code) => {
        const saved = localStorage.getItem(STORAGE_CACHE_KEYS[code]);
        if (saved) {
          clientCaches.current[code] = JSON.parse(saved) as Record<
            string,
            string
          >;
        }
      });
      const savedLang = localStorage.getItem(STORAGE_LANG_KEY);
      if (savedLang === "cn" || savedLang === "ar" || savedLang === "vi") {
        langRef.current = savedLang;
        queueMicrotask(() => {
          setLangState(savedLang);
        });
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const persistCache = useCallback((targetLang: TranslatedLanguage) => {
    try {
      const entries = Object.entries(clientCaches.current[targetLang]);
      // Keep cache bounded to ~2500 entries per language
      if (entries.length > 2500) {
        clientCaches.current[targetLang] = Object.fromEntries(
          entries.slice(-2000)
        );
      }
      localStorage.setItem(
        STORAGE_CACHE_KEYS[targetLang],
        JSON.stringify(clientCaches.current[targetLang])
      );
    } catch {
      // Ignore quota errors
    }
  }, []);

  const restoreEnglish = useCallback(() => {
    if (typeof document === "undefined") return;
    isApplyingRef.current = true;
    try {
      const walker = document.createTreeWalker(
        document.body,
        NodeFilter.SHOW_TEXT
      );
      let node = walker.nextNode() as Text | null;
      while (node) {
        const orig = originalTextMap.current.get(node);
        if (orig !== undefined && node.nodeValue !== orig) {
          node.nodeValue = orig;
        }
        node = walker.nextNode() as Text | null;
      }

      const elements = document.body.querySelectorAll("[placeholder], [title]");
      elements.forEach((el) => {
        const origAttrs = originalAttrMap.current.get(el);
        if (!origAttrs) return;
        if (origAttrs.placeholder !== undefined) {
          el.setAttribute("placeholder", origAttrs.placeholder);
        }
        if (origAttrs.title !== undefined) {
          el.setAttribute("title", origAttrs.title);
        }
      });

      document.documentElement.lang = "en";
      document.documentElement.dir = "ltr";
    } finally {
      setTimeout(() => {
        isApplyingRef.current = false;
      }, 30);
    }
  }, []);

  const translateDomToLanguage = useCallback(
    async (targetLang: TranslatedLanguage) => {
      if (typeof document === "undefined" || langRef.current !== targetLang) {
        return;
      }

      if (isFetchingRef.current) {
        queuedPassRef.current = true;
        return;
      }

      document.documentElement.lang = HTML_LANGS[targetLang];
      document.documentElement.dir = targetLang === "ar" ? "rtl" : "ltr";

    const textNodes: { node: Text; orig: string; trimmed: string }[] = [];
    const attrTargets: {
      el: Element;
      attr: "placeholder" | "title";
      orig: string;
    }[] = [];

    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT
    );
    let node = walker.nextNode() as Text | null;
    while (node) {
      if (!shouldSkipElement(node.parentElement)) {
        const currentVal = node.nodeValue ?? "";
        let orig = originalTextMap.current.get(node);
        if (orig === undefined) {
          if (isTranslatableText(currentVal)) {
            originalTextMap.current.set(node, currentVal);
            orig = currentVal;
          }
        }
        if (orig !== undefined && isTranslatableText(orig)) {
          textNodes.push({ node, orig, trimmed: orig.trim() });
        }
      }
      node = walker.nextNode() as Text | null;
    }

    const attrElements = document.body.querySelectorAll(
      "input[placeholder], textarea[placeholder], [title]"
    );
    attrElements.forEach((el) => {
      if (el.classList.contains("notranslate") || el.getAttribute("translate") === "no") {
        return;
      }
      const saved = originalAttrMap.current.get(el) || {};
      const ph = el.getAttribute("placeholder");
      if (ph && (saved.placeholder !== undefined || isTranslatableText(ph))) {
        if (saved.placeholder === undefined) saved.placeholder = ph;
        attrTargets.push({ el, attr: "placeholder", orig: saved.placeholder });
      }
      const title = el.getAttribute("title");
      if (title && (saved.title !== undefined || isTranslatableText(title))) {
        if (saved.title === undefined) saved.title = title;
        attrTargets.push({ el, attr: "title", orig: saved.title });
      }
      if (saved.placeholder !== undefined || saved.title !== undefined) {
        originalAttrMap.current.set(el, saved);
      }
    });

    // Resolve from dictionary & cache first
    const missingSet = new Set<string>();
    const dict = DICTIONARIES[targetLang];
    const cache = clientCaches.current[targetLang];
    const lookup = (text: string): string | undefined =>
      dict[text] || cache[text];

    for (const item of textNodes) {
      if (!lookup(item.trimmed)) missingSet.add(item.trimmed);
    }
    for (const item of attrTargets) {
      if (!lookup(item.orig.trim())) missingSet.add(item.orig.trim());
    }

    // Apply immediately available translations first
    isApplyingRef.current = true;
    try {
      for (const item of textNodes) {
        const hit = lookup(item.trimmed);
        if (hit) {
          const next = preserveWhitespace(item.orig, hit);
          if (item.node.nodeValue !== next) {
            item.node.nodeValue = next;
          }
        }
      }
      for (const item of attrTargets) {
        const hit = lookup(item.orig.trim());
        if (hit && item.el.getAttribute(item.attr) !== hit) {
          item.el.setAttribute(item.attr, hit);
        }
      }
    } finally {
      isApplyingRef.current = false;
    }

    // Fetch missing strings via /api/translate in chunks of 80
    const missing = Array.from(missingSet);
    if (missing.length === 0) return;

    isFetchingRef.current = true;
    setIsTranslating(true);
    try {
      const BATCH = 80;
      for (let i = 0; i < missing.length; i += BATCH) {
        if (langRef.current !== targetLang) break;
        const chunk = missing.slice(i, i + BATCH);
        const res = await fetch("/api/translate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            texts: chunk,
            target: API_TARGETS[targetLang],
          }),
        });
        if (!res.ok) continue;
        const data = (await res.json()) as {
          translations?: Record<string, string>;
        };
        if (data.translations) {
          for (const [k, v] of Object.entries(data.translations)) {
            if (v && v !== k) {
              clientCaches.current[targetLang][k] = v;
            }
          }
        }
      }
      persistCache(targetLang);

      if (langRef.current === targetLang) {
        isApplyingRef.current = true;
        try {
          for (const item of textNodes) {
            const hit = lookup(item.trimmed);
            if (hit) {
              const next = preserveWhitespace(item.orig, hit);
              if (item.node.nodeValue !== next) {
                item.node.nodeValue = next;
              }
            }
          }
          for (const item of attrTargets) {
            const hit = lookup(item.orig.trim());
            if (hit && item.el.getAttribute(item.attr) !== hit) {
              item.el.setAttribute(item.attr, hit);
            }
          }
        } finally {
          setTimeout(() => {
            isApplyingRef.current = false;
          }, 30);
        }
      }
    } catch {
      // Fail gracefully without breaking UI
    } finally {
      isFetchingRef.current = false;
      setIsTranslating(false);
      if (queuedPassRef.current && langRef.current === targetLang) {
        queuedPassRef.current = false;
        setTimeout(() => {
          if (langRef.current === targetLang) {
            void translateFnRef.current?.(targetLang);
          }
        }, 50);
      } else {
        queuedPassRef.current = false;
      }
    }
  }, [persistCache]);

  useEffect(() => {
    translateFnRef.current = translateDomToLanguage;
  }, [translateDomToLanguage]);

  const setLang = useCallback(
    (nextLang: SiteLanguage) => {
      langRef.current = nextLang;
      setLangState(nextLang);
      try {
        localStorage.setItem(STORAGE_LANG_KEY, nextLang);
      } catch {
        // Ignore storage errors
      }
      if (nextLang === "en") {
        restoreEnglish();
      } else {
        void translateDomToLanguage(nextLang);
      }
    },
    [restoreEnglish, translateDomToLanguage]
  );

  // Re-run translation on route navigation or when lang switches
  useEffect(() => {
    if (lang !== "en") {
      const activeLang = lang;
      const timer = setTimeout(() => {
        void translateDomToLanguage(activeLang);
      }, 60);
      return () => clearTimeout(timer);
    } else {
      document.documentElement.lang = "en";
      document.documentElement.dir = "ltr";
    }
  }, [lang, pathname, translateDomToLanguage]);

  // Watch dynamic DOM updates (tabs, dropdowns, modals, accordions) while translated
  useEffect(() => {
    if (lang === "en" || typeof MutationObserver === "undefined") return;

    const observer = new MutationObserver(() => {
      if (isApplyingRef.current || langRef.current === "en") return;
      const activeLang = langRef.current;
      if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = setTimeout(() => {
        void translateDomToLanguage(activeLang);
      }, 120);
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      observer.disconnect();
      if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    };
  }, [lang, translateDomToLanguage]);

  return (
    <TranslationContext.Provider value={{ lang, setLang, isTranslating }}>
      {children}
    </TranslationContext.Provider>
  );
}
