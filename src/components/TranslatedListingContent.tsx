import React, { useEffect, useRef, useState } from "react";

type SiteLanguage = "pt" | "en" | "fr" | "es";
type Translation = { title: string; description: string };

type Props = {
  listingId: string;
  title: string;
  description: string;
  language: SiteLanguage;
  compact?: boolean;
  onOpen?: () => void;
};

function cacheKey({ listingId, title, description, language }: Props): string {
  const source = `${language}| ${listingId}| ${title}| ${description}`;
  let hash = 2166136261;
  for (let index = 0; index < source.length; index += 1) {
    hash ^= source.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return `cvcc:listing-translation:${language}:${(hash >>> 0).toString(36)}`;
}

const labels: Record<SiteLanguage, { original: string; translated: string; loading: string; retry: string; failed: string }> = {
  pt: { original: "Ver original", translated: "Ver tradução", loading: "A traduzir anúncio…", retry: "Tentar novamente", failed: "A tradução automática está temporariamente indisponível." },
  en: { original: "Show original", translated: "Show translation", loading: "Translating listing…", retry: "Try again", failed: "Automatic translation is temporarily unavailable." },
  fr: { original: "Voir l’original", translated: "Voir la traduction", loading: "Traduction de l’annonce…", retry: "Réessayer", failed: "La traduction automatique est temporairement indisponible." },
  es: { original: "Ver original", translated: "Ver traducción", loading: "Traduciendo anuncio…", retry: "Intentar de nuevo", failed: "La traducción automática no está disponible temporalmente." },
};

export default function TranslatedListingContent({ listingId, title, description, language, compact = false, onOpen }: Props) {
  const [translation, setTranslation] = useState<Translation | null>(null);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const [showOriginal, setShowOriginal] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [isInViewport, setIsInViewport] = useState(!compact);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const label = labels[language];

  useEffect(() => {
    if (!compact || language === "pt" || typeof IntersectionObserver === "undefined") return;
    const node = rootRef.current;
    if (!node) return;
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        setIsInViewport(true);
        observer.disconnect();
      }
    }, { rootMargin: "180px" });
    observer.observe(node);
    return () => observer.disconnect();
  }, [compact, language]);

  useEffect(() => {
    let active = true;
    setTranslation(null);
    setFailed(false);
    setShowOriginal(false);
    if (language === "pt" || !title.trim() || !isInViewport) return () => { active = false; };

    const key = cacheKey({ listingId, title, description, language });
    try {
      const cached = window.localStorage.getItem(key);
      if (cached) {
        const parsed = JSON.parse(cached) as Translation;
        if (typeof parsed.title === "string" && typeof parsed.description === "string") {
          setTranslation(parsed);
          return () => { active = false; };
        }
      }
    } catch {
      // A cache failure must never prevent the original listing from being displayed.
    }

    const controller = new AbortController();
    setBusy(true);
    fetch("/api/translate-listing", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ title, description, language }),
      signal: controller.signal,
    })
      .then(async (response) => {
        const data = await response.json() as Partial<Translation> & { error?: string };
        if (!response.ok || typeof data.title !== "string" || typeof data.description !== "string") {
          throw new Error(data.error || "Translation failed");
        }
        return { title: data.title, description: data.description };
      })
      .then((data) => {
        if (!active) return;
        setTranslation(data);
        try { window.localStorage.setItem(key, JSON.stringify(data)); } catch { /* Cache is optional. */ }
      })
      .catch((error: unknown) => {
        if (!active || (error instanceof DOMException && error.name === "AbortError")) return;
        setFailed(true);
      })
      .finally(() => {
        if (active) setBusy(false);
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [listingId, title, description, language, attempt, isInViewport]);

  const visibleContent = translation && !showOriginal ? translation : { title, description };
  const toggle = () => setShowOriginal((value) => !value);

  if (compact) {
    return (
      <div ref={rootRef} style={{ display: "grid", gap: ".45rem" }}>
        <h2 className="listing-card-title" style={{ margin: 0, fontSize: "1.16rem", lineHeight: 1.4, color: "#F8FAFC", letterSpacing: "-0.01em" }}>
          <a href={`/anuncio/${encodeURIComponent(listingId)}`} onClick={(event) => {
            if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            onOpen?.();
          }} style={{ color: "inherit", textDecoration: "none" }}>{visibleContent.title}</a>
        </h2>
        <p style={{ margin: 0, fontSize: ".86rem", color: "#B5C3D8", lineHeight: 1.5, display: "-webkit-box", WebkitBoxOrient: "vertical", WebkitLineClamp: 3, overflow: "hidden", whiteSpace: "pre-wrap" }}>{visibleContent.description}</p>
        {language !== "pt" && translation && (
          <button type="button" onClick={toggle} style={{ justifySelf: "start", padding: 0, border: 0, background: "transparent", color: "#7DB4FF", fontSize: ".78rem", fontWeight: 700, cursor: "pointer" }}>{showOriginal ? label.translated : label.original}</button>
        )}
        {language !== "pt" && busy && <span role="status" style={{ color: "#93C5FD", fontSize: ".74rem" }}>{label.loading}</span>}
        {language !== "pt" && failed && !translation && <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
          <span role="status" style={{ color: "#FBBF24", fontSize: ".74rem" }}>{label.failed}</span>
          <button type="button" onClick={() => setAttempt((value) => value + 1)} style={{ border: 0, background: "transparent", color: "#93C5FD", fontWeight: 700, cursor: "pointer" }}>{label.retry}</button>
        </div>}
      </div>
    );
  }

  return (
    <div style={{ display: "grid", gap: ".65rem" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
        <h2 style={{ margin: 0, fontSize: "clamp(1.35rem,3vw,2rem)", lineHeight: 1.35, color: "#F8FAFC", flex: "1 1 260px" }}>{visibleContent.title}</h2>
        {language !== "pt" && translation && (
          <button type="button" onClick={toggle} style={{ border: "1px solid rgba(125,180,255,.45)", borderRadius: 999, padding: ".4rem .7rem", background: "rgba(30,64,175,.18)", color: "#BFDBFE", fontSize: ".78rem", fontWeight: 700, cursor: "pointer" }}>
            {showOriginal ? label.translated : label.original}
          </button>
        )}
      </div>
      <p style={{ whiteSpace: "pre-wrap", color: "#D7E6F4", lineHeight: 1.7, margin: 0 }}>{visibleContent.description}</p>
      {language !== "pt" && busy && <span role="status" style={{ color: "#93C5FD", fontSize: ".78rem" }}>{label.loading}</span>}
      {language !== "pt" && failed && !translation && (
        <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
          <span role="status" style={{ color: "#FBBF24", fontSize: ".78rem" }}>{label.failed}</span>
          <button type="button" onClick={() => setAttempt((value) => value + 1)} style={{ border: 0, background: "transparent", color: "#93C5FD", fontWeight: 700, cursor: "pointer" }}>{label.retry}</button>
        </div>
      )}
    </div>
  );
}
