import React, { useEffect, useMemo, useState } from "react";
import { supabase } from "../lib/supabase";
import "./StoreDirectory.css";
import StoreOwnerPortal from "./StoreOwnerPortal";

type StoreDirectoryProps = { language?: "pt" | "en" | "fr" | "es" };
type PublicStore = { id: string; slug: string; store_name: string; category: string; description: string; island: string; municipality: string; whatsapp: string; phone: string; cover_path: string | null; logo_path: string | null; has_transport: boolean };
type PublicProduct = { id: string; store_id: string; name: string; description: string; price_cve: number; image_path: string | null; catalog_group: string };
type OrderConfirmation = { code: string; subtotal: number; whatsappUrl: string };

const normalizeCapeVerdePhone = (value: string) => { const digits = value.replace(/\D/g, ""); return digits.length === 7 ? `238${digits}` : digits; };

const resolveStoreImage = (value: string | null | undefined) => {
  if (!value) return "";
  if (/^https?:\/\//i.test(value)) return value;
  return supabase.storage.from("store-media").getPublicUrl(value.replace(/^\/+/, "")).data.publicUrl;
};
const canonicalCategories = ["Eletrónica", "Alimentação", "Casa e mobiliário", "Moda", "Construção e ferragens", "Beleza e cuidados", "Automóveis e peças", "Desporto e lazer", "Agricultura", "Outras lojas"];

// Temporary editorial imagery. These can later be replaced by approved store/product photos from the catalogue.
const categoryImages = [
  { src: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1000&q=90", alt: "Modern technology and electronics workspace" },
  { src: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1000&q=90", alt: "Fresh colourful food and groceries" },
  { src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=90", alt: "Elegant contemporary home interior and furniture" },
  { src: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&q=90", alt: "Fashion and clothing shopping" },
  { src: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1000&q=90", alt: "Construction work and building materials" },
  { src: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1000&q=90", alt: "Elegant beauty products and makeup collection" },
  { src: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=90", alt: "Modern car and automotive products" },
  { src: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1000&q=90", alt: "Sport and active leisure" },
  { src: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&w=1000&q=90", alt: "Agriculture and cultivated crops" },
  { src: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=1000&q=90", alt: "Retail shop and shopping products" }
] as const;

const copy = {
  pt: {
    eyebrow: "NOVA ÁREA COMERCIAL", titleA: "LOJA", titleB: "CONECTA",
    intro: "Um centro comercial digital para descobrir empresas e produtos de Cabo Verde.", merchantTitle: "Tem uma empresa em Cabo Verde?", merchantBody: "Apresente os seus produtos a novos clientes com uma loja digital própria.", merchantButton: "Quero criar a minha loja",
    search: "Pesquisar categorias de lojas...", categories: "EXPLORAR POR CATEGORIA",
    heading: "Encontre o que procura", subheading: "Escolha uma categoria para descobrir as lojas disponíveis.",
    all: "Todas as categorias", businesses: "EMPRESAS PARTICIPANTES", allStores: "Lojas em Cabo Verde",
    waiting: "Estamos a preparar as primeiras lojas.",
    explanation: "Em breve poderá descobrir empresas de várias categorias, consultar os seus produtos e fazer encomendas diretamente a cada loja.",
    empty: "Ainda não existem lojas publicadas. As empresas aparecerão aqui depois de aderirem e serem aprovadas.",
    back: "Limpar filtros", storeBack: "Voltar a todas as lojas", catalogueTitle: "Catálogo de produtos", catalogueIntro: "Consulte os produtos e fale diretamente com a loja para confirmar disponibilidade.", emptyProductsTitle: "Esta loja ainda não tem produtos publicados.", emptyProductsBody: "Entre em contacto com a loja para obter mais informações.", storeUnavailable: "Esta loja não está disponível ou já não está publicada.", loadingStore: "A carregar a loja…", deliveryLabel: "Entrega própria declarada", viewStore: "Ver loja e catálogo", productContact: "Consultar pelo WhatsApp", allPlaces: "VÁRIAS EMPRESAS", categoriesNote: "DIFERENTES CATEGORIAS", country: "NUM SÓ LUGAR",
    noResults: "Não encontrámos essa categoria.", clear: "Limpar pesquisa",
    categoriesList: [
      ["Eletrónica", "Telefones, computadores e acessórios", "▣"],
      ["Alimentação", "Mercearias, supermercados e produtos alimentares", "◈"],
      ["Casa e mobiliário", "Móveis, decoração e eletrodomésticos", "⌂"],
      ["Moda", "Roupa, calçado e acessórios", "◇"],
      ["Construção e ferragens", "Materiais, ferramentas e equipamentos", "⚒"],
      ["Beleza e cuidados", "Cosméticos e cuidados pessoais", "✳"],
      ["Automóveis e peças", "Peças, acessórios e equipamentos auto", "▰"],
      ["Desporto e lazer", "Equipamentos, jogos e atividades", "◎"],
      ["Agricultura", "Produtos e equipamentos agrícolas", "♧"],
      ["Outras lojas", "Descubra outras empresas e produtos", "＋"]
    ]
  },
  en: {
    eyebrow: "NEW SHOPPING AREA", titleA: "SHOP", titleB: "CONECTA",
    intro: "A digital shopping centre to discover businesses and products across Cabo Verde.", merchantTitle: "Do you run a business in Cabo Verde?", merchantBody: "Showcase your products to new customers with your own digital shop.", merchantButton: "Create my shop",
    search: "Search shop categories...", categories: "EXPLORE BY CATEGORY",
    heading: "Find what you need", subheading: "Choose a category to discover available shops.",
    all: "All categories", businesses: "PARTICIPATING BUSINESSES", allStores: "Shops in Cabo Verde",
    waiting: "We are preparing the first shops.",
    explanation: "Soon you will be able to discover businesses, browse their products and order directly from each shop.",
    empty: "There are no published shops yet. Businesses will appear here after joining and being approved.",
    back: "Clear filters", storeBack: "Back to all shops", catalogueTitle: "Product catalogue", catalogueIntro: "Browse products and contact the shop directly to confirm availability.", emptyProductsTitle: "This shop has not published products yet.", emptyProductsBody: "Contact the shop for more information.", storeUnavailable: "This shop is unavailable or is no longer published.", loadingStore: "Loading shop…", deliveryLabel: "Own delivery declared", viewStore: "View shop and catalogue", productContact: "Ask on WhatsApp", allPlaces: "MANY BUSINESSES", categoriesNote: "DIFFERENT CATEGORIES", country: "IN ONE PLACE",
    noResults: "No matching category found.", clear: "Clear search",
    categoriesList: [
      ["Electronics", "Phones, computers and accessories", "▣"],
      ["Food & groceries", "Groceries, supermarkets and food products", "◈"],
      ["Home & furniture", "Furniture, decor and appliances", "⌂"],
      ["Fashion", "Clothing, footwear and accessories", "◇"],
      ["Construction & hardware", "Materials, tools and equipment", "⚒"],
      ["Beauty & care", "Cosmetics and personal care", "✳"],
      ["Cars & parts", "Parts, accessories and car equipment", "▰"],
      ["Sports & leisure", "Equipment, games and activities", "◎"],
      ["Agriculture", "Agricultural products and equipment", "♧"],
      ["Other shops", "Discover other businesses and products", "＋"]
    ]
  },
  fr: {
    eyebrow: "NOUVEL ESPACE COMMERCIAL", titleA: "BOUTIQUE", titleB: "CONECTA",
    intro: "Un centre commercial numérique pour découvrir les entreprises et les produits du Cap-Vert.", merchantTitle: "Vous avez une entreprise au Cap-Vert ?", merchantBody: "Présentez vos produits à de nouveaux clients avec votre propre boutique numérique.", merchantButton: "Créer ma boutique",
    search: "Rechercher des catégories...", categories: "EXPLORER PAR CATÉGORIE",
    heading: "Trouvez ce que vous cherchez", subheading: "Choisissez une catégorie pour découvrir les boutiques disponibles.",
    all: "Toutes les catégories", businesses: "ENTREPRISES PARTICIPANTES", allStores: "Boutiques au Cap-Vert",
    waiting: "Nous préparons les premières boutiques.",
    explanation: "Bientôt, vous pourrez découvrir des entreprises, consulter leurs produits et commander directement auprès de chaque boutique.",
    empty: "Aucune boutique publiée pour le moment. Les entreprises apparaîtront ici après leur inscription et approbation.",
    back: "Effacer les filtres", storeBack: "Retour à toutes les boutiques", catalogueTitle: "Catalogue de produits", catalogueIntro: "Consultez les produits et contactez directement la boutique pour confirmer la disponibilité.", emptyProductsTitle: "Cette boutique n’a pas encore publié de produits.", emptyProductsBody: "Contactez la boutique pour plus d’informations.", storeUnavailable: "Cette boutique n’est pas disponible ou n’est plus publiée.", loadingStore: "Chargement de la boutique…", deliveryLabel: "Livraison propre déclarée", viewStore: "Voir la boutique et le catalogue", productContact: "Demander sur WhatsApp", allPlaces: "PLUSIEURS ENTREPRISES", categoriesNote: "DIFFÉRENTES CATÉGORIES", country: "AU MÊME ENDROIT",
    noResults: "Aucune catégorie trouvée.", clear: "Effacer la recherche",
    categoriesList: [
      ["Électronique", "Téléphones, ordinateurs et accessoires", "▣"],
      ["Alimentation", "Épiceries, supermarchés et produits alimentaires", "◈"],
      ["Maison et mobilier", "Meubles, décoration et électroménager", "⌂"],
      ["Mode", "Vêtements, chaussures et accessoires", "◇"],
      ["Construction et quincaillerie", "Matériaux, outils et équipements", "⚒"],
      ["Beauté et soins", "Cosmétiques et soins personnels", "✳"],
      ["Automobiles et pièces", "Pièces, accessoires et équipements auto", "▰"],
      ["Sport et loisirs", "Équipements, jeux et activités", "◎"],
      ["Agriculture", "Produits et équipements agricoles", "♧"],
      ["Autres boutiques", "Découvrez d'autres entreprises et produits", "＋"]
    ]
  },
  es: {
    eyebrow: "NUEVA ÁREA COMERCIAL", titleA: "TIENDA", titleB: "CONECTA",
    intro: "Un centro comercial digital para descubrir empresas y productos de Cabo Verde.", merchantTitle: "¿Tienes un negocio en Cabo Verde?", merchantBody: "Presenta tus productos a nuevos clientes con tu propia tienda digital.", merchantButton: "Crear mi tienda",
    search: "Buscar categorías de tiendas...", categories: "EXPLORAR POR CATEGORÍA",
    heading: "Encuentra lo que buscas", subheading: "Elige una categoría para descubrir las tiendas disponibles.",
    all: "Todas las categorías", businesses: "EMPRESAS PARTICIPANTES", allStores: "Tiendas en Cabo Verde",
    waiting: "Estamos preparando las primeras tiendas.",
    explanation: "Pronto podrás descubrir empresas, consultar sus productos y realizar pedidos directamente a cada tienda.",
    empty: "Todavía no hay tiendas publicadas. Las empresas aparecerán aquí después de registrarse y ser aprobadas.",
    back: "Limpiar filtros", storeBack: "Volver a todas las tiendas", catalogueTitle: "Catálogo de productos", catalogueIntro: "Consulta los productos y contacta directamente con la tienda para confirmar disponibilidad.", emptyProductsTitle: "Esta tienda todavía no ha publicado productos.", emptyProductsBody: "Contacta con la tienda para más información.", storeUnavailable: "Esta tienda no está disponible o ya no está publicada.", loadingStore: "Cargando tienda…", deliveryLabel: "Entrega propia declarada", viewStore: "Ver tienda y catálogo", productContact: "Consultar por WhatsApp", allPlaces: "VARIAS EMPRESAS", categoriesNote: "DIFERENTES CATEGORÍAS", country: "EN UN SOLO LUGAR",
    noResults: "No encontramos esa categoría.", clear: "Limpiar búsqueda",
    categoriesList: [
      ["Electrónica", "Teléfonos, ordenadores y accesorios", "▣"],
      ["Alimentación", "Tiendas, supermercados y productos alimenticios", "◈"],
      ["Hogar y muebles", "Muebles, decoración y electrodomésticos", "⌂"],
      ["Moda", "Ropa, calzado y accesorios", "◇"],
      ["Construcción y ferretería", "Materiales, herramientas y equipos", "⚒"],
      ["Belleza y cuidado", "Cosméticos y cuidado personal", "✳"],
      ["Automóviles y piezas", "Piezas, accesorios y equipos para coches", "▰"],
      ["Deporte y ocio", "Equipos, juegos y actividades", "◎"],
      ["Agricultura", "Productos y equipos agrícolas", "♧"],
      ["Otras tiendas", "Descubre otras empresas y productos", "＋"]
    ]
  }
} as const;

export default function StoreDirectory({ language = "pt" }: StoreDirectoryProps) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedSlug, setSelectedSlug] = useState(() => new URLSearchParams(window.location.search).get("loja") ?? "");
  const [publicStores, setPublicStores] = useState<PublicStore[]>([]);
  const [publicProducts, setPublicProducts] = useState<PublicProduct[]>([]);
  const [publicLoading, setPublicLoading] = useState(true);
  const [publicError, setPublicError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const [cart, setCart] = useState<Record<string, number>>({});
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerNote, setCustomerNote] = useState("");
  const [orderBusy, setOrderBusy] = useState(false);
  const [orderError, setOrderError] = useState("");
  const [orderConfirmation, setOrderConfirmation] = useState<OrderConfirmation | null>(null);
  useEffect(() => {
    const syncStoreFromUrl = () => setSelectedSlug(new URLSearchParams(window.location.search).get("loja") ?? "");
    window.addEventListener("popstate", syncStoreFromUrl);
    return () => window.removeEventListener("popstate", syncStoreFromUrl);
  }, []);
  useEffect(() => {
    let mounted = true;
    setPublicLoading(true);
    setPublicError("");
    (async () => {
      try {
        const storesResult = await supabase.from("conecta_stores").select("id,slug,store_name,category,description,island,municipality,whatsapp,phone,cover_path,logo_path,has_transport").eq("status", "active").order("created_at", { ascending: false });
        if (storesResult.error) throw storesResult.error;
        if (!mounted) return;
        const rows = (storesResult.data ?? []) as PublicStore[];
        setPublicStores(rows);
        if (rows.length) {
          const productsResult = await supabase.from("conecta_store_products").select("id,store_id,name,description,price_cve,image_path,catalog_group").in("store_id", rows.map(store => store.id)).eq("status", "active").eq("is_available", true).order("created_at", { ascending: false });
          if (productsResult.error) throw productsResult.error;
          if (mounted) setPublicProducts((productsResult.data ?? []) as PublicProduct[]);
        } else {
          setPublicProducts([]);
        }
      } catch (error) {
        console.error("Loja Conecta: failed to load public catalogue", error);
        if (mounted) {
          setPublicStores([]);
          setPublicProducts([]);
          setPublicError(language === "en" ? "We could not load the shops right now. Please try again." : language === "fr" ? "Impossible de charger les boutiques. Veuillez réessayer." : language === "es" ? "No pudimos cargar las tiendas. Inténtalo de nuevo." : "Não foi possível carregar as lojas neste momento. Tente novamente.");
        }
      } finally {
        if (mounted) setPublicLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, [reloadKey, language]);
  const text = copy[language];
  const selectedStore = publicStores.find(store => store.slug === selectedSlug) ?? null;
  const selectedProducts = selectedStore ? publicProducts.filter(product => product.store_id === selectedStore.id) : [];
  const openStore = (slug: string) => {
    const params = new URLSearchParams(window.location.search);
    params.set("loja", slug);
    window.history.pushState({}, "", window.location.pathname + "?" + params.toString());
    setSelectedSlug(slug);
    setCart({}); setOrderError(""); setOrderConfirmation(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const backToStores = () => {
    const params = new URLSearchParams(window.location.search);
    params.delete("loja");
    const suffix = params.toString();
    window.history.pushState({}, "", window.location.pathname + (suffix ? "?" + suffix : ""));
    setSelectedSlug("");
    setCart({}); setOrderError(""); setOrderConfirmation(null);
  };
  const backLabel = text.storeBack;
  const productContactLabel = text.productContact;
  const cartLines = selectedProducts.filter(product => (cart[product.id] ?? 0) > 0);
  const cartSubtotal = cartLines.reduce((sum, product) => sum + Number(product.price_cve) * cart[product.id], 0);
  const changeCartQuantity = (productId: string, quantity: number) => {
    setOrderConfirmation(null);
    setCart(current => {
      const next = { ...current };
      if (quantity <= 0) delete next[productId];
      else next[productId] = Math.min(99, quantity);
      return next;
    });
  };
  const submitStoreOrder = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedStore || !cartLines.length) return;
    setOrderBusy(true); setOrderError(""); setOrderConfirmation(null);
    const items = cartLines.map(product => ({ product_id: product.id, quantity: cart[product.id] }));
    try {
      const { data, error } = await supabase.rpc("create_conecta_store_order", {
        p_store_id: selectedStore.id,
        p_customer_name: customerName.trim(),
        p_customer_phone: customerPhone.trim(),
        p_customer_note: customerNote.trim(),
        p_items: items
      });
      if (error) {
        setOrderError(error.message.includes("não está disponível") ? error.message : "Não foi possível registar o pedido. Confirme os dados e tente novamente.");
        return;
      }
      const created = Array.isArray(data) ? data[0] : data;
      const code = created?.order_code ?? "Pedido registado";
      const subtotal = Number(created?.subtotal_cve ?? cartSubtotal);
      const itemLines = cartLines.map(product => `• ${product.name} × ${cart[product.id]} — ${(Number(product.price_cve) * cart[product.id]).toLocaleString("pt-PT")} CVE`).join("\n");
      const message = `Olá! Acabei de enviar o pedido ${code} pela Loja Conecta.\n\n${itemLines}\n\nTotal estimado: ${subtotal.toLocaleString("pt-PT")} CVE\nNome: ${customerName.trim()}\nContacto: ${customerPhone.trim()}${customerNote.trim() ? `\nObservações: ${customerNote.trim()}` : ""}\n\nAguardo confirmação da disponibilidade e dos detalhes de pagamento/entrega.`;
      const whatsappUrl = `https://wa.me/${normalizeCapeVerdePhone(selectedStore.whatsapp)}?text=${encodeURIComponent(message)}`;
      setOrderConfirmation({ code, subtotal, whatsappUrl });
      setCart({});
    } catch (error) {
      console.error("Loja Conecta: failed to submit order", error);
      setOrderError("Não foi possível contactar o serviço de encomendas. Verifique a ligação e tente novamente.");
    } finally {
      setOrderBusy(false);
    }
  };
  const categories = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase(language);
    return text.categoriesList.filter(([name, description]) =>
      (!selectedCategory || canonicalCategories[text.categoriesList.findIndex(category => category[0] === name)] === selectedCategory) &&
      (!normalized || (name + " " + description).toLocaleLowerCase(language).includes(normalized))
    );
  }, [language, query, selectedCategory, text.categoriesList]);

  return (
    <section className="store-directory" aria-labelledby="store-directory-title">
      <div className="store-directory-hero">
        <div className="store-directory-hero-inner">
          <span className="store-directory-eyebrow"><i />{text.eyebrow}</span>
          <h1 id="store-directory-title">{text.titleA} <span>{text.titleB}</span></h1>
          <p>{text.intro}</p>
          <label className="store-directory-search">
            <span aria-hidden="true">⌕</span>
            <input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder={text.search} aria-label={text.search} />
            {query && <button type="button" onClick={() => setQuery("")} aria-label={text.clear}>×</button>}
          </label>
          <div className="store-directory-proof"><span>{text.allPlaces}</span><i /> <span>{text.categoriesNote}</span><i /> <span>{text.country}</span></div>
        </div>
      </div>

      {!selectedSlug && <StoreOwnerPortal />}

      <div className="store-directory-content">
        {selectedSlug ? (publicLoading ? <div className="store-directory-empty" role="status"><h3>{text.loadingStore}</h3></div> : publicError ? <div className="store-directory-empty" role="alert"><h3>{publicError}</h3><button type="button" onClick={backToStores}>{backLabel}</button></div> : selectedStore ? <section className="storefront-detail">
          <button type="button" className="storefront-back" onClick={backToStores}>← {backLabel}</button>
          <div className="storefront-hero">
            {selectedStore.cover_path ? <img className="storefront-cover" src={resolveStoreImage(selectedStore.cover_path)} alt={selectedStore.store_name} onError={event => { event.currentTarget.style.display = "none"; }} /> : <div className="storefront-cover-placeholder">{selectedStore.store_name.slice(0, 1).toUpperCase()}</div>}
            <div className="storefront-summary">
              {selectedStore.logo_path && <img className="storefront-logo" src={resolveStoreImage(selectedStore.logo_path)} alt={"Logótipo de " + selectedStore.store_name} onError={event => { event.currentTarget.style.display = "none"; }} />}
              <span className="store-directory-live-category">{selectedStore.category}</span>
              <h2>{selectedStore.store_name}</h2>
              <p>{selectedStore.description}</p>
              <small>{selectedStore.municipality}{selectedStore.island ? " · " + selectedStore.island : ""}{selectedStore.has_transport ? " · " + text.deliveryLabel : ""}</small>
              <a className="store-directory-live-contact" href={`https://wa.me/${normalizeCapeVerdePhone(selectedStore.whatsapp)}?text=${encodeURIComponent("Olá! Gostaria de obter informações sobre a loja " + selectedStore.store_name + ".")}`} target="_blank" rel="noreferrer">Contactar loja pelo WhatsApp ↗</a>
            </div>
          </div>
          <div className="storefront-catalogue-heading"><span className="store-directory-overline">{text.businesses}</span><h2>{text.catalogueTitle}</h2><p>{text.catalogueIntro}</p></div>
          {selectedProducts.length === 0 ? <div className="store-directory-empty"><h3>{text.emptyProductsTitle}</h3><p>{text.emptyProductsBody}</p></div> : <div className="storefront-products-grid">{selectedProducts.map(product => <article className="storefront-product-card" key={product.id}>
            {product.image_path && <img src={resolveStoreImage(product.image_path)} alt={product.name} loading="lazy" onError={event => { event.currentTarget.style.display = "none"; }} />}
            <div><span>{product.catalog_group || "Geral"}</span><h3>{product.name}</h3><p>{product.description}</p><strong>{Number(product.price_cve).toLocaleString("pt-PT")} CVE</strong>
              <button type="button" className="storefront-add-cart" onClick={() => changeCartQuantity(product.id, (cart[product.id] ?? 0) + 1)}>{(cart[product.id] ?? 0) > 0 ? `Adicionar mais · ${cart[product.id]} no pedido` : "Adicionar ao pedido"}</button>
            </div>
          </article>)}</div>}
          {orderConfirmation && <div className="storefront-order-confirmation" role="status"><strong>Pedido registado com sucesso · {orderConfirmation.code}</strong><p>Subtotal: {orderConfirmation.subtotal.toLocaleString("pt-PT")} CVE. O pagamento e a entrega serão combinados diretamente com a loja.</p><a href={orderConfirmation.whatsappUrl} target="_blank" rel="noreferrer">Enviar detalhes à loja pelo WhatsApp ↗</a></div>}
          {cartLines.length > 0 && <section className="storefront-cart" aria-label="Carrinho de pedido">
            <div className="storefront-cart-heading"><div><span className="store-directory-overline">O SEU PEDIDO</span><h3>Resumo do carrinho</h3></div><strong>{cartLines.length} produto(s)</strong></div>
            <div className="storefront-cart-lines">{cartLines.map(product => <div className="storefront-cart-line" key={product.id}><div><strong>{product.name}</strong><span>{Number(product.price_cve).toLocaleString("pt-PT")} CVE / unidade</span></div><div className="storefront-quantity"><button type="button" aria-label="Diminuir quantidade" onClick={() => changeCartQuantity(product.id, cart[product.id] - 1)}>−</button><strong>{cart[product.id]}</strong><button type="button" aria-label="Aumentar quantidade" onClick={() => changeCartQuantity(product.id, cart[product.id] + 1)}>+</button></div><b>{(Number(product.price_cve) * cart[product.id]).toLocaleString("pt-PT")} CVE</b></div>)}</div>
            <div className="storefront-cart-total"><span>Subtotal estimado</span><strong>{cartSubtotal.toLocaleString("pt-PT")} CVE</strong></div>
            <form className="storefront-order-form" onSubmit={submitStoreOrder}>
              <label>O seu nome<input required minLength={2} maxLength={120} value={customerName} onChange={event => setCustomerName(event.target.value)} placeholder="Nome completo" /></label>
              <label>Telefone / WhatsApp<input required minLength={7} maxLength={20} value={customerPhone} onChange={event => setCustomerPhone(event.target.value)} placeholder="Ex.: 238 9XX XX XX" /></label>
              <label className="storefront-order-note">Observações (opcional)<textarea rows={2} maxLength={1000} value={customerNote} onChange={event => setCustomerNote(event.target.value)} placeholder="Tamanho, cor, entrega ou outras informações" /></label>
              {orderError && <p className="storefront-order-error" role="alert">{orderError}</p>}
              <button type="submit" disabled={orderBusy}>{orderBusy ? "A registar pedido…" : "Enviar pedido à loja"}</button>
            </form>
            <p className="storefront-cart-disclaimer">Este pedido não é um pagamento. A loja confirmará a disponibilidade, a entrega e as condições de pagamento diretamente consigo.</p>
          </section>}
        </section> : <div className="store-directory-empty" role="alert"><h3>{text.storeUnavailable}</h3><button type="button" onClick={backToStores}>{backLabel}</button></div>) : (
        <>
        <div className="store-directory-heading">
          <div>
            <span className="store-directory-overline">{text.categories}</span>
            <h2>{text.heading}</h2>
            <p>{text.subheading}</p>
          </div>
          {selectedCategory && <button type="button" className="store-directory-clear" onClick={() => setSelectedCategory("")}>{text.all}</button>}
        </div>

        <aside className="store-directory-merchant-cta" aria-label={text.merchantTitle}>
          <div><span className="store-directory-merchant-kicker">LOJA CONECTA</span><h3>{text.merchantTitle}</h3><p>{text.merchantBody}</p></div>
          <button type="button" onClick={() => document.getElementById("store-owner-title")?.scrollIntoView({ behavior: "smooth", block: "start" })}>{text.merchantButton} <span aria-hidden="true">↗</span></button>
        </aside>
        <div className="store-directory-grid">
          {categories.map(([name]) => {
            const imageIndex = text.categoriesList.findIndex(category => category[0] === name);
            return (
            <button type="button" key={name} className={"store-directory-category" + (selectedCategory === canonicalCategories[imageIndex] ? " selected" : "")}
              onClick={() => setSelectedCategory(current => current === canonicalCategories[imageIndex] ? "" : canonicalCategories[imageIndex])} aria-pressed={selectedCategory === canonicalCategories[imageIndex]}>
              <img className="store-directory-category-image" src={categoryImages[imageIndex].src} alt={categoryImages[imageIndex].alt} loading="lazy" decoding="async" onError={event => { event.currentTarget.style.display = "none"; }} />
              <span className="store-directory-category-caption">
                <strong>{name}</strong>
                <span className="store-directory-arrow" aria-hidden="true">↗</span>
              </span>
            </button>
          );
          })}
        </div>
        {categories.length === 0 && <div className="store-directory-no-results"><strong>{text.noResults}</strong><button type="button" onClick={() => { setQuery(""); setSelectedCategory(""); }}>{text.clear}</button></div>}

        <section className="store-directory-list" aria-live="polite">
          <div className="store-directory-heading">
            <div>
              <span className="store-directory-overline">{text.businesses}</span>
              <h2>{selectedCategory ? (text.categoriesList[canonicalCategories.indexOf(selectedCategory)]?.[0] ?? selectedCategory) : text.allStores}</h2>
            </div>
          </div>
          {publicLoading ? <div className="store-directory-empty" role="status"><h3>A carregar lojas disponíveis…</h3></div> : publicError ? <div className="store-directory-empty" role="alert"><h3>{publicError}</h3><button type="button" onClick={() => setReloadKey(value => value + 1)}>{language === "en" ? "Try again" : language === "fr" ? "Réessayer" : language === "es" ? "Intentar de nuevo" : "Tentar novamente"}</button></div> : publicStores.length === 0 ? <div className="store-directory-empty">
            <span aria-hidden="true">▤</span><h3>{text.waiting}</h3><p>{text.explanation}</p><small>{text.empty}</small>
            <button type="button" onClick={() => { setSelectedCategory(""); setQuery(""); }}>{text.back}</button>
          </div> : <div className="store-directory-live-grid">
            {publicStores.filter(store => (!selectedCategory || store.category === selectedCategory) && (!query.trim() || (store.store_name+" "+store.category+" "+store.description+" "+store.municipality).toLocaleLowerCase(language).includes(query.trim().toLocaleLowerCase(language)))).map(store => {
              const items = publicProducts.filter(product => product.store_id === store.id);
              const phone = normalizeCapeVerdePhone(store.whatsapp);
              return <article className="store-directory-live-card" key={store.id}>
                {store.cover_path && <img className="store-directory-live-cover" src={resolveStoreImage(store.cover_path)} alt={store.store_name} loading="lazy" onError={event => { event.currentTarget.style.display = "none"; }} />}
                <div className="store-directory-live-body"><span className="store-directory-live-category">{store.category}</span>
                  <h3>{store.store_name}</h3><p>{store.description}</p>
                  <button type="button" className="store-directory-live-open" onClick={() => openStore(store.slug)}>{text.viewStore} →</button>
                  <small>{store.municipality}{store.island ? " · "+store.island : ""}{store.has_transport ? " · Entrega disponível" : ""}</small>
                  <div className="store-directory-live-products">{items.map(item => <div className="store-directory-live-product" key={item.id}>
                    {item.image_path && <img src={resolveStoreImage(item.image_path)} alt={item.name} loading="lazy" onError={event => { event.currentTarget.style.display = "none"; }} />}
                    <div><strong>{item.name}</strong><span>{Number(item.price_cve).toLocaleString("pt-PT")} CVE</span></div>
                    <a href={`https://wa.me/${phone}?text=${encodeURIComponent("Olá! Tenho interesse no produto "+item.name+" da loja "+store.store_name+". Está disponível?")}`} target="_blank" rel="noreferrer">Encomendar</a>
                  </div>)}</div>
                  <a className="store-directory-live-contact" href={`https://wa.me/${phone}?text=${encodeURIComponent("Olá! Gostaria de obter informações sobre a loja "+store.store_name+".")}`} target="_blank" rel="noreferrer">Contactar loja pelo WhatsApp ↗</a>
                </div>
              </article>;
            })}
          </div>}
        </section>
        </>
        )}
      </div>
    </section>
  );
}
