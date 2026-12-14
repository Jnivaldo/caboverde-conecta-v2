import React, { useEffect, useMemo, useState } from "react";
import { supabase } from "../lib/supabase";
import "./AccommodationDirectory.css";

type Props = { language?: "pt" | "en" | "fr" | "es" };
type Accommodation = {
  id: string;
  slug: string;
  name: string;
  description: string;
  island: string;
  municipality: string;
  address: string;
  phone: string;
  whatsapp: string;
  email: string;
  website: string;
  verification_status: "source_published" | "confirmed_directly";
};

const labels = {
  pt: {
    eyebrow: "DIRETÓRIO DE ALOJAMENTOS", title: "Encontre onde ficar em Cabo Verde",
    intro: "Explore hotéis, residenciais, guesthouses e outros alojamentos. Contacte diretamente cada estabelecimento para informações e reservas.",
    search: "Pesquisar por nome, ilha ou concelho…", allIslands: "Todas as ilhas", allMunicipalities: "Todos os concelhos",
    results: "ALOJAMENTOS DISPONÍVEIS", loading: "A carregar alojamentos…",
    empty: "Ainda estamos a preparar este diretório. Os estabelecimentos serão apresentados depois de verificarmos as suas informações.",
    error: "Não foi possível carregar o diretório. Tente novamente.",
    address: "Morada", call: "Ligar", whatsapp: "WhatsApp", email: "Email", website: "Website",
    source: "Contacto publicado em fonte identificada", confirmed: "Contacto confirmado diretamente",
    noContact: "Contactos ainda não publicados", count: "estabelecimento(s)",
  },
  en: {
    eyebrow: "ACCOMMODATION DIRECTORY", title: "Find places to stay in Cabo Verde",
    intro: "Explore hotels, guesthouses and other accommodation. Contact each property directly for information and reservations.",
    search: "Search by name, island or municipality…", allIslands: "All islands", allMunicipalities: "All municipalities",
    results: "AVAILABLE ACCOMMODATION", loading: "Loading accommodation…",
    empty: "We are preparing this directory. Properties will appear after their information has been checked.",
    error: "We could not load the directory. Please try again.",
    address: "Address", call: "Call", whatsapp: "WhatsApp", email: "Email", website: "Website",
    source: "Contact published by an identified source", confirmed: "Contact directly confirmed",
    noContact: "Contacts not yet published", count: "property(ies)",
  },
  fr: {
    eyebrow: "ANNUAIRE DES HÉBERGEMENTS", title: "Trouvez où séjourner au Cap-Vert",
    intro: "Découvrez hôtels, pensions et maisons d’hôtes. Contactez directement chaque établissement pour toute information et réservation.",
    search: "Rechercher par nom, île ou commune…", allIslands: "Toutes les îles", allMunicipalities: "Toutes les communes",
    results: "HÉBERGEMENTS DISPONIBLES", loading: "Chargement des hébergements…",
    empty: "Nous préparons cet annuaire. Les établissements seront affichés après vérification de leurs informations.",
    error: "Impossible de charger l’annuaire. Veuillez réessayer.",
    address: "Adresse", call: "Appeler", whatsapp: "WhatsApp", email: "Email", website: "Site web",
    source: "Contact publié par une source identifiée", confirmed: "Contact confirmé directement",
    noContact: "Contacts non publiés", count: "établissement(s)",
  },
  es: {
    eyebrow: "DIRECTORIO DE ALOJAMIENTOS", title: "Encuentra dónde alojarte en Cabo Verde",
    intro: "Explora hoteles, pensiones y casas de huéspedes. Contacta directamente con cada establecimiento para información y reservas.",
    search: "Buscar por nombre, isla o municipio…", allIslands: "Todas las islas", allMunicipalities: "Todos los municipios",
    results: "ALOJAMIENTOS DISPONIBLES", loading: "Cargando alojamientos…",
    empty: "Estamos preparando este directorio. Los establecimientos aparecerán después de verificar su información.",
    error: "No se pudo cargar el directorio. Inténtalo de nuevo.",
    address: "Dirección", call: "Llamar", whatsapp: "WhatsApp", email: "Email", website: "Sitio web",
    source: "Contacto publicado por una fuente identificada", confirmed: "Contacto confirmado directamente",
    noContact: "Contactos aún no publicados", count: "establecimiento(s)",
  },
} as const;

