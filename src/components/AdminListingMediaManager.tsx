import React, { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

type Media = { id: string; url: string; type: "image" | "video"; sort: number };
type Props = {
  listingId: string;
  ownerId: string;
  adminId: string;
  currentCover: string;
  onCoverChange: (url: string) => void;
};

const ACCEPTED = ["image/jpeg", "image/png", "image/webp", "image/avif", "video/mp4", "video/webm", "video/quicktime"];
const MAX_FILES = 12;
const MAX_BYTES = 20 * 1024 * 1024;

export default function AdminListingMediaManager({ listingId, ownerId, adminId, currentCover, onCoverChange }: Props) {
  const [items, setItems] = useState<Media[]>([]);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function load() {
    const { data, error } = await supabase.from("listing_media")
      .select("id, media_url, media_type, sort_order")
      .eq("listing_id", listingId).order("sort_order");
    if (error) { setMessage("Não foi possível carregar as fotografias: " + error.message); return; }
    setItems((data ?? []).map((row) => ({
      id: String(row.id), url: String(row.media_url),
      type: row.media_type as "image" | "video", sort: Number(row.sort_order)
    })));
  }

  useEffect(() => { void load(); }, [listingId]);

  async function addFiles(event: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);
    event.target.value = "";
    if (!files.length) return;
    if (items.length + files.length > MAX_FILES) {
      setMessage("O anúncio pode ter no máximo 12 fotografias/vídeos."); return;
    }
    if (files.some(file => !ACCEPTED.includes(file.type) || file.size > MAX_BYTES)) {
      setMessage("Use JPG, PNG, WEBP, AVIF, MP4, WEBM ou MOV até 20 MB por ficheiro."); return;
    }
    setBusy(true); setMessage("");
    let coverExists = Boolean(currentCover);
    try {
      for (const [index, file] of files.entries()) {
        const safe = file.name.normalize("NFKD").replace(/[^a-zA-Z0-9._-]/g, "-").slice(-90);
        // Admin uploads are stored under the admin's own folder; the listing row keeps its real owner.
        const path = adminId + "/" + listingId + "/" + crypto.randomUUID() + "-" + safe;
        const { error: uploadError } = await supabase.storage.from("listing-media")
          .upload(path, file, { cacheControl: "3600", upsert: false, contentType: file.type });
        if (uploadError) throw uploadError;
        const { data } = supabase.storage.from("listing-media").getPublicUrl(path);
        const { error: rowError } = await supabase.from("listing_media").insert({
          listing_id: listingId, owner_id: ownerId, media_url: data.publicUrl,
          media_type: file.type.startsWith("video/") ? "video" : "image", sort_order: items.length + index
        });
        if (rowError) throw rowError;
        if (!coverExists && file.type.startsWith("image/")) {
          const { error: coverError } = await supabase.from("listings").update({ image_url: data.publicUrl }).eq("id", listingId);
          if (coverError) throw coverError;
          onCoverChange(data.publicUrl);
          coverExists = true;
        }
      }
      await load(); setMessage("Fotografias atualizadas no anúncio publicado.");
    } catch (error) {
      await load();
      setMessage("Não foi possível adicionar os ficheiros: " + (error instanceof Error ? error.message : "erro desconhecido"));
    } finally { setBusy(false); }
  }

  async function makeCover(item: Media) {
    if (item.type !== "image") return;
    setBusy(true); setMessage("");
    const { error } = await supabase.from("listings").update({ image_url: item.url }).eq("id", listingId);
    if (error) setMessage("Não foi possível trocar a fotografia principal: " + error.message);
    else { onCoverChange(item.url); setMessage("Fotografia principal trocada com sucesso."); }
    setBusy(false);
  }

  async function remove(item: Media) {
    const remainingPhotos = items.filter(candidate => candidate.id !== item.id && candidate.type === "image");
    if (item.type === "image" && item.url === currentCover && remainingPhotos.length === 0) {
      setMessage("Antes de remover a última fotografia, adicione outra e defina-a como principal."); return;
    }
    if (!window.confirm("Remover esta fotografia/vídeo do anúncio publicado?")) return;
    setBusy(true); setMessage("");
    try {
      const { error: rowError } = await supabase.from("listing_media").delete().eq("id", item.id);
      if (rowError) throw rowError;
      if (item.url === currentCover) {
        const nextCover = remainingPhotos[0]?.url ?? "";
        const { error: coverError } = await supabase.from("listings").update({ image_url: nextCover }).eq("id", listingId);
        if (coverError) throw coverError;
        onCoverChange(nextCover);
      }
      const marker = "/object/public/listing-media/";
      const path = decodeURIComponent(item.url.split(marker)[1] ?? "");
      if (path) {
        const { error: storageError } = await supabase.storage.from("listing-media").remove([path]);
        if (storageError) {
          await load();
          setMessage("A fotografia saiu da galeria, mas o ficheiro antigo não pôde ser limpo do armazenamento.");
          return;
        }
      }
      await load(); setMessage("Fotografia removida do anúncio.");
    } catch (error) {
      await load();
      setMessage("Não foi possível remover: " + (error instanceof Error ? error.message : "erro desconhecido"));
    } finally { setBusy(false); }
  }

  return <section style={{ display: "grid", gap: 10, marginTop: 12, padding: 12, border: "1px solid rgba(96,165,250,.32)", borderRadius: 10, background: "rgba(15,23,42,.45)" }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
      <div style={{ display: "grid", gap: 3 }}>
        <strong style={{ color: "#F8FAFC", fontSize: 13 }}>Gestão de fotografias — administrador</strong>
        <span style={{ color: "#AFC0D6", fontSize: 11 }}>Pode remover, substituir e escolher a fotografia principal. {items.length}/{MAX_FILES} ficheiros.</span>
      </div>
      <label style={{ padding: "8px 11px", borderRadius: 8, background: busy ? "#334155" : "#2563EB", color: "white", fontSize: 12, fontWeight: 700, cursor: busy ? "wait" : "pointer" }}>
        {busy ? "A processar…" : "+ Adicionar / trocar fotos"}
        <input type="file" multiple disabled={busy || items.length >= MAX_FILES} accept="image/jpeg,image/png,image/webp,image/avif,video/mp4,video/webm,video/quicktime" onChange={addFiles} style={{ display: "none" }} />
      </label>
    </div>
    {currentCover && !items.some(item => item.url === currentCover) && <div style={{ display: "flex", alignItems: "center", gap: 10, padding: 8, borderRadius: 8, background: "rgba(30,41,59,.75)" }}>
      <img src={currentCover} alt="Fotografia principal atual" style={{ width: 76, height: 58, objectFit: "cover", borderRadius: 6 }} />
      <span style={{ color: "#E2E8F0", fontSize: 12 }}>Fotografia principal atual (imagem antiga do anúncio). Adicione uma nova fotografia para a substituir.</span>
    </div>}
    {items.length > 0 && <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(112px,1fr))", gap: 8 }}>
      {items.map(item => <div key={item.id} style={{ border: "1px solid rgba(181,195,216,.2)", borderRadius: 8, overflow: "hidden" }}>
        <div style={{ aspectRatio: "4/3", background: "#0B1220" }}>
          {item.type === "video" ? <video src={item.url} controls style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : <img src={item.url} alt="Fotografia do anúncio" style={{ width: "100%", height: "100%", objectFit: "cover" }} />}
        </div>
        <div style={{ padding: 7, display: "grid", gap: 6 }}>
          {item.type === "image" && <button type="button" disabled={busy || item.url === currentCover} onClick={() => void makeCover(item)} style={{ border: 0, background: "transparent", color: item.url === currentCover ? "#4ADE80" : "#BFDBFE", textAlign: "left", fontSize: 11, cursor: "pointer" }}>{item.url === currentCover ? "✓ Principal" : "Definir principal"}</button>}
          <button type="button" disabled={busy} onClick={() => void remove(item)} style={{ border: 0, background: "transparent", color: "#FCA5A5", textAlign: "left", fontSize: 11, cursor: "pointer" }}>Remover</button>
        </div>
      </div>)}
    </div>}
    {message && <span role="status" aria-live="polite" style={{ color: "#D7E3F4", fontSize: 12 }}>{message}</span>}
  </section>;
}
