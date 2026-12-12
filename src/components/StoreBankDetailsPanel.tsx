import React, { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import "./StoreBankDetailsPanel.css";

type Props = { storeId: string; ownerId: string; onSaved?: () => void };
type BankDetails = { bank_name: string; account_holder: string; nib: string; iban: string };

const empty: BankDetails = { bank_name: "", account_holder: "", nib: "", iban: "" };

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
        .from("conecta_stores")
        .select("bank_name,bank_account_holder,bank_nib,bank_iban")
        .eq("id", storeId)
        .maybeSingle();
      if (!live) return;
      if (loadError) setError("Não foi possível carregar os dados bancários. Confirme se a atualização da base de dados já foi instalada.");
      else if (data) {
        const bankName = data.bank_name || "";
        setOtherBankSelected(Boolean(bankName) && !BANK_OPTIONS.includes(bankName));
        setDraft({
        bank_name: bankName,
        account_holder: data.bank_account_holder || "",
        nib: data.bank_nib || "",
        iban: data.bank_iban || ""
      });
      }
      setLoading(false);
    }
    void load();
    return () => { live = false; };
  }, [storeId]);

  async function save(event: React.FormEvent) {
    event.preventDefault();
    if (saving) return;
    const bank_name = draft.bank_name.trim();
    const account_holder = draft.account_holder.trim();
    const nib = draft.nib.replace(/\s/g, "");
    const iban = draft.iban.replace(/\s/g, "").toUpperCase();
    if (bank_name.length < 2 || account_holder.length < 2 || (!nib && !iban)) {
      setError("Indique o banco, o titular e pelo menos um identificador: NIB ou IBAN.");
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
    const { data: savedStore, error: saveError } = await supabase.from("conecta_stores").update({
      bank_name,
      bank_account_holder: account_holder,
      bank_nib: nib || null,
      bank_iban: iban || null
    }).eq("id", storeId).eq("owner_id", ownerId).select("status").single();
    if (saveError) setError(saveError.message || "Não foi possível guardar os dados bancários.");
    else {
      setDraft({ bank_name, account_holder, nib, iban });
      onSaved?.();
      setNotice(savedStore?.status === "pending"
        ? "Dados guardados. A alteração das instruções bancárias exige nova aprovação da loja antes de voltar a ficar publicada."
        : "Dados bancários guardados. Não aparecem na montra pública; serão apresentados ao comprador no passo de pagamento quando o checkout estiver ativado. A confirmação da transferência continuará a ser manual.");
    }
    setSaving(false);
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
    {loading ? <p className="store-bank-muted">A carregar dados bancários…</p> : <form onSubmit={save} className="store-bank-form">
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
      <div className="store-bank-fields">
        <label>NIB
          <input value={draft.nib} inputMode="numeric" maxLength={40} onChange={e => setDraft(v => ({ ...v, nib: e.target.value.replace(/[^0-9 ]/g, "") }))} placeholder="Número de identificação bancária" />
        </label>
        <label>IBAN
          <input value={draft.iban} maxLength={42} autoCapitalize="characters" onChange={e => setDraft(v => ({ ...v, iban: e.target.value.toUpperCase() }))} placeholder="CV…" />
        </label>
      </div>
      <small>Preencha pelo menos o NIB ou o IBAN. Estes dados não aparecem na montra pública. Serão apresentados ao comprador no fluxo de pagamento da encomenda, depois de o checkout ser ativado. Nunca introduza números de cartão, PIN ou palavras-passe.</small>
      {error && <p className="store-bank-error" role="alert">{error}</p>}
      {notice && <p className="store-bank-notice" role="status">{notice}</p>}
      <button type="submit" disabled={saving}>{saving ? "A guardar…" : "Guardar dados bancários"}</button>
    </form>}
    <p className="store-bank-footnote">A transferência é feita diretamente para a conta da loja. O pagamento só será considerado confirmado depois da verificação manual do crédito bancário.</p>
  </section>;
}