const splitPhones = (value: string) => value.split(new RegExp("[/;,]")).map(phone => phone.replace(/[^0-9+]/g, "")).filter(Boolean);
const whatsappUrl = (value: string) => {
  const digits = value.replace(/\D/g, "");
  return digits ? `https://wa.me/${digits}` : "";
};

export default function AccommodationDirectory({ language = "pt" }: Props) {
  const t = labels[language];
  const [rows, setRows] = useState<Accommodation[]>([]);
  const [query, setQuery] = useState("");
  const [island, setIsland] = useState("");
  const [municipality, setMunicipality] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    (async () => {
      setLoading(true);
      setError("");
      const { data, error: requestError } = await supabase
        .from("accommodation_directory")
        .select("id,slug,name,description,island,municipality,address,phone,whatsapp,email,website,verification_status")
        .eq("status", "published")
        .order("island", { ascending: true })
        .order("municipality", { ascending: true })
        .order("name", { ascending: true });
      if (!active) return;
      if (requestError) {
        console.error("Accommodation directory load failed:", requestError.message);
        setError(t.error);
        setRows([]);
      } else {
        setRows((data ?? []) as Accommodation[]);
      }
      setLoading(false);
    })();
    return () => { active = false; };
  }, [t.error]);

  const islands = useMemo(() => Array.from(new Set(rows.map(row => row.island))).sort(), [rows]);
  const municipalities = useMemo(() => Array.from(new Set(rows.filter(row => !island || row.island === island).map(row => row.municipality))).sort(), [rows, island]);
  const filtered = useMemo(() => {
    const term = query.trim().toLocaleLowerCase();
    return rows.filter(row => (!island || row.island === island)
      && (!municipality || row.municipality === municipality)
      && (!term || [row.name, row.description, row.island, row.municipality, row.address].join(" ").toLocaleLowerCase().includes(term)));
  }, [rows, query, island, municipality]);

  return (
    <main className="accommodation-directory">
      <section className="accommodation-hero">
        <span className="accommodation-eyebrow">{t.eyebrow}</span>
        <h1>{t.title}</h1>
        <p>{t.intro}</p>
        <input value={query} onChange={event => setQuery(event.target.value)} placeholder={t.search} aria-label={t.search} />
        <div className="accommodation-filters">
          <select value={island} onChange={event => { setIsland(event.target.value); setMunicipality(""); }} aria-label={t.allIslands}>
            <option value="">{t.allIslands}</option>
            {islands.map(value => <option key={value} value={value}>{value}</option>)}
          </select>
          <select value={municipality} onChange={event => setMunicipality(event.target.value)} aria-label={t.allMunicipalities} disabled={!island}>
            <option value="">{t.allMunicipalities}</option>
            {municipalities.map(value => <option key={value} value={value}>{value}</option>)}
          </select>
        </div>
      </section>
      <section className="accommodation-content">
        <div className="accommodation-heading">
          <div><span>{t.results}</span><h2>{loading ? t.loading : `${filtered.length} ${t.count}`}</h2></div>
          {(query || island || municipality) && <button type="button" onClick={() => { setQuery(""); setIsland(""); setMunicipality(""); }}>Limpar filtros</button>}
        </div>
        {error && <div className="accommodation-state" role="alert">{error}</div>}
        {!loading && !error && filtered.length === 0 && <div className="accommodation-state">{t.empty}</div>}
        <div className="accommodation-grid">
          {filtered.map(item => {
            const wa = whatsappUrl(item.whatsapp);
            const phones = splitPhones(item.phone);
            return <article className="accommodation-card" key={item.id}>
              <div className="accommodation-card-top"><span>{item.island}</span><span>{item.municipality}</span></div>
              <h3>{item.name}</h3>
              {item.description && <p>{item.description}</p>}
              {item.address && <p className="accommodation-address"><strong>{t.address}:</strong> {item.address}</p>}
              <div className="accommodation-actions">
                {wa && <a className="accommodation-whatsapp" href={wa} target="_blank" rel="noopener noreferrer">{t.whatsapp}</a>}
                {phones.map((phone, index) => <a key={`${item.id}-phone-${index}`} href={`tel:${phone}`}>{t.call}{phones.length > 1 ? ` ${index + 1}` : ""}</a>)}
                {item.email && <a href={`mailto:${item.email}`}>{t.email}</a>}
                {item.website && <a href={item.website} target="_blank" rel="noopener noreferrer">{t.website}</a>}
              </div>
              <small>{item.verification_status === "confirmed_directly" ? t.confirmed : t.source}</small>
            </article>;
          })}
        </div>
      </section>
    </main>
  );
}
