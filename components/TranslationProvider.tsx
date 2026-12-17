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

export type SiteLanguage = "en" | "cn";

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
const STORAGE_CACHE_KEY = "sc_zh_cache_v2";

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
  const clientCache = useRef<Record<string, string>>({});
  const isApplyingRef = useRef(false);
  const langRef = useRef<SiteLanguage>("en");
  const debounceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Hydrate saved language & translation cache
  useEffect(() => {
    try {
      const savedCache = localStorage.getItem(STORAGE_CACHE_KEY);
      if (savedCache) {
        clientCache.current = JSON.parse(savedCache) as Record<string, string>;
      }
      const savedLang = localStorage.getItem(STORAGE_LANG_KEY);
      if (savedLang === "cn") {
        langRef.current = "cn";
        queueMicrotask(() => {
          setLangState("cn");
        });
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const persistCache = useCallback(() => {
    try {
      const entries = Object.entries(clientCache.current);
      // Keep cache bounded to ~2500 entries
      if (entries.length > 2500) {
        clientCache.current = Object.fromEntries(entries.slice(-2000));
      }
      localStorage.setItem(
        STORAGE_CACHE_KEY,
        JSON.stringify(clientCache.current)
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
    } finally {
      setTimeout(() => {
        isApplyingRef.current = false;
      }, 30);
    }
  }, []);

  const translateDomToChinese = useCallback(async () => {
    if (typeof document === "undefined" || langRef.current !== "cn") return;

    document.documentElement.lang = "zh-CN";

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
    const lookup = (text: string): string | undefined =>
      ZH_DICTIONARY[text] || clientCache.current[text];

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

    setIsTranslating(true);
    try {
      const BATCH = 80;
      for (let i = 0; i < missing.length; i += BATCH) {
        if (langRef.current !== "cn") break;
        const chunk = missing.slice(i, i + BATCH);
        const res = await fetch("/api/translate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ texts: chunk, target: "zh-CN" }),
        });
        if (!res.ok) continue;
        const data = (await res.json()) as {
          translations?: Record<string, string>;
        };
        if (data.translations) {
          Object.assign(clientCache.current, data.translations);
        }
      }
      persistCache();

      if (langRef.current === "cn") {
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
      setIsTranslating(false);
    }
  }, [persistCache]);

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
        void translateDomToChinese();
      }
    },
    [restoreEnglish, translateDomToChinese]
  );

  // Re-run translation on route navigation or when lang switches to CN
  useEffect(() => {
    if (lang === "cn") {
      const timer = setTimeout(() => {
        void translateDomToChinese();
      }, 60);
      return () => clearTimeout(timer);
    } else {
      document.documentElement.lang = "en";
    }
  }, [lang, pathname, translateDomToChinese]);

  // Watch dynamic DOM updates (tabs, dropdowns, modals, accordions) while in CN
  useEffect(() => {
    if (lang !== "cn" || typeof MutationObserver === "undefined") return;

    const observer = new MutationObserver(() => {
      if (isApplyingRef.current || langRef.current !== "cn") return;
      if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = setTimeout(() => {
        void translateDomToChinese();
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
  }, [lang, translateDomToChinese]);

  return (
    <TranslationContext.Provider value={{ lang, setLang, isTranslating }}>
      {children}
    </TranslationContext.Provider>
  );
}
