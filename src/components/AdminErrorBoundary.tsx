import React from "react";

type Props = {
  children: React.ReactNode;
  title?: string;
};

type State = { hasError: boolean; errorMessage: string; componentStack: string };

export default class AdminErrorBoundary extends React.Component<Props, State> {
  state: State = { hasError: false, errorMessage: "", componentStack: "" };

  static getDerivedStateFromError(error: Error): Partial<State> {
    return { hasError: true, errorMessage: `${error.name}: ${error.message}` };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error("Erro capturado pelo limite global da aplicação:", error, info.componentStack);
    this.setState({ componentStack: info.componentStack || "Pilha de componentes indisponível." });
  }

  render() {
    if (this.state.hasError) {
      return (
        <section role="alert" style={{
          margin: "0 0 1rem",
          padding: "1.1rem",
          borderRadius: 14,
          border: "1px solid rgba(248,113,113,.55)",
          background: "#172033",
          color: "#F8FAFC",
        }}>
          <strong style={{ display: "block", color: "#FCA5A5", marginBottom: 6 }}>
            {this.props.title || "Esta área da administração encontrou um erro."}
          </strong>
          <p style={{ margin: "0 0 .8rem", color: "#CBD5E1", lineHeight: 1.5 }}>
            O restante do site continua disponível. Atualize a página para tentar carregar novamente esta área.
          </p>
          <details style={{ margin: "0 0 .9rem", color: "#FCA5A5", fontSize: ".78rem", textAlign: "left" }}>
            <summary style={{ cursor: "pointer", fontWeight: 700 }}>Detalhes técnicos para diagnóstico</summary>
            <pre style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere", maxHeight: 220, overflow: "auto", padding: ".7rem", borderRadius: 8, background: "#0B1220", color: "#F8FAFC" }}>{this.state.errorMessage}\n{this.state.componentStack}</pre>
          </details>
          <button type="button" onClick={() => window.location.reload()} style={{
            border: 0, borderRadius: 9, padding: ".65rem .9rem",
            background: "#2563EB", color: "#fff", fontWeight: 750, cursor: "pointer",
          }}>Atualizar página</button>
        </section>
      );
    }
    return this.props.children;
  }
}
