import React, { useCallback, useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

type MusicListing = { id: string; owner_id: string; title: string; island: string; municipality: string };
type MusicMedia = { id: string; listing_id: string; media_url: string; created_at: string };

export default function AdminMusicLinksPanel({ canAdmin }: { canAdmin: boolean }) {
  const [listings, setListings] = useState<MusicListing[]>([]);
  const [links, setLinks] = useState<Record<string, MusicMedia>>({});
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [savingId, setSavingId] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const load = useCallback(async () => {
    if (!canAdmin) return;
    setLoading(true);
    setError("");
    const { data, error: listingError } = await supabase
      .from("listings")
      .select("id,owner_id,title,island,municipality")
      .eq("listing_status", "published")
      .eq("category", "Desporto e Lazer")
      .eq("subcategory", "Música e entretenimento")
      .order("title", { ascending: true });
    if (listingError) {
      setError("Não foi possível carregar os artistas publicados.");
      setLoading(false);
      return;
    }
    const rows = (data ?? []) as MusicListing[];
    setListings(rows);
    if (!rows.length) {
      setLinks({});
      setDrafts({});
      setLoading(false);
      return;
    }
    const { data: mediaRows, error: mediaError } = await supabase
      .from("listing_media")
      .select("id,listing_id,media_url,created_at")
      .in("listing_id", rows.map((row) => row.id))
      .eq("media_type", "video")
      .order("created_at", { ascending: false });
    if (mediaError) {
      setError("Os artistas foram carregados, mas não foi possível consultar os links musicais.");
      setLoading(false);
      return;
    }
    const nextLinks: Record<string, MusicMedia> = {};
    for (const row of (mediaRows ?? []) as MusicMedia[]) {
      if (!nextLinks[row.listing_id]) nextLinks[row.listing_id] = row;
    }
    setLinks(nextLinks);
    setDrafts(Object.fromEntries(rows.map((row) => [row.id, nextLinks[row.id]?.media_url ?? ""])));
    setLoading(false);
  }, [canAdmin]);

  useEffect(() => { void load(); }, [load]);

  const saveLink = async (listing: MusicListing) => {
    const raw = (drafts[listing.id] ?? "").trim();
    let parsed: URL;
    try {
      parsed = new URL(raw);
      if (parsed.protocol !== "https:" || raw.length > 2048) throw new Error("invalid");
    } catch {
      setError("Introduza um link HTTPS válido (máximo 2.048 caracteres).");
      return;
    }
    setSavingId(listing.id);
    setError("");
    setNotice("");
    const { data: inserted, error: insertError } = await supabase
      .from("listing_media")
      .insert({ listing_id: listing.id, owner_id: listing.owner_id, media_url: parsed.toString(), media_type: "video", sort_order: 999 })
      .select("id,listing_id,media_url,created_at")
      .single();
    if (insertError || !inserted) {
      setError("Não foi possível guardar o link. Confirme se o anúncio continua publicado e tente novamente.");
      setSavingId("");
      return;
    }
    const previousIds = Object.values(links).filter((item) => item.listing_id === listing.id).map((item) => item.id);
    if (previousIds.length) {
      const { error: cleanupError } = await supabase.from("listing_media").delete().in("id", previousIds);
      if (cleanupError) {
        setNotice("O novo link foi guardado. Um link antigo não pôde ser removido; a equipa deverá rever esse registo.");
      }
    }
    setLinks((current) => ({ ...current, [listing.id]: inserted as MusicMedia }));
    setDrafts((current) => ({ ...current, [listing.id]: parsed.toString() }));
    setNotice((current) => current || "Link musical guardado com sucesso.");
    setSavingId("");
    await load();
  };

  const removeLink = async (listing: MusicListing) => {
    const current = links[listing.id];
    if (!current || !window.confirm("Pretende remover o link musical deste artista?")) return;
    setSavingId(listing.id);
    setError("");
    setNotice("");
    const { error: deleteError } = await supabase.from("listing_media").delete().eq("id", current.id);
    if (deleteError) setError("Não foi possível remover o link musical.");
    else {
      setLinks((previous) => { const next = { ...previous }; delete next[listing.id]; return next; });
      setDrafts((previous) => ({ ...previous, [listing.id]: "" }));
      setNotice("Link musical removido.");
    }
    setSavingId("");
  };

  if (!canAdmin) return null;

  return (
    <section style={{ marginTop: "1.2rem", padding: "1.2rem", border: "1px solid rgba(56,214,160,.35)", borderRadius: 16, background: "rgba(16,185,129,.06)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12, flexWrap: "wrap" }}>
        <div>
          <span style={{ color: "#6EE7B7", fontSize: ".68rem", fontWeight: 900, letterSpacing: ".13em" }}>CONTEÚDO EDITORIAL</span>
          <h2 style={{ margin: ".35rem 0", color: "#F8FAFC", fontSize: "1.2rem" }}>Links de música dos artistas</h2>
          <p style={{ margin: 0, color: "#B5C4D7", fontSize: ".82rem", lineHeight: 1.5 }}>A equipa do CaboVerde Conecta pode associar uma música pública a cada anúncio de artista publicado.</p>
        </div>
        <button type="button" onClick={() => void load()} disabled={loading || !!savingId} style={{ padding: ".55rem .8rem", border: "1px solid rgba(181,195,216,.28)", borderRadius: 9, background: "#17243A", color: "#E2E8F0", fontWeight: 800, cursor: "pointer" }}>Atualizar lista</button>
      </div>
      {error && <p role="alert" style={{ marginTop: 12, padding: 10, borderRadius: 9, background: "rgba(244,63,94,.12)", color: "#FDA4AF", fontSize: ".82rem" }}>{error}</p>}
      {notice && <p role="status" style={{ marginTop: 12, padding: 10, borderRadius: 9, background: "rgba(16,185,129,.12)", color: "#A7F3D0", fontSize: ".82rem" }}>{notice}</p>}
      {loading ? <p style={{ color: "#CBD5E1" }}>A carregar artistas…</p> : listings.length === 0 ? (
        <div style={{ marginTop: 14, padding: "1rem", border: "1px dashed rgba(181,195,216,.28)", borderRadius: 11, color: "#CBD5E1", fontSize: ".86rem" }}>
          Ainda não existem anúncios de cantores publicados na categoria “Música e entretenimento”. Quando os primeiros artistas forem aprovados, poderá colocar aqui um link para cada um.
        </div>
      ) : (
        <div style={{ display: "grid", gap: 12, marginTop: 14 }}>
          {listings.map((listing) => (
            <article key={listing.id} style={{ padding: "1rem", border: "1px solid rgba(181,195,216,.2)", borderRadius: 12, background: "rgba(15,23,42,.58)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
                <div>
                  <strong style={{ color: "#F8FAFC" }}>{listing.title}</strong>
                  <p style={{ margin: ".25rem 0 .7rem", color: "#9FB0C8", fontSize: ".76rem" }}>{listing.municipality}{listing.island ? ", " + listing.island : ""}</p>
                </div>
                {links[listing.id] && <span style={{ alignSelf: "flex-start", color: "#6EE7B7", fontSize: ".72rem", fontWeight: 850 }}>LINK ASSOCIADO</span>}
              </div>
              <label style={{ display: "grid", gap: 6, color: "#DCE7F3", fontSize: ".78rem", fontWeight: 750 }}>
                Link público da música
                <input type="url" inputMode="url" autoComplete="url" placeholder="https://www.youtube.com/watch?v=..." value={drafts[listing.id] ?? ""} onChange={(event) => setDrafts((current) => ({ ...current, [listing.id]: event.target.value }))} style={{ width: "100%", boxSizing: "border-box", padding: ".75rem", border: "1px solid #475569", borderRadius: 9, background: "#0F172A", color: "#F8FAFC" }} />
              </label>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10 }}>
                <button type="button" onClick={() => void saveLink(listing)} disabled={savingId === listing.id || !(drafts[listing.id] ?? "").trim()} style={{ padding: ".65rem .9rem", border: 0, borderRadius: 9, background: "#0F766E", color: "#fff", fontWeight: 850, cursor: "pointer" }}>{savingId === listing.id ? "A guardar…" : links[listing.id] ? "Substituir link" : "Guardar link"}</button>
                {links[listing.id] && <button type="button" onClick={() => void removeLink(listing)} disabled={savingId === listing.id} style={{ padding: ".65rem .9rem", border: "1px solid rgba(248,113,113,.5)", borderRadius: 9, background: "transparent", color: "#FDA4AF", fontWeight: 800, cursor: "pointer" }}>Remover link</button>}
                {links[listing.id] && <a href={links[listing.id].media_url} target="_blank" rel="noopener noreferrer" style={{ alignSelf: "center", color: "#93C5FD", fontSize: ".78rem", fontWeight: 750 }}>Ver link atual ↗</a>}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
