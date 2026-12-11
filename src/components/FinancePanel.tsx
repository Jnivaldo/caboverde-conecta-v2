import React, { useCallback, useEffect, useState } from "react";
import { createClient, type User } from "@supabase/supabase-js";

type RevenuePeriod = {
  period_label: string;
  total_cve: number;
  transaction_count: number;
};

const primaryUrl = import.meta.env.VITE_PRIMARY_READONLY_SUPABASE_URL as string | undefined;
const primaryKey = import.meta.env.VITE_PRIMARY_READONLY_SUPABASE_PUBLISHABLE_KEY as string | undefined;

// Finance is read from the main database, not the isolated Preview database.
// Keep its auth session separate from the Preview admin session.
const primaryFinanceClient = primaryUrl && primaryKey
  ? createClient(primaryUrl, primaryKey, {
      auth: {
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false,
        storageKey: "cv-conecta-primary-finance-auth",
      },
    })
  : null;

const formatCve = (value: number) =>
  new Intl.NumberFormat("pt-PT", { maximumFractionDigits: 0 }).format(value) + " CVE";

export default function FinancePanel({ canAdmin }: { canAdmin: boolean }) {
  const [rows, setRows] = useState<RevenuePeriod[]>([]);
  const [loading, setLoading] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);
  const [primaryUser, setPrimaryUser] = useState<User | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!primaryFinanceClient) {
      setCheckingSession(false);
      setAuthError("A ligação segura à base principal não está configurada neste Preview.");
      return;
    }
    let active = true;
    void primaryFinanceClient.auth.getSession().then(({ data, error: sessionError }) => {
      if (!active) return;
      setPrimaryUser(data.session?.user ?? null);
      if (sessionError) setAuthError("Não foi possível verificar a sessão financeira: " + sessionError.message);
      setCheckingSession(false);
    });
    const { data: { subscription } } = primaryFinanceClient.auth.onAuthStateChange((_event, session) => {
      if (!active) return;
      setPrimaryUser(session?.user ?? null);
      setAuthError("");
    });
    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  const loadRevenue = useCallback(async () => {
    if (!canAdmin || !primaryFinanceClient || !primaryUser) return;
    setLoading(true);
    setError("");
    const { data, error: rpcError } = await primaryFinanceClient.rpc("get_admin_revenue_summary");
    if (rpcError) {
      console.error("Falha ao consultar receitas na base principal:", rpcError.message);
      setError(rpcError.message.includes("FORBIDDEN")
        ? "A conta ligada à base principal não tem permissões administrativas ativas."
        : "Não foi possível carregar as receitas: " + rpcError.message);
      setRows([]);
    } else {
      setRows((data ?? []) as RevenuePeriod[]);
    }
    setLoading(false);
  }, [canAdmin, primaryUser?.id]);

  useEffect(() => {
    if (primaryUser) void loadRevenue();
    else setRows([]);
  }, [loadRevenue, primaryUser]);

  async function signInToPrimary(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!primaryFinanceClient || !email.trim() || !password) return;
    setAuthBusy(true);
    setAuthError("");
    const { data, error: signInError } = await primaryFinanceClient.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    setPassword("");
    setAuthBusy(false);
    if (signInError) {
      setAuthError("Não foi possível entrar na base principal: " + signInError.message);
      return;
    }
    setPrimaryUser(data.user);
  }

  async function signOutPrimary() {
    if (!primaryFinanceClient) return;
    await primaryFinanceClient.auth.signOut();
    setPrimaryUser(null);
    setRows([]);
    setError("");
  }

  if (!canAdmin) return null;

  const card: React.CSSProperties = {
    margin: "0 0 1.25rem", padding: "1.2rem", borderRadius: 18,
    border: "1px solid rgba(56,214,160,.34)",
    background: "linear-gradient(145deg, rgba(12,35,43,.96), rgba(17,31,52,.96))",
    boxShadow: "0 14px 34px rgba(0,0,0,.18)", color: "#F8FAFC"
  };
  const muted: React.CSSProperties = { margin: 0, color: "#B5C3D8", fontSize: ".84rem", lineHeight: 1.5 };
  const field: React.CSSProperties = {
    width: "100%", boxSizing: "border-box", padding: "11px 12px", borderRadius: 9,
    border: "1px solid rgba(148,163,184,.4)", background: "#0B1220", color: "#F8FAFC",
    fontSize: "16px"
  };
  const action: React.CSSProperties = {
    border: "1px solid rgba(94,234,212,.45)", borderRadius: 10, padding: "10px 14px",
    color: "#062C2B", background: "#5EEAD4", fontWeight: 800, cursor: "pointer"
  };

  return (
    <section aria-labelledby="finance-panel-title" style={card}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap", marginBottom: 14 }}>
        <div>
          <span style={{ color: "#5EEAD4", fontSize: ".72rem", fontWeight: 850, letterSpacing: ".12em" }}>CONTROLO FINANCEIRO</span>
          <h2 id="finance-panel-title" style={{ margin: "4px 0 3px", color: "#F8FAFC", fontSize: "1.3rem" }}>Receitas do CaboVerde Conecta</h2>
          <p style={muted}>Valores de pagamentos confirmados pela administração, em horário de Cabo Verde.</p>
        </div>
        {primaryUser && <button type="button" onClick={() => void signOutPrimary()} style={{ border: "1px solid rgba(148,163,184,.35)", borderRadius: 10, padding: "9px 13px", color: "#E2E8F0", background: "rgba(30,41,59,.75)", fontWeight: 750 }}>Terminar sessão financeira</button>}
      </div>

      {!primaryFinanceClient ? (
        <p role="alert" style={{ color: "#FCA5A5" }}>{authError}</p>
      ) : checkingSession ? (
        <p style={muted}>A verificar a sessão segura da base principal…</p>
      ) : !primaryUser ? (
        <form onSubmit={signInToPrimary} style={{ display: "grid", gap: 10, maxWidth: 440 }}>
          <p style={{ ...muted, marginBottom: 4 }}>Para consultar receitas, entre também na base principal com a conta master dessa base. Esta sessão é separada da conta usada para abrir a Administração do Preview.</p>
          <label style={{ display: "grid", gap: 5, color: "#E2E8F0", fontSize: ".85rem", fontWeight: 700 }}>
            Email da conta master
            <input type="email" autoComplete="username" required value={email} onChange={(event) => setEmail(event.target.value)} style={field} />
          </label>
          <label style={{ display: "grid", gap: 5, color: "#E2E8F0", fontSize: ".85rem", fontWeight: 700 }}>
            Palavra-passe da conta master
            <input type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} style={field} />
          </label>
          {authError && <p role="alert" style={{ color: "#FCA5A5", fontSize: ".86rem", margin: 0 }}>{authError}</p>}
          <div><button type="submit" disabled={authBusy} style={{ ...action, opacity: authBusy ? .7 : 1 }}>{authBusy ? "A autenticar…" : "Ligar conta financeira"}</button></div>
          <p style={{ ...muted, fontSize: ".75rem" }}>A palavra-passe é enviada diretamente ao serviço de autenticação Supabase da base principal. Não é guardada por este painel nem partilhada com a Administração do Preview.</p>
        </form>
      ) : (
        <>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, flexWrap: "wrap", marginBottom: 12 }}>
            <span style={{ color: "#A7F3D0", fontSize: ".8rem" }}>Sessão financeira autenticada: {primaryUser.email}</span>
            <button type="button" onClick={() => void loadRevenue()} disabled={loading} style={{ border: "1px solid rgba(148,163,184,.35)", borderRadius: 10, padding: "9px 13px", color: "#E2E8F0", background: "rgba(30,41,59,.75)", fontWeight: 750, cursor: loading ? "wait" : "pointer" }}>{loading ? "A atualizar…" : "Atualizar valores"}</button>
          </div>
          {error && <p role="alert" style={{ color: "#FCA5A5", fontSize: ".88rem" }}>{error}</p>}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(185px, 1fr))", gap: 12 }}>
            {["Hoje", "Esta semana", "Este mês"].map((period) => {
              const item = rows.find((row) => row.period_label === period);
              return (
                <article key={period} style={{ minWidth: 0, padding: "1rem", borderRadius: 14, border: "1px solid rgba(148,163,184,.22)", background: "rgba(8,18,32,.58)" }}>
                  <span style={{ color: "#AFC0D6", fontSize: ".82rem", fontWeight: 750 }}>{period}</span>
                  <strong style={{ display: "block", margin: "8px 0 5px", color: "#6EE7B7", fontSize: "clamp(1.25rem, 2.5vw, 1.7rem)", lineHeight: 1.2 }}>{loading ? "—" : formatCve(Number(item?.total_cve ?? 0))}</strong>
                  <span style={{ color: "#94A3B8", fontSize: ".78rem" }}>{loading ? "A carregar…" : `${Number(item?.transaction_count ?? 0)} pagamentos confirmados`}</span>
                </article>
              );
            })}
          </div>
          <p style={{ margin: "12px 0 0", color: "#94A3B8", fontSize: ".75rem", lineHeight: 1.45 }}>Os pedidos pendentes, códigos gerados e ofertas Premium gratuitas não entram neste total. A receita é contabilizada na data em que o pagamento é confirmado.</p>
        </>
      )}
    </section>
  );
}
