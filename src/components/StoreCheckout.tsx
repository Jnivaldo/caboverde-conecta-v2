import React, { useEffect, useMemo, useState } from "react";
import { supabase } from "../lib/supabase";
import "./StoreCheckout.css";

type Store = { id: string; store_name: string; category: string; whatsapp: string; island: string; municipality: string; has_transport: boolean; bank_name?:string|null; bank_account_holder?:string|null; bank_nib?:string|null; bank_iban?:string|null };
type Product = { id: string; store_id: string; name: string; description: string; catalog_group?: string; addons?: {name:string;price_cve:number}[]; price_cve: number; image_path: string | null; is_available: boolean; status: "pending" | "active" | "rejected" | "suspended" };
type Props = { store: Store; products: Product[] };
type Transporter = { id:string; title:string; subcategory:string|null; island:string; municipality:string; price:string|null; description:string|null; whatsapp:string|null; phone:string|null };
type CompletedOrder = { code: string; total: number; whatsappUrl: string; bankName:string; accountHolder:string; nib:string; iban:string };

const CHECKOUT_ENABLED = import.meta.env.VITE_LOJA_CHECKOUT_ENABLED === "true";
const islands = ["Santiago", "São Vicente", "Santo Antão", "Sal", "Boa Vista", "Fogo", "Maio", "São Nicolau", "Brava"];
const municipalities: Record<string, string[]> = {
  Santiago: ["Praia", "Santa Catarina", "Santa Cruz", "São Domingos", "São Miguel", "São Salvador do Mundo", "São Lourenço dos Órgãos", "Ribeira Grande de Santiago", "Tarrafal"],
  "São Vicente": ["São Vicente"], "Santo Antão": ["Ribeira Grande", "Paúl", "Porto Novo"], Sal: ["Sal"], "Boa Vista": ["Boa Vista"],
  Fogo: ["São Filipe", "Mosteiros", "Santa Catarina do Fogo"], Maio: ["Maio"], "São Nicolau": ["Ribeira Brava", "Tarrafal de São Nicolau"], Brava: ["Brava"]
};
const money = (value: number) => new Intl.NumberFormat("pt-CV", { maximumFractionDigits: 0 }).format(value) + " CVE";
function whatsappDigits(value: string) {
  const digits = (value || "").replace(/\D/g, "");
  if (!digits) return "";
  // Store contact numbers entered locally in Cabo Verde are normalized to +238.
  return digits.startsWith("238") ? digits : digits.length >= 7 && digits.length <= 9 ? "238" + digits : digits;
}

