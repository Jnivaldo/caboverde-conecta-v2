import React from "react";

type MusicLinkPlayerProps = { url: string; title: string };

function getPlayerSource(rawUrl: string): { src: string; kind: "embed" | "video"; height?: number } | null {
  try {
    const url = new URL(rawUrl);
    if (url.protocol !== "https:") return null;
    const host = url.hostname.toLowerCase().replace(/^www\./, "").replace(/^m\./, "");

    if (host === "youtu.be" || host === "youtube.com" || host === "youtube-nocookie.com") {
      const segments = url.pathname.split("/").filter(Boolean);
      const id = host === "youtu.be" ? segments[0] : url.searchParams.get("v") || (["embed", "shorts", "live"].includes(segments[0] || "") ? segments[1] : "");
      if (!id || !/^[A-Za-z0-9_-]{11}$/.test(id)) return null;
      return { src: `https://www.youtube-nocookie.com/embed/${id}`, kind: "embed" };
    }

    if (host === "vimeo.com" || host === "player.vimeo.com") {
      const id = url.pathname.split("/").filter(Boolean).find((part) => /^\d+$/.test(part));
      return id ? { src: `https://player.vimeo.com/video/${id}`, kind: "embed" } : null;
    }

    if (host === "open.spotify.com") {
      const parts = url.pathname.split("/").filter(Boolean);
      const kindIndex = parts.findIndex((part) => ["track", "album", "playlist", "episode", "show"].includes(part));
      if (kindIndex < 0 || !parts[kindIndex + 1]) return null;
      return { src: `https://open.spotify.com/embed/${parts[kindIndex]}/${encodeURIComponent(parts[kindIndex + 1])}`, kind: "embed", height: ["track", "episode"].includes(parts[kindIndex]) ? 152 : 352 };
    }

    if (host === "soundcloud.com" || host === "on.soundcloud.com") {
      return { src: `https://w.soundcloud.com/player/?url=${encodeURIComponent(url.toString())}&auto_play=false&hide_related=true&show_comments=false&show_user=true&visual=true`, kind: "embed", height: 166 };
    }

    if (/\.(mp3|mp4|webm|ogg|m4a)(?:$)/i.test(url.pathname)) return { src: url.toString(), kind: "video" };
    return null;
  } catch {
    return null;
  }
}

export default function MusicLinkPlayer({ url, title }: MusicLinkPlayerProps) {
  const player = getPlayerSource(url);
  const externalLabel = "Abrir música na plataforma original";
  return (
    <section aria-label={`Música de ${title}`} style={{ padding: "1rem", border: "1px solid rgba(56,214,160,.3)", borderRadius: 14, background: "linear-gradient(135deg,rgba(16,185,129,.10),rgba(59,130,246,.08))", display: "grid", gap: ".7rem" }}>
      <div style={{ display: "flex", alignItems: "center", gap: ".55rem", color: "#D1FAE5", fontWeight: 850 }}>
        <span aria-hidden="true" style={{ fontSize: "1.15rem" }}>♫</span>
        <span>Ouvir música</span>
      </div>
      {player?.kind === "embed" ? (
        <iframe
          src={player.src}
          title={`Música de ${title}`}
          loading="lazy"
          allow="encrypted-media; picture-in-picture; clipboard-write; web-share"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          style={{ display: "block", width: "100%", height: player.height ?? 280, border: 0, borderRadius: 10, background: "#070B18" }}
        />
      ) : player?.kind === "video" ? (
        <video src={player.src} controls preload="none" style={{ width: "100%", maxHeight: 360, borderRadius: 10, background: "#070B18" }} />
      ) : (
        <p style={{ margin: 0, color: "#C7D5E5", fontSize: ".86rem", lineHeight: 1.55 }}>
          Esta plataforma não permite reprodução incorporada aqui. Pode abrir a música no serviço original.
        </p>
      )}
      <a href={url} target="_blank" rel="noopener noreferrer" style={{ justifySelf: "start", color: "#86EFAC", fontSize: ".82rem", fontWeight: 800, textDecoration: "none" }}>
        {externalLabel} ↗
      </a>
    </section>
  );
}
