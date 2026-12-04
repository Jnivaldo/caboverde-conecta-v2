import React, { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

type Media = { id: string; url: string; type: "image" | "video"; sort: number };
type MediaManagerLanguage = "pt" | "en" | "fr" | "es";
const translations: Record<string, Partial<Record<Exclude<MediaManagerLanguage, "pt">, string>>> = {
  "Não foi possível carregar a galeria: ": { en: "Could not load the gallery: ", fr: "Impossible de charger la galerie : ", es: "No se pudo cargar la galería: " },
  "O anúncio pode ter no máximo 12 ficheiros.": { en: "A listing can have a maximum of 12 files.", fr: "Une annonce peut contenir au maximum 12 fichiers.", es: "Un anuncio puede tener un máximo de 12 archivos." },
  "Use imagens JPG, PNG, WEBP, AVIF ou vídeos MP4, WEBM, MOV até 20 MB cada.": { en: "Use JPG, PNG, WEBP or AVIF images, or MP4, WEBM or MOV videos up to 20 MB each.", fr: "Utilisez des images JPG, PNG, WEBP ou AVIF, ou des vidéos MP4, WEBM ou MOV jusqu’à 20 Mo chacune.", es: "Usa imágenes JPG, PNG, WEBP o AVIF, o vídeos MP4, WEBM o MOV de hasta 20 MB cada uno." },
  "Galeria atualizada com sucesso.": { en: "Gallery updated successfully.", fr: "Galerie mise à jour avec succès.", es: "Galería actualizada correctamente." },
  "Não foi possível concluir o carregamento: ": { en: "Could not complete the upload: ", fr: "Impossible de terminer le chargement : ", es: "No se pudo completar la carga: " },
  "Um anúncio publicado precisa de manter pelo menos uma fotografia. Adicione outra fotografia antes de remover esta.": { en: "A published listing must keep at least one photo. Add another photo before removing this one.", fr: "Une annonce publiée doit conserver au moins une photo. Ajoutez une autre photo avant de supprimer celle-ci.", es: "Un anuncio publicado debe conservar al menos una foto. Añade otra foto antes de eliminar esta." },
  "Remover este ficheiro do anúncio?": { en: "Remove this file from the listing?", fr: "Supprimer ce fichier de l’annonce ?", es: "¿Eliminar este archivo del anuncio?" },
  "A fotografia foi retirada da galeria, mas o ficheiro antigo não pôde ser limpo do armazenamento. Contacte o suporte se continuar a aparecer.": { en: "The photo was removed from the gallery, but the old file could not be cleared from storage. Contact support if it continues to appear.", fr: "La photo a été retirée de la galerie, mais l’ancien fichier n’a pas pu être supprimé du stockage. Contactez le support s’il continue d’apparaître.", es: "La foto se quitó de la galería, pero no se pudo borrar el archivo antiguo del almacenamiento. Contacta con soporte si sigue apareciendo." },
  "Ficheiro removido.": { en: "File removed.", fr: "Fichier supprimé.", es: "Archivo eliminado." },
  "Não foi possível remover: ": { en: "Could not remove: ", fr: "Impossible de supprimer : ", es: "No se pudo eliminar: " },
  "Não foi possível definir a fotografia principal: ": { en: "Could not set the main photo: ", fr: "Impossible de définir la photo principale : ", es: "No se pudo establecer la foto principal: " },
  "Fotografia principal atualizada.": { en: "Main photo updated.", fr: "Photo principale mise à jour.", es: "Foto principal actualizada." },
  "Galeria do anúncio (": { en: "Listing gallery (", fr: "Galerie de l’annonce (", es: "Galería del anuncio (" },
  "Adicionar fotos / vídeos": { en: "Add photos / videos", fr: "Ajouter des photos / vidéos", es: "Añadir fotos / vídeos" },
  "A processar...": { en: "Processing...", fr: "Traitement...", es: "Procesando..." },
  "Fotografia do anúncio": { en: "Listing photo", fr: "Photo de l’annonce", es: "Foto del anuncio" },
  "Fotografia principal": { en: "Main photo", fr: "Photo principale", es: "Foto principal" },
  "Definir como principal": { en: "Set as main photo", fr: "Définir comme photo principale", es: "Establecer como foto principal" },
  "Remover": { en: "Remove", fr: "Supprimer", es: "Eliminar" },
  "erro desconhecido": { en: "unknown error", fr: "erreur inconnue", es: "error desconocido" }
};
type Props = { language?: MediaManagerLanguage; listingId: string; ownerId: string; currentCover: string; listingStatus: "pending" | "published" | "rejected" | "suspended"; onCoverChange: (url: string) => void };

const accepted = ["image/jpeg", "image/png", "image/webp", "image/avif", "video/mp4", "video/webm", "video/quicktime"];

export default function ListingMediaManager({ listingId, ownerId, currentCover, listingStatus, onCoverChange, language = "pt" }: Props) {
  const t = (value: string) => language === "pt" ? value : translations[value]?.[language] ?? value;
  const [items, setItems] = useState<Media[]>([]);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function load() {
    const { data, error } = await supabase.from("listing_media").select("id, media_url, media_type, sort_order").eq("listing_id", listingId).order("sort_order");
    if (error) { setMessage(t("Não foi possível carregar a galeria: ") + error.message); return; }
    setItems((data ?? []).map((row) => ({ id: String(row.id), url: String(row.media_url), type: row.media_type as "image" | "video", sort: Number(row.sort_order) })));
  }

  useEffect(() => { void load(); }, [listingId, language]);

  async function addFiles(event: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);
    event.target.value = "";
    if (!files.length) return;
    if (items.length + files.length > 12) { setMessage(t("O anúncio pode ter no máximo 12 ficheiros.")); return; }
    if (files.some((file) => !accepted.includes(file.type) || file.size > 20 * 1024 * 1024)) {
      setMessage(t("Use imagens JPG, PNG, WEBP, AVIF ou vídeos MP4, WEBM, MOV até 20 MB cada.")); return;
    }
    setBusy(true); setMessage("");
    try {
      for (const [index, file] of files.entries()) {
        const safe = file.name.normalize("NFKD").replace(/[^a-zA-Z0-9._-]/g, "-").slice(-90);
        const path = ownerId + "/" + listingId + "/" + crypto.randomUUID() + "-" + safe;
        const { error: uploadError } = await supabase.storage.from("listing-media").upload(path, file, { cacheControl: "3600", upsert: false, contentType: file.type });
        if (uploadError) throw uploadError;
        const { data } = supabase.storage.from("listing-media").getPublicUrl(path);
        const { error: rowError } = await supabase.from("listing_media").insert({ listing_id: listingId, owner_id: ownerId, media_url: data.publicUrl, media_type: file.type.startsWith("video/") ? "video" : "image", sort_order: items.length + index });
        if (rowError) throw rowError;
      }
      await load(); setMessage(t("Galeria atualizada com sucesso."));
    } catch (error) {
      await load();
      setMessage(t("Não foi possível concluir o carregamento: ") + (error instanceof Error ? error.message : t("erro desconhecido")));
    } finally { setBusy(false); }
  }

  async function remove(item: Media) {
    if (item.type === "image" && listingStatus === "published" &&
        items.filter((candidate) => candidate.type === "image").length <= 1) {
      setMessage(t("Um anúncio publicado precisa de manter pelo menos uma fotografia. Adicione outra fotografia antes de remover esta."));
      return;
    }
    if (!window.confirm(t("Remover este ficheiro do anúncio?"))) return;
    setBusy(true); setMessage("");
    try {
      if (item.url === currentCover) {
        const nextCover = items.find((candidate) => candidate.id !== item.id && candidate.type === "image")?.url ?? "";
        const { error: coverError } = await supabase.from("listings")
          .update({ image_url: nextCover }).eq("id", listingId).eq("owner_id", ownerId);
        if (coverError) throw coverError;
        onCoverChange(nextCover);
      }

      // Remove the database reference first; a storage cleanup failure then leaves only
      // an orphaned object, never a published gallery row pointing to a deleted file.
      const { error: rowError } = await supabase.from("listing_media")
        .delete().eq("id", item.id).eq("owner_id", ownerId);
      if (rowError) throw rowError;

      const marker = "/object/public/listing-media/";
      const path = decodeURIComponent(item.url.split(marker)[1] ?? "");
      if (path) {
        const { error: storageError } = await supabase.storage.from("listing-media").remove([path]);
        if (storageError) {
          await load();
          setMessage(t("A fotografia foi retirada da galeria, mas o ficheiro antigo não pôde ser limpo do armazenamento. Contacte o suporte se continuar a aparecer."));
          return;
        }
      }
      await load(); setMessage(t("Ficheiro removido."));
    } catch (error) {
      await load();
      setMessage(t("Não foi possível remover: ") + (error instanceof Error ? error.message : t("erro desconhecido")));
    } finally { setBusy(false); }
  }

  async function makeCover(item: Media) {
    if (item.type !== "image") return;
    setBusy(true);
    const { error } = await supabase.from("listings").update({ image_url: item.url }).eq("id", listingId).eq("owner_id", ownerId);
    if (error) setMessage(t("Não foi possível definir a fotografia principal: ") + error.message);
    else { onCoverChange(item.url); setMessage(t("Fotografia principal atualizada.")); }
    setBusy(false);
  }

  return <div style={{ display: "grid", gap: 9, borderTop: "1px solid rgba(181,195,216,0.16)", paddingTop: 12 }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
      <strong style={{ color: "#F8FAFC", fontSize: 13 }}>{t("Galeria do anúncio (")}{items.length}/12</strong>
      <label style={{ padding: "8px 11px", borderRadius: 8, background: busy ? "#334155" : "#2563EB", color: "white", fontSize: 12, fontWeight: 650, cursor: busy ? "wait" : "pointer" }}>
        {busy ? t("A processar...") : t("Adicionar fotos / vídeos")}
        <input type="file" multiple disabled={busy || items.length >= 12} accept="image/jpeg,image/png,image/webp,image/avif,video/mp4,video/webm,video/quicktime" onChange={addFiles} style={{ display: "none" }} />
      </label>
    </div>
    {items.length > 0 && <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(105px,1fr))", gap: 8 }}>
      {items.map((item) => <div key={item.id} style={{ border: "1px solid rgba(181,195,216,0.2)", borderRadius: 8, overflow: "hidden" }}>
        <div style={{ aspectRatio: "4/3", background: "#0B1220" }}>
          {item.type === "video" ? <video src={item.url} controls style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : <img src={item.url} alt={t("Fotografia do anúncio")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />}
        </div>
        <div style={{ padding: 6, display: "grid", gap: 5 }}>
          {item.type === "image" && <button type="button" disabled={busy} onClick={() => makeCover(item)} style={{ border: 0, background: "transparent", color: item.url === currentCover ? "#38D6A0" : "#BFDBFE", textAlign: "left", fontSize: 11, cursor: "pointer" }}>{item.url === currentCover ? t("Fotografia principal") : t("Definir como principal")}</button>}
          <button type="button" disabled={busy} onClick={() => remove(item)} style={{ border: 0, background: "transparent", color: "#FCA5A5", textAlign: "left", fontSize: 11, cursor: "pointer" }}>{t("Remover")}</button>
        </div>
      </div>)}
    </div>}
    {message && <span style={{ color: "#B5C3D8", fontSize: 12 }}>{message}</span>}
  </div>;
}
