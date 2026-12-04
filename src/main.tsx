import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import AdminErrorBoundary from "./components/AdminErrorBoundary";
import { LanguageProvider } from "./lib/i18n";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <AdminErrorBoundary title="O CaboVerde Conecta encontrou um erro ao abrir. A página foi protegida para evitar o ecrã preto.">
      <React.Suspense fallback={
        <main role="status" style={{
          minHeight: "100vh", display: "grid", placeItems: "center",
          padding: "2rem", background: "#0B1220", color: "#F8FAFC",
          fontFamily: "Arial, sans-serif", textAlign: "center",
        }}>
          A carregar o CaboVerde Conecta…
        </main>
      }>
        <LanguageProvider><App /></LanguageProvider>
      </React.Suspense>
    </AdminErrorBoundary>
  </React.StrictMode>
);