export default function StoreCheckout({ store, products }: Props) {
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [selectedAddons, setSelectedAddons] = useState<Record<string,string[]>>({});
  const [customer, setCustomer] = useState({ name: "", phone: "", island: store.island || "Santiago", municipality: store.municipality || "Praia", locality: "" });
  const [fulfillment, setFulfillment] = useState<"dine_in"|"pickup"|"delivery">("delivery");
  const [delivery, setDelivery] = useState<"store_delivery" | "external_transport" | "contact_store">(store.has_transport ? "store_delivery" : "contact_store");
  const isFoodVenue = /restaurante|café|pastelaria|bar|gelataria/i.test(store.category);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [completed, setCompleted] = useState<CompletedOrder | null>(null);
  const [transporters, setTransporters] = useState<Transporter[]>([]);
  const [transportLoading, setTransportLoading] = useState(false);
  const [transportError, setTransportError] = useState(false);
  const items = useMemo(() => products.filter(p => (quantities[p.id] || 0) > 0).map(p => ({ ...p, quantity: quantities[p.id] || 0 })), [products, quantities]);
  const estimatedTotal = items.reduce((sum, item) => sum + (Number(item.price_cve) + (item.addons||[]).filter(a=>(selectedAddons[item.id]||[]).includes(a.name)).reduce((n,a)=>n+Number(a.price_cve),0)) * item.quantity, 0);

  useEffect(() => {
    if (fulfillment !== "delivery" || delivery !== "external_transport") { setTransporters([]); setTransportError(false); return; }
    let cancelled = false;
    async function loadTransporters() {
      setTransportLoading(true); setTransportError(false);
      const { data, error } = await supabase.from("public_listings")
        .select("id,title,subcategory,island,municipality,price,description,whatsapp,phone")
        .eq("listing_status", "published").eq("category", "Serviços")
        .eq("island", customer.island).eq("municipality", customer.municipality)
        .or("subcategory.ilike.%táxi%,subcategory.ilike.%taxi%,subcategory.ilike.%transfer%")
        .order("title", { ascending: true });
      if (cancelled) return;
      setTransporters((data || []) as Transporter[]); setTransportError(Boolean(error)); setTransportLoading(false);
    }
    void loadTransporters();
    return () => { cancelled = true; };
  }, [fulfillment, delivery, customer.island, customer.municipality]);

  function changeQuantity(id: string, value: number) {
    setQuantities(current => ({ ...current, [id]: Math.max(0, Math.min(20, Math.floor(value) || 0)) }));
    if(value<=0)setSelectedAddons(current=>({...current,[id]:[]}));
    setCompleted(null);
  }

  function changeFulfillment(value:"dine_in"|"pickup"|"delivery"){setFulfillment(value);if(value!=="delivery")setDelivery("contact_store");}

  function toggleAddon(productId:string,name:string,checked:boolean){setSelectedAddons(current=>({...current,[productId]:checked?[...(current[productId]||[]),name]:(current[productId]||[]).filter(x=>x!==name)}));setCompleted(null);}

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (busy || !items.length || !CHECKOUT_ENABLED) return;
    const digits = customer.phone.replace(/\D/g, "");
    if (!store.bank_name?.trim() || !store.bank_account_holder?.trim() || !(store.bank_nib?.trim() || store.bank_iban?.trim())) {\n      setError("Esta loja ainda não configurou os dados bancários. Contacte o vendedor antes de concluir a encomenda.");\n      return;\n    }\n    if (customer.name.trim().length < 2 || digits.length < 7 || digits.length > 15 || !customer.municipality) {
      setError("Verifique o nome, telefone/WhatsApp e a localização.");
      return;
    }
    setBusy(true); setError(""); setCompleted(null);
    try {
      const { data, error: rpcError } = await supabase.rpc("create_conecta_order", {
        p_store_id: store.id,
        p_customer_name: customer.name.trim(),
        p_customer_phone: digits,
        p_island: customer.island,
        p_municipality: customer.municipality,
        p_locality: customer.locality.trim(),
        p_fulfillment_method: fulfillment,
        p_delivery_method: fulfillment === "delivery" ? delivery : null,
        p_items: items.map(item => ({ product_id: item.id, quantity: item.quantity, addons: selectedAddons[item.id]||[] }))
      });
      if (rpcError) throw rpcError;
      const result = Array.isArray(data) ? data[0] : data;
      if (!result?.order_code || !Number.isFinite(Number(result.total_cve))) throw new Error("A encomenda foi recebida, mas não foi possível obter o código. Contacte a loja antes de repetir.");
      const lines = items.map(item => {const extras=(item.addons||[]).filter(a=>(selectedAddons[item.id]||[]).includes(a.name));return "• "+item.quantity+" × "+item.name+(item.catalog_group?" ["+item.catalog_group+"]":"")+(extras.length?" — Extras: "+extras.map(a=>a.name).join(", "):"");});
      const message = [
        "Olá! Acabei de criar uma encomenda na Loja Conecta.",
        "Código: " + result.order_code,
        "Loja: " + store.store_name,
        ...lines,
        "Total calculado pela plataforma: " + money(Number(result.total_cve)),
        "Cliente: " + customer.name.trim(),
        "Contacto: +" + digits,
        "Localização: " + [customer.locality.trim(), customer.municipality, customer.island].filter(Boolean).join(", "),
        "Modalidade: " + (fulfillment === "dine_in" ? "Consumo no estabelecimento" : fulfillment === "pickup" ? "Levantamento no estabelecimento" : "Entrega"),
        ...(fulfillment === "delivery" ? ["Entrega: " + (delivery === "store_delivery" ? "Transporte da própria loja (a confirmar)" : delivery === "external_transport" ? "Pretendo combinar transporte externo" : "Pretendo combinar a entrega diretamente com a loja")] : []),
        "Enviarei o comprovativo de pagamento nesta conversa. Sei que o pagamento só será confirmado depois da verificação pela loja."
      ].join("\n");
      setCompleted({ code: result.order_code, total: Number(result.total_cve), whatsappUrl: "https://wa.me/" + whatsappDigits(store.whatsapp) + "?text=" + encodeURIComponent(message), bankName:store.bank_name||"", accountHolder:store.bank_account_holder||"", nib:store.bank_nib||"", iban:store.bank_iban||"" });
      setQuantities({});setSelectedAddons({});
    } catch (err) {
      console.error(err);
      setError(err instanceof Error && err.message.includes("Limite") ? err.message : "Não foi possível criar a encomenda. Confirme a ligação e tente novamente. Se já recebeu um código, não repita a encomenda.");
    } finally { setBusy(false); }
  }

  return <section className="store-checkout" aria-labelledby="store-checkout-title">
    <div className="store-checkout-heading"><span>COMPRAR NESTA LOJA</span><h2 id="store-checkout-title">Carrinho e finalização</h2><p>O carrinho pertence apenas a {store.store_name}. No final, o WhatsApp desta loja abre com a encomenda pronta a enviar.</p></div>
    <div className="store-checkout-products" aria-label="Produtos disponíveis nesta loja">
      {products.map(product => <article className="store-checkout-product" key={product.id}>
        <div className="store-checkout-product-info"><small className="store-checkout-product-group">{product.catalog_group||"Geral"}</small><strong>{product.name}</strong><small className="store-checkout-product-price">{money(Number(product.price_cve))}</small></div>
        {!!product.addons?.length&&<div className="store-checkout-addons"><strong>Personalizar {product.name}</strong>{product.addons.map(addon=><label key={addon.name}><input type="checkbox" checked={(selectedAddons[product.id]||[]).includes(addon.name)} onChange={e=>toggleAddon(product.id,addon.name,e.target.checked)}/><span>{addon.name}</span><small>+{money(Number(addon.price_cve))}</small></label>)}</div>}<div className="store-quantity-control"><button type="button" aria-label={"Diminuir " + product.name} onClick={() => changeQuantity(product.id, (quantities[product.id] || 0) - 1)}>−</button><output>{quantities[product.id] || 0}</output><button type="button" aria-label={"Adicionar " + product.name} onClick={() => changeQuantity(product.id, (quantities[product.id] || 0) + 1)} disabled={(quantities[product.id] || 0) >= 20}>+</button></div>
      </article>)}
    </div>
    {items.length > 0 && <form className="store-checkout-form" onSubmit={submit}>
      <div className="store-checkout-total"><div className="store-checkout-total-copy"><span>RESUMO DO CARRINHO</span><strong>Subtotal estimado</strong></div><strong className="store-checkout-total-value">{money(estimatedTotal)}</strong></div>
      <div className="store-checkout-note"><span aria-hidden="true">ⓘ</span><p>O valor definitivo será recalculado na base de dados no momento da encomenda. O preço apresentado no navegador não é usado como valor de cobrança.</p></div>
      {!CHECKOUT_ENABLED && <div className="store-checkout-disabled-note" role="status"><span aria-hidden="true">◷</span><p><strong>Checkout em validação</strong><span>Esta pré-visualização ainda não aceita encomendas. Os dados e as opções podem ser explorados, mas nenhuma encomenda será submetida.</span></p></div>}
      <div className="store-checkout-customer-heading"><span aria-hidden="true">♙</span><div><h3>Dados do cliente</h3><p>Sem criar conta — só precisamos dos dados para a loja entrar em contacto.</p></div><small>PASSO FINAL</small></div>
      <div className="store-checkout-customer-fields"><label className="store-checkout-field">Nome completo<input required minLength={2} maxLength={120} value={customer.name} onChange={e => setCustomer(v => ({ ...v, name: e.target.value }))} /></label>
      <label className="store-checkout-field">Telefone / WhatsApp<input required type="tel" inputMode="tel" maxLength={24} placeholder="+238 ..." value={customer.phone} onChange={e => setCustomer(v => ({ ...v, phone: e.target.value }))} /></label>
      <div className="store-checkout-location"><label className="store-checkout-field">Ilha<select value={customer.island} onChange={e => setCustomer(v => ({ ...v, island: e.target.value, municipality: municipalities[e.target.value]?.[0] || "" }))}>{islands.map(i => <option key={i}>{i}</option>)}</select></label><label className="store-checkout-field">Concelho<select required value={customer.municipality} onChange={e => setCustomer(v => ({ ...v, municipality: e.target.value }))}>{(municipalities[customer.island] || []).map(m => <option key={m}>{m}</option>)}</select></label></div>
      <label className="store-checkout-field store-checkout-field--full">Localidade / zona (opcional)<input maxLength={120} value={customer.locality} onChange={e => setCustomer(v => ({ ...v, locality: e.target.value }))} placeholder="Bairro, zona ou ponto de referência" /></label></div>
      <fieldset className="store-checkout-choice-group"><legend>Como pretende receber ou consumir?</legend>
        <p className="store-checkout-group-hint">Escolha a forma mais conveniente para si.</p>
        {isFoodVenue && <label className="store-checkout-radio store-checkout-choice store-checkout-choice--dine"><input type="radio" checked={fulfillment === "dine_in"} onChange={() => changeFulfillment("dine_in")} /><span className="store-checkout-choice-copy"><strong>Consumir no estabelecimento</strong><small>Desfrute da sua compra no local.</small></span><span className="store-checkout-choice-mark" aria-hidden="true">✓</span></label>}
        <label className="store-checkout-radio store-checkout-choice store-checkout-choice--pickup"><input type="radio" checked={fulfillment === "pickup"} onChange={() => changeFulfillment("pickup")} /><span className="store-checkout-choice-copy"><strong>Levantar no estabelecimento</strong><small>Recolha a encomenda diretamente na loja.</small></span><span className="store-checkout-choice-mark" aria-hidden="true">✓</span></label>
        <label className="store-checkout-radio store-checkout-choice store-checkout-choice--delivery"><input type="radio" checked={fulfillment === "delivery"} onChange={() => changeFulfillment("delivery")} /><span className="store-checkout-choice-copy"><strong>Receber por entrega</strong><small>Combine a entrega na sua localidade.</small></span><span className="store-checkout-choice-mark" aria-hidden="true">✓</span></label>
      </fieldset>
      {fulfillment === "delivery" && <fieldset className="store-checkout-choice-group store-checkout-delivery-group"><legend>Como pretende organizar a entrega?</legend>
        <p className="store-checkout-group-hint">A escolha ajuda a loja a perceber como prefere receber a encomenda.</p>
        {store.has_transport && <label className="store-checkout-radio store-checkout-choice store-checkout-delivery-choice store-checkout-delivery-choice--store"><input type="radio" checked={delivery === "store_delivery"} onChange={() => setDelivery("store_delivery")} /><span className="store-checkout-choice-copy"><strong>Transporte próprio da loja</strong><small>A loja confirma a disponibilidade e os custos.</small></span><span className="store-checkout-choice-mark" aria-hidden="true">✓</span></label>}
        <label className="store-checkout-radio store-checkout-choice store-checkout-delivery-choice store-checkout-delivery-choice--external"><input type="radio" checked={delivery === "external_transport"} onChange={() => setDelivery("external_transport")} /><span className="store-checkout-choice-copy"><strong>Procurar transporte externo</strong><small>Veja transportadores anunciados na sua localidade.</small></span><span className="store-checkout-choice-mark" aria-hidden="true">✓</span></label>
        <label className="store-checkout-radio store-checkout-choice store-checkout-delivery-choice store-checkout-delivery-choice--direct"><input type="radio" checked={delivery === "contact_store"} onChange={() => setDelivery("contact_store")} /><span className="store-checkout-choice-copy"><strong>Combinar diretamente com a loja</strong><small>Fale com o vendedor para acertar os detalhes.</small></span><span className="store-checkout-choice-mark" aria-hidden="true">✓</span></label>
        <small className="store-checkout-disclaimer">A seleção não reserva um táxi nem confirma disponibilidade. A entrega será combinada diretamente com a loja ou com o transportador.</small>
      </fieldset>}
      {fulfillment === "delivery" && delivery === "external_transport" && <div className="store-checkout-transporters" aria-live="polite">
        <strong>Transportadores anunciados nesta localidade</strong>
        {transportLoading ? <p>A procurar anúncios de táxi e transfer…</p> : transportError ? <p>Não foi possível consultar os anúncios neste momento. Pode combinar diretamente com a loja.</p> : transporters.length ? transporters.map(provider => {
          const whatsapp = whatsappDigits(provider.whatsapp || "");
          const phone = whatsappDigits(provider.phone || "");
          const message = "Olá! Encontrei o seu anúncio no CaboVerde Conecta e gostaria de combinar um transporte em " + customer.municipality + ", " + customer.island + ". Pode informar-me sobre disponibilidade e preço?";
          return <article className="store-checkout-transporter" key={provider.id}>
            <div className="store-checkout-transporter-info">
              <span className="store-checkout-transporter-kicker">TRANSPORTADOR LOCAL</span>
              <strong>{provider.title}</strong>
              <small><span>{provider.subcategory || "Táxi e transfer"}</span><span aria-hidden="true"> · </span><span>{provider.municipality}, {provider.island}</span></small>
            </div>
            {whatsapp ? <a href={"https://wa.me/" + whatsapp + "?text=" + encodeURIComponent(message)} target="_blank" rel="noopener noreferrer"><span aria-hidden="true">◉</span> Contactar por WhatsApp <span aria-hidden="true">↗</span></a> : phone ? <a href={"tel:+" + phone}>Ligar para o transportador ↗</a> : <span>Contacto não disponível</span>}
          </article>;
        }) : <p>Ainda não há anúncios de táxi ou transfer publicados em {customer.municipality}, {customer.island}. Pode combinar diretamente com a loja.</p>}
        <small>Os contactos são feitos diretamente. A plataforma não reserva transporte nem confirma disponibilidade ou preço.</small>
      </div>}
      {error && <p className="store-checkout-error" role="alert">{error}</p>}
      <button className="store-checkout-submit" type="submit" disabled={busy || !CHECKOUT_ENABLED}>{busy ? "A criar encomenda…" : CHECKOUT_ENABLED ? "Criar encomenda" : "Checkout em validação"}</button>
    </form>}
    {completed && <div className="store-checkout-success" role="status"><strong>Encomenda criada: {completed.code}</strong><span>Total confirmado pela plataforma: {money(completed.total)}</span><div className="store-payment-instructions"><h3>Dados para transferência bancária</h3><p>Transfira diretamente para a conta da loja. Não envie dinheiro para o CaboVerde Conecta.</p><dl><dt>Banco</dt><dd>{completed.bankName}</dd><dt>Titular da conta</dt><dd>{completed.accountHolder}</dd>{completed.nib&&<><dt>NIB</dt><dd>{completed.nib}</dd></>}{completed.iban&&<><dt>IBAN</dt><dd>{completed.iban}</dd></>}</dl><p>Indique o código <strong>{completed.code}</strong> na descrição da transferência, se o seu banco permitir.</p></div><p>Depois da transferência, envie o comprovativo à loja pelo WhatsApp. A encomenda continua pendente até o vendedor confirmar manualmente que recebeu o dinheiro. O CaboVerde Conecta não processa nem garante a transferência.</p><a href={completed.whatsappUrl} target="_blank" rel="noopener noreferrer">Abrir WhatsApp e enviar encomenda ↗</a></div>}
  </section>;
}
