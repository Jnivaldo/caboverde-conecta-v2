import React from "react";

type Props = {
  children: React.ReactNode;
  title?: string;
};

type State = { hasError: boolean };

export default class AdminErrorBoundary extends React.Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error("Falha isolada no painel administrativo:", error, info.componentStack);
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
