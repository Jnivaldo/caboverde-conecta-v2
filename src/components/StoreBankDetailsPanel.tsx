import React, { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import "./StoreBankDetailsPanel.css";

type Props = { storeId: string; ownerId: string; onSaved?: () => void };
type BankDetails = { bank_name: string; account_holder: string; account_number: string; nib: string; iban: string };

const empty: BankDetails = { bank_name: "", account_holder: "", account_number: "", nib: "", iban: "" };

// Instituições bancárias em atividade em Cabo Verde, conforme a informação pública do BCV.
const BANK_OPTIONS = [
  "BCA — Banco Comercial do Atlântico",
  "CECV — Caixa Económica de Cabo Verde",
  "BCN — Banco Caboverdiano de Negócios",
  "BAI — Banco BAI Cabo Verde",
  "CGD Cabo Verde — antigo Banco Interatlântico",
  "Ecobank Cabo Verde",
  "BFI Bank",
  "IIB — Intercontinental Investment Bank"
];

export default function StoreBankDetailsPanel({ storeId, ownerId, onSaved }: Props) {
  const [draft, setDraft] = useState<BankDetails>(empty);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [otherBankSelected, setOtherBankSelected] = useState(false);

  useEffect(() => {
    let live = true;
    async function load() {
      setLoading(true);
      const { data, error: loadError } = await supabase
        .from("conecta_store_bank_details")
        .select("bank_name,account_holder,account_number,nib,iban")
        .eq("store_id", storeId)
        .maybeSingle();
      if (!live) return;
      if (loadError) setError("Não foi possível carregar os dados bancários. Confirme se a atualização da base de dados já foi instalada.");
      else if (data) {
        const bankName = data.bank_name || "";
        setOtherBankSelected(Boolean(bankName) && !BANK_OPTIONS.includes(bankName));
        setDraft({
        bank_name: bankName,
        account_holder: data.account_holder || "",
        account_number: data.account_number || "",
        nib: data.nib || "",
        iban: data.iban || ""
      });
      }
      setLoading(false);
    }
    void load();
    return () => { live = false; };
  }, [storeId]);

  async function save() {
    if (saving) return;
    const bank_name = draft.bank_name.trim();
    const account_holder = draft.account_holder.trim();
    const account_number = draft.account_number.trim();
    const nib = draft.nib.replace(/\s/g, "");
    const iban = draft.iban.replace(/\s/g, "").toUpperCase();
    if (bank_name.length < 2 || account_holder.length < 2 || (!account_number && !nib && !iban)) {
      setError("Indique o banco, o titular e pelo menos um identificador: número de conta, NIB ou IBAN.");
      return;
    }
    if (nib && !/^\d{10,40}$/.test(nib)) {
      setError("O NIB deve conter apenas números (entre 10 e 40 dígitos).");
      return;
    }
    if (iban && !/^CV[0-9A-Z]{20,40}$/.test(iban)) {
      setError("Verifique o IBAN. Para Cabo Verde, deve começar por CV.");
      return;
    }
    setSaving(true); setError(""); setNotice("");
    try {
      const { error: saveError } = await supabase.from("conecta_store_bank_details").upsert({
        store_id: storeId,
        owner_id: ownerId,
        bank_name,
        account_holder,
        account_number: account_number || null,
        nib: nib || null,
        iban: iban || null,
        updated_at: new Date().toISOString()
      }, { onConflict: "store_id" });
      if (saveError) throw saveError;
      setDraft({ bank_name, account_holder, account_number, nib, iban });
      onSaved?.();
      setNotice("Dados bancários guardados com segurança. Só o proprietário e a Administração autorizada podem consultá-los. Não aparecem na montra pública. A confirmação da transferência continuará a ser manual.");
    } catch (saveError) {
      console.error("Falha ao guardar dados bancários da loja:", saveError);
      setError(saveError instanceof Error ? saveError.message : "Não foi possível guardar os dados bancários. Tente novamente.");
    } finally {
      setSaving(false);
    }
  }

  const selectedBank = otherBankSelected ? "Outro" : BANK_OPTIONS.includes(draft.bank_name) ? draft.bank_name : "";

  return <section className="store-bank-panel" aria-labelledby="store-bank-title">
    <div className="store-bank-heading">
      <span className="store-bank-icon" aria-hidden="true">⌂</span>
      <div>
        <span className="store-directory-overline">RECEBIMENTOS DA LOJA</span>
        <h3 id="store-bank-title">Dados bancários para receber pagamentos</h3>
        <p>Indique a conta bancária da própria empresa ou loja.</p>
      </div>
    </div>
    {loading ? <p className="store-bank-muted">A carregar dados bancários…</p> : <form onSubmit={event => event.preventDefault()} className="store-bank-form">
      <label>Banco
        <select value={selectedBank} onChange={e => { const value = e.target.value; setOtherBankSelected(value === "Outro"); setDraft(v => ({ ...v, bank_name: value === "Outro" ? "" : value })); }} required>
          <option value="" disabled>Selecione o banco</option>
          {BANK_OPTIONS.map(bank => <option key={bank} value={bank}>{bank}</option>)}
          <option value="Outro">Outro banco — indicar manualmente</option>
          <option value="Banco BIC Cabo Verde (em liquidação)" disabled>Banco BIC Cabo Verde — em liquidação</option>
        </select>
      </label>
      {otherBankSelected && <label>Nome do banco
        <input value={draft.bank_name} maxLength={100} autoComplete="organization" onChange={e => setDraft(v => ({ ...v, bank_name: e.target.value }))} placeholder="Escreva o nome do banco" required />
      </label>}
      <label>Titular da conta
        <input value={draft.account_holder} maxLength={120} autoComplete="name" onChange={e => setDraft(v => ({ ...v, account_holder: e.target.value }))} placeholder="Nome conforme consta no banco" required />
      </label>
      <label>Número de conta
        <input value={draft.account_number} maxLength={40} onChange={e => setDraft(v => ({ ...v, account_number: e.target.value }))} placeholder="Número da conta bancária" />
      </label>
      <div className="store-bank-fields">
        <label>NIB
          <input value={draft.nib} inputMode="numeric" maxLength={40} onChange={e => setDraft(v => ({ ...v, nib: e.target.value.replace(/[^0-9 ]/g, "") }))} placeholder="Número de identificação bancária" />
        </label>
        <label>IBAN
          <input value={draft.iban} maxLength={42} autoCapitalize="characters" onChange={e => setDraft(v => ({ ...v, iban: e.target.value.toUpperCase() }))} placeholder="CV…" />
        </label>
      </div>
      <small>Preencha pelo menos o número de conta, o NIB ou o IBAN. Estes dados não aparecem na montra pública. Serão apresentados ao comprador no fluxo de pagamento da encomenda, depois de o checkout ser ativado. Nunca introduza números de cartão, PIN ou palavras-passe.</small>
      {error && <p className="store-bank-error" role="alert">{error}</p>}
      {notice && <p className="store-bank-notice" role="status">{notice}</p>}
      <button type="button" onClick={() => void save()} disabled={saving || loading}>{saving ? "A guardar…" : "Guardar dados bancários"}</button>
    </form>}
    <p className="store-bank-footnote">A transferência é feita diretamente para a conta da loja. O pagamento só será considerado confirmado depois da verificação manual do crédito bancário.</p>
  </section>;
}
