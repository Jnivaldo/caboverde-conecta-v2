import React, { useEffect, useMemo, useState } from "react";

type Task = { id: string; title: string; due: string; done: boolean };
type Client = { id: string; name: string; contact: string };
type Movement = { id: string; description: string; kind: "income" | "expense"; amount: number; date: string };
type Workspace = { company: string; activity: string; island: string; tasks: Task[]; clients: Client[]; movements: Movement[] };

const STORAGE_KEY = "conecta-ai-business-workspace-v1";
const emptyWorkspace: Workspace = { company: "", activity: "", island: "", tasks: [], clients: [], movements: [] };
const today = () => { const date = new Date(); const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000); return local.toISOString().slice(0, 10); };
const money = (value: number) => new Intl.NumberFormat("pt-CV", { style: "currency", currency: "CVE", maximumFractionDigits: 0 }).format(value);

export default function ConectaAIMyBusiness() {
  const [data, setData] = useState<Workspace>(emptyWorkspace);
  const [ready, setReady] = useState(false);
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDate, setTaskDate] = useState(today());
  const [clientName, setClientName] = useState("");
  const [clientContact, setClientContact] = useState("");
  const [movementDescription, setMovementDescription] = useState("");
  const [movementKind, setMovementKind] = useState<"income" | "expense">("income");
  const [movementAmount, setMovementAmount] = useState("");
  const [movementDate, setMovementDate] = useState(today());
  const [reportMonth, setReportMonth] = useState(today().slice(0, 7));

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) setData({ ...emptyWorkspace, ...JSON.parse(saved) });
    } catch {
      // If local browser storage is unavailable, the workspace still works for this session.
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Storage may be disabled or full; do not block the user from using the page.
    }
  }, [data, ready]);

  const income = useMemo(() => data.movements.filter(item => item.kind === "income").reduce((sum, item) => sum + item.amount, 0), [data.movements]);
  const expenses = useMemo(() => data.movements.filter(item => item.kind === "expense").reduce((sum, item) => sum + item.amount, 0), [data.movements]);
  const taskGroups = useMemo(() => {
    const date = today();
    const nextWeek = new Date(date + "T12:00:00");
    nextWeek.setDate(nextWeek.getDate() + 7);
    const limit = nextWeek.toISOString().slice(0, 10);
    const pending = data.tasks.filter(task => !task.done).sort((a, b) => (a.due || "9999-12-31").localeCompare(b.due || "9999-12-31"));
    return [
      { title: "Em atraso", hint: "Precisam de atenção", tasks: pending.filter(task => task.due && task.due < date), tone: "#FDBA9B" },
      { title: "Para hoje", hint: "Prioridades do dia", tasks: pending.filter(task => task.due === date), tone: "#8FE9C5" },
      { title: "Próximos 7 dias", hint: "O que vem a seguir", tasks: pending.filter(task => task.due > date && task.due <= limit), tone: "#B7D5FF" },
      { title: "Sem data definida", hint: "Organiza quando for possível", tasks: pending.filter(task => !task.due), tone: "#D9E6F5" },
      { title: "Concluídas", hint: "Tarefas já terminadas", tasks: data.tasks.filter(task => task.done), tone: "#9CA3AF" }
    ];
  }, [data.tasks]);
  const reportMovements = useMemo(() => data.movements.filter(item => item.date.startsWith(reportMonth)), [data.movements, reportMonth]);
  const reportIncome = reportMovements.filter(item => item.kind === "income").reduce((sum, item) => sum + item.amount, 0);
  const reportExpenses = reportMovements.filter(item => item.kind === "expense").reduce((sum, item) => sum + item.amount, 0);
  const reportTasks = data.tasks.filter(task => task.due && task.due.startsWith(reportMonth));
  const overdueCount = taskGroups[0].tasks.length;
  const todayCount = taskGroups[1].tasks.length;
  const updateProfile = (field: "company" | "activity" | "island", value: string) => setData(current => ({ ...current, [field]: value }));

  const addTask = () => {
    if (!taskTitle.trim()) return;
    setData(current => ({ ...current, tasks: [{ id: crypto.randomUUID(), title: taskTitle.trim(), due: taskDate, done: false }, ...current.tasks] }));
    setTaskTitle("");
  };
  const addClient = () => {
    if (!clientName.trim()) return;
    setData(current => ({ ...current, clients: [{ id: crypto.randomUUID(), name: clientName.trim(), contact: clientContact.trim() }, ...current.clients] }));
    setClientName("");
    setClientContact("");
  };
  const addMovement = () => {
    const amount = Number(movementAmount.replace(",", "."));
    if (!movementDescription.trim() || !Number.isFinite(amount) || amount <= 0) return;
    setData(current => ({ ...current, movements: [{ id: crypto.randomUUID(), description: movementDescription.trim(), kind: movementKind, amount, date: movementDate }, ...current.movements] }));
    setMovementDescription("");
    setMovementAmount("");
  };

  const exportMonthlyReport = () => {
    const csvCell = (value: string | number) => '"' + String(value ?? "").replace(/"/g, '""') + '"';
    const rows: (string | number)[][] = [
      ["Relatório mensal — Conecta AI"],
      ["Empresa", data.company || "Não indicada"],
      ["Atividade", data.activity || "Não indicada"],
      ["Localidade", data.island || "Não indicada"],
      ["Mês", reportMonth],
      [],
      ["RESUMO"],
      ["Receitas (CVE)", reportIncome],
      ["Despesas (CVE)", reportExpenses],
      ["Saldo do mês (CVE)", reportIncome - reportExpenses],
      ["Movimentos registados", reportMovements.length],
      ["Tarefas com data neste mês", reportTasks.length],
      ["Tarefas concluídas (estado atual)", reportTasks.filter(task => task.done).length],
      ["Tarefas por concluir (estado atual)", reportTasks.filter(task => !task.done).length],
      ["Clientes registados atualmente", data.clients.length],
      [],
      ["MOVIMENTOS"],
      ["Data", "Tipo", "Descrição", "Valor (CVE)"],
      ...reportMovements.map(item => [item.date, item.kind === "income" ? "Receita" : "Despesa", item.description, item.amount]),
      [],
      ["TAREFAS COM DATA NO MÊS"],
      ["Data", "Tarefa", "Estado atual"],
      ...reportTasks.map(task => [task.due, task.title, task.done ? "Concluída" : "Por concluir"])
    ];
    const csv = "\uFEFF" + rows.map(row => row.map(csvCell).join(";")).join("\r\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "relatorio-conecta-ai-" + reportMonth + ".csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const fieldStyle: React.CSSProperties = { width: "100%", minHeight: 42, border: "1px solid #34475C", borderRadius: 9, background: "#0B1928", color: "#F1F5F9", padding: "9px 11px", font: "inherit" };
  const buttonStyle: React.CSSProperties = { border: 0, borderRadius: 9, background: "#36D6A0", color: "#06251D", padding: "10px 14px", fontWeight: 800, cursor: "pointer", minHeight: 40 };
  const cardStyle: React.CSSProperties = { background: "#102235", border: "1px solid #30465D", borderRadius: 14, padding: 16, minWidth: 0 };
  const labelStyle: React.CSSProperties = { display: "block", color: "#D9E6F5", fontSize: 13, fontWeight: 700, marginBottom: 6 };
  const headingStyle: React.CSSProperties = { color: "#F8FAFC", margin: "0 0 12px", fontSize: 18 };
  const mutedStyle: React.CSSProperties = { color: "#B9C9DB", fontSize: 13, lineHeight: 1.5 };

  return (
    <section aria-labelledby="my-business-title" style={{ display: "grid", gap: 16, color: "#F1F5F9" }}>
      <header style={{ ...cardStyle, background: "linear-gradient(120deg,#102B40,#123A3D)" }}>
        <div style={{ color: "#8FE9C5", fontSize: 11, fontWeight: 900, letterSpacing: ".13em" }}>GESTÃO SIMPLES DO DIA A DIA</div>
        <h2 id="my-business-title" style={{ color: "#F8FAFC", fontSize: 25, margin: "7px 0" }}>O meu negócio</h2>
        <p style={{ ...mutedStyle, margin: 0 }}>Um espaço simples para organizar a empresa, acompanhar tarefas, guardar contactos e registar movimentos. Os dados ficam guardados apenas neste navegador.</p>
      </header>

      <section style={cardStyle}>
        <h3 style={headingStyle}>Perfil da empresa</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(190px,1fr))", gap: 12 }}>
          <div><label style={labelStyle} htmlFor="my-business-name">Nome da empresa</label><input id="my-business-name" style={fieldStyle} value={data.company} onChange={e => updateProfile("company", e.target.value)} placeholder="Ex.: Minha Empresa" /></div>
          <div><label style={labelStyle} htmlFor="my-business-activity">Atividade</label><input id="my-business-activity" style={fieldStyle} value={data.activity} onChange={e => updateProfile("activity", e.target.value)} placeholder="Ex.: Restaurante, oficina, alojamento" /></div>
          <div><label style={labelStyle} htmlFor="my-business-island">Ilha / localidade</label><input id="my-business-island" style={fieldStyle} value={data.island} onChange={e => updateProfile("island", e.target.value)} placeholder="Ex.: Tarrafal, Santiago" /></div>
        </div>
      </section>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: 10 }}>
        <div style={cardStyle}><div style={mutedStyle}>Clientes registados</div><strong style={{ display: "block", fontSize: 26, marginTop: 5 }}>{data.clients.length}</strong></div>
        <div style={cardStyle}><div style={mutedStyle}>Tarefas por concluir</div><strong style={{ display: "block", fontSize: 26, marginTop: 5 }}>{data.tasks.filter(task => !task.done).length}</strong></div>\n        <div style={cardStyle}><div style={mutedStyle}>Tarefas em atraso</div><strong style={{ display: "block", fontSize: 26, marginTop: 5, color: overdueCount ? "#FDBA9B" : "#F8FAFC" }}>{overdueCount}</strong></div>\n        <div style={cardStyle}><div style={mutedStyle}>Tarefas para hoje</div><strong style={{ display: "block", fontSize: 26, marginTop: 5, color: todayCount ? "#8FE9C5" : "#F8FAFC" }}>{todayCount}</strong></div>
        <div style={cardStyle}><div style={mutedStyle}>Receitas registadas</div><strong style={{ display: "block", fontSize: 21, marginTop: 7 }}>{money(income)}</strong></div>
        <div style={cardStyle}><div style={mutedStyle}>Despesas registadas</div><strong style={{ display: "block", fontSize: 21, marginTop: 7 }}>{money(expenses)}</strong></div>
      </div>

      <section style={cardStyle}>
        <h3 style={headingStyle}>Relatório mensal</h3>
        <p style={{ ...mutedStyle, marginTop: -5 }}>Escolhe o mês para resumir receitas, despesas e tarefas. Podes guardar o ficheiro CSV e abrir no Excel ou partilhá-lo.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 10, alignItems: "end" }}>
          <div><label style={labelStyle} htmlFor="my-report-month">Mês do relatório</label><input id="my-report-month" type="month" style={fieldStyle} value={reportMonth} onChange={e => setReportMonth(e.target.value)} /></div>
          <button type="button" style={buttonStyle} onClick={exportMonthlyReport}>Exportar relatório CSV</button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(145px,1fr))", gap: 9, marginTop: 13 }}>
          <div><span style={mutedStyle}>Receitas</span><strong style={{ display: "block", color: "#7EE4B8" }}>{money(reportIncome)}</strong></div>
          <div><span style={mutedStyle}>Despesas</span><strong style={{ display: "block", color: "#FDBA9B" }}>{money(reportExpenses)}</strong></div>
          <div><span style={mutedStyle}>Saldo</span><strong style={{ display: "block" }}>{money(reportIncome - reportExpenses)}</strong></div>
          <div><span style={mutedStyle}>Movimentos</span><strong style={{ display: "block" }}>{reportMovements.length}</strong></div>
          <div><span style={mutedStyle}>Tarefas do mês</span><strong style={{ display: "block" }}>{reportTasks.length}</strong></div>
        </div>
        <p style={{ ...mutedStyle, marginBottom: 0 }}>As tarefas são incluídas pela data prevista e o estado apresentado é o estado atual. O total de clientes corresponde ao registo atual, não apenas a novos clientes deste mês. O relatório é gerado no teu dispositivo; não envia dados para serviços externos.</p>
      </section>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 14 }}>
        <section style={cardStyle}>
          <h3 style={headingStyle}>Tarefas e agenda</h3>
          <label style={labelStyle} htmlFor="my-task-title">O que precisas de fazer?</label>
          <input id="my-task-title" style={fieldStyle} value={taskTitle} onChange={e => setTaskTitle(e.target.value)} placeholder="Ex.: Ligar ao fornecedor" onKeyDown={e => { if (e.key === "Enter") addTask(); }} />
          <div style={{ display: "flex", gap: 8, marginTop: 9, alignItems: "end" }}>
            <div style={{ flex: 1 }}><label style={labelStyle} htmlFor="my-task-date">Data</label><input id="my-task-date" type="date" style={fieldStyle} value={taskDate} onChange={e => setTaskDate(e.target.value)} /></div>
            <button type="button" style={buttonStyle} onClick={addTask}>Adicionar</button>
          </div>
          <div style={{ display: "grid", gap: 13, marginTop: 14 }}>
            {data.tasks.length === 0 && <p style={mutedStyle}>Ainda não tens tarefas. Adiciona a primeira acima.</p>}
            {taskGroups.map(group => group.tasks.length > 0 && <section key={group.title} style={{ borderTop: "1px solid #30465D", paddingTop: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8, marginBottom: 7 }}>
                <strong style={{ color: group.tone }}>{group.title}</strong>
                <span style={mutedStyle}>{group.tasks.length} · {group.hint}</span>
              </div>
              <div style={{ display: "grid", gap: 8 }}>
                {group.tasks.map(task => <div key={task.id} style={{ display: "flex", gap: 9, alignItems: "center" }}>
                  <input aria-label={"Concluir " + task.title} type="checkbox" checked={task.done} onChange={() => setData(current => ({ ...current, tasks: current.tasks.map(item => item.id === task.id ? { ...item, done: !item.done } : item) }))} />
                  <div style={{ flex: 1, minWidth: 0 }}><div style={{ textDecoration: task.done ? "line-through" : "none", overflowWrap: "anywhere" }}>{task.title}</div><div style={mutedStyle}>{task.due || "Sem data definida"}</div></div>
                  <button type="button" aria-label={"Apagar tarefa " + task.title} onClick={() => setData(current => ({ ...current, tasks: current.tasks.filter(item => item.id !== task.id) }))} style={{ background: "transparent", color: "#D5E3F1", border: "1px solid #50657B", borderRadius: 7, padding: "6px 9px", cursor: "pointer" }}>Apagar</button>
                </div>)}
              </div>
            </section>)}
          </div>
          <p style={{ ...mutedStyle, marginBottom: 0 }}>Os lembretes aparecem aqui quando abres o Conecta AI. Nesta versão ainda não enviamos notificações para o telemóvel.</p>
        </section>

        <section style={cardStyle}>
          <h3 style={headingStyle}>Clientes e contactos</h3>
          <label style={labelStyle} htmlFor="my-client-name">Nome do cliente</label>
          <input id="my-client-name" style={fieldStyle} value={clientName} onChange={e => setClientName(e.target.value)} placeholder="Nome ou empresa" />
          <label style={{ ...labelStyle, marginTop: 9 }} htmlFor="my-client-contact">Telefone / WhatsApp (opcional)</label>
          <input id="my-client-contact" style={fieldStyle} value={clientContact} onChange={e => setClientContact(e.target.value)} placeholder="+238 ..." />
          <button type="button" style={{ ...buttonStyle, marginTop: 10 }} onClick={addClient}>Guardar cliente</button>
          <div style={{ display: "grid", gap: 8, marginTop: 14 }}>
            {data.clients.length === 0 && <p style={mutedStyle}>Os teus contactos guardados aparecerão aqui.</p>}
            {data.clients.map(client => <div key={client.id} style={{ borderTop: "1px solid #30465D", paddingTop: 9, display: "flex", justifyContent: "space-between", gap: 8 }}>
              <div style={{ minWidth: 0 }}><strong>{client.name}</strong><div style={mutedStyle}>{client.contact || "Sem contacto"}</div></div>
              <button type="button" aria-label={"Apagar cliente " + client.name} onClick={() => setData(current => ({ ...current, clients: current.clients.filter(item => item.id !== client.id) }))} style={{ background: "transparent", color: "#D5E3F1", border: "1px solid #50657B", borderRadius: 7, padding: "6px 9px", cursor: "pointer" }}>Apagar</button>
            </div>)}
          </div>
        </section>
      </div>

      <section style={cardStyle}>
        <h3 style={headingStyle}>Receitas e despesas</h3>
        <p style={{ ...mutedStyle, marginTop: -5 }}>Registo simples para acompanhamento interno. Não substitui contabilidade, faturação ou documentos fiscais.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: 10, alignItems: "end" }}>
          <div><label style={labelStyle} htmlFor="my-movement-kind">Tipo</label><select id="my-movement-kind" style={fieldStyle} value={movementKind} onChange={e => setMovementKind(e.target.value as "income" | "expense")}><option value="income">Receita</option><option value="expense">Despesa</option></select></div>
          <div><label style={labelStyle} htmlFor="my-movement-description">Descrição</label><input id="my-movement-description" style={fieldStyle} value={movementDescription} onChange={e => setMovementDescription(e.target.value)} placeholder="Ex.: Venda, renda, combustível" /></div>
          <div><label style={labelStyle} htmlFor="my-movement-amount">Valor (CVE)</label><input id="my-movement-amount" type="number" min="1" step="1" style={fieldStyle} value={movementAmount} onChange={e => setMovementAmount(e.target.value)} placeholder="0" /></div>
          <div><label style={labelStyle} htmlFor="my-movement-date">Data</label><input id="my-movement-date" type="date" style={fieldStyle} value={movementDate} onChange={e => setMovementDate(e.target.value)} /></div>
        </div>
        <button type="button" style={{ ...buttonStyle, marginTop: 11 }} onClick={addMovement}>Registar movimento</button>
        <div style={{ display: "grid", gap: 8, marginTop: 14 }}>
          {data.movements.length === 0 && <p style={mutedStyle}>Ainda não existem movimentos registados.</p>}
          {data.movements.map(item => <div key={item.id} style={{ borderTop: "1px solid #30465D", paddingTop: 9, display: "flex", gap: 10, alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ minWidth: 0 }}><strong>{item.description}</strong><div style={mutedStyle}>{item.date} · {item.kind === "income" ? "Receita" : "Despesa"}</div></div>
            <strong style={{ color: item.kind === "income" ? "#7EE4B8" : "#FDBA9B", whiteSpace: "nowrap" }}>{item.kind === "income" ? "+" : "−"} {money(item.amount)}</strong>
            <button type="button" aria-label={"Apagar movimento " + item.description} onClick={() => setData(current => ({ ...current, movements: current.movements.filter(entry => entry.id !== item.id) }))} style={{ background: "transparent", color: "#D5E3F1", border: "1px solid #50657B", borderRadius: 7, padding: "6px 9px", cursor: "pointer" }}>Apagar</button>
          </div>)}
        </div>
      </section>

      <p style={{ ...mutedStyle, margin: 0 }}>Privacidade: nesta primeira versão, os registos ficam guardados no armazenamento local deste navegador e dispositivo. Não são sincronizados com outros dispositivos nem partilhados com a equipa. Evita guardar dados sensíveis.</p>
    </section>
  );
}
