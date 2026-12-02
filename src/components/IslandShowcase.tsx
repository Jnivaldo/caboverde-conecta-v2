import React, { useMemo } from "react";

type ShowcaseListing = {
  island: string;
  municipality: string;
  listingStatus: string;
};

type IslandShowcaseProps = {
  locations: Record<string, string[]>;
  listings: ShowcaseListing[];
  activeIsland: string;
  activeMunicipality: string;
  onSelectIsland: (island: string) => void;
  onSelectMunicipality: (municipality: string) => void;
};

export default function IslandShowcase({
  locations,
  listings,
  activeIsland,
  activeMunicipality,
  onSelectIsland,
  onSelectMunicipality,
}: IslandShowcaseProps) {
  const published = useMemo(
    () => listings.filter((listing) => listing.listingStatus === "published"),
    [listings]
  );

  const islandCounts = (island: string) =>
    published.filter((listing) => listing.island === island).length;

  const municipalityCounts = (island: string, municipality: string) =>
    published.filter(
      (listing) => listing.island === island && listing.municipality === municipality
    ).length;

  const islands = Object.entries(locations);

  return (
    <section className="island-showcase" aria-labelledby="island-showcase-title">
      <style>{`
        .island-showcase {
          margin: 0 auto 1.5rem;
          padding: clamp(1rem, 2.8vw, 1.55rem);
          border: 1px solid rgba(96,165,250,.24);
          border-radius: 18px;
          background: linear-gradient(145deg, #10182A 0%, #14233B 58%, #102A35 100%);
          box-shadow: 0 16px 38px rgba(0,0,0,.2);
        }
        .island-showcase-heading {
          display:flex; justify-content:space-between; align-items:flex-end;
          gap:.8rem; flex-wrap:wrap; margin-bottom:1rem;
        }
        .island-showcase-kicker {
          color:#6EE7B7; font-size:.7rem; font-weight:850;
          letter-spacing:.14em; text-transform:uppercase;
        }
        .island-showcase-title {
          margin:.28rem 0 0; color:#F8FAFC; font-size:clamp(1.2rem,2.7vw,1.65rem);
          font-weight:850; letter-spacing:-.035em; line-height:1.15;
        }
        .island-showcase-intro {
          margin:.4rem 0 0; color:#B5C3D8; font-size:.84rem; line-height:1.5;
        }
        .island-showcase-grid {
          display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:.65rem;
        }
        .island-showcase-card {
          display:flex; align-items:center; justify-content:space-between; gap:.65rem;
          min-width:0; padding:.82rem .9rem; border:1px solid rgba(181,195,216,.18);
          border-radius:13px; background:rgba(7,11,24,.35); color:#F8FAFC;
          text-align:left; cursor:pointer; transition:border-color .18s ease,background .18s ease,transform .18s ease;
        }
        .island-showcase-card:hover { border-color:rgba(96,165,250,.65); transform:translateY(-1px); }
        .island-showcase-card[aria-pressed="true"] {
          border-color:#38D6A0; background:rgba(16,185,129,.12);
          box-shadow:inset 0 0 0 1px rgba(56,214,160,.12);
        }
        .island-showcase-name { display:block; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:.9rem; font-weight:800; }
        .island-showcase-count { display:block; margin-top:.2rem; color:#AFC0D6; font-size:.72rem; font-weight:600; }
        .island-showcase-arrow { flex:0 0 auto; color:#6EE7B7; font-size:1.15rem; font-weight:800; }
        .island-showcase-places {
          margin-top:.9rem; padding:1rem; border:1px solid rgba(56,214,160,.25);
          border-radius:13px; background:rgba(7,11,24,.28);
        }
        .island-showcase-places-title { margin:0 0 .7rem; color:#E2E8F0; font-size:.82rem; font-weight:800; }
        .island-showcase-place-list { display:flex; flex-wrap:wrap; gap:.45rem; }
        .island-showcase-place {
          display:inline-flex; align-items:center; gap:.42rem; min-height:35px;
          padding:.42rem .7rem; border:1px solid rgba(181,195,216,.22);
          border-radius:999px; background:#17243A; color:#EAF2FC;
          font-size:.77rem; font-weight:700; cursor:pointer;
        }
        .island-showcase-place[aria-pressed="true"] { border-color:#38D6A0; background:rgba(16,185,129,.16); color:#A7F3D0; }
        .island-showcase-place-count { color:#94A3B8; font-size:.69rem; font-weight:700; }
        .island-showcase-note { margin:.75rem 0 0; color:#8FA2BD; font-size:.72rem; line-height:1.45; }
        @media(max-width:760px) {
          .island-showcase-grid { grid-template-columns:repeat(2,minmax(0,1fr)); gap:.5rem; }
          .island-showcase-card { padding:.72rem .7rem; }
          .island-showcase-name { font-size:.82rem; }
        }
        @media(max-width:390px) {
          .island-showcase-grid { grid-template-columns:1fr 1fr; }
          .island-showcase-count { font-size:.67rem; }
        }
      `}</style>

      <div className="island-showcase-heading">
        <div>
          <div className="island-showcase-kicker">Descubra o país</div>
          <h2 className="island-showcase-title" id="island-showcase-title">Explore Cabo Verde por ilha</h2>
          <p className="island-showcase-intro">Encontre anúncios e oportunidades perto de si, em todas as ilhas.</p>
        </div>
      </div>

      <div className="island-showcase-grid">
        {islands.map(([island]) => (
          <button
            key={island}
            type="button"
            className="island-showcase-card"
            aria-pressed={activeIsland === island}
            onClick={() => onSelectIsland(island)}
          >
            <span style={{ minWidth: 0 }}>
              <span className="island-showcase-name">{island}</span>
              <span className="island-showcase-count">
                {islandCounts(island)} {islandCounts(island) === 1 ? "anúncio publicado" : "anúncios publicados"}
              </span>
            </span>
            <span className="island-showcase-arrow" aria-hidden="true">›</span>
          </button>
        ))}
      </div>

      {activeIsland && locations[activeIsland] && (
        <div className="island-showcase-places">
          <h3 className="island-showcase-places-title">Concelhos de {activeIsland}</h3>
          <div className="island-showcase-place-list">
            {locations[activeIsland].map((municipality) => (
              <button
                key={municipality}
                type="button"
                className="island-showcase-place"
                aria-pressed={activeMunicipality === municipality}
                onClick={() => onSelectMunicipality(municipality)}
              >
                {municipality}
                <span className="island-showcase-place-count">{municipalityCounts(activeIsland, municipality)}</span>
              </button>
            ))}
          </div>
          <p className="island-showcase-note">Os números refletem apenas anúncios publicados. Se ainda não houver anúncios numa localidade, poderá encontrar novas oportunidades em breve.</p>
        </div>
      )}
    </section>
  );
}
