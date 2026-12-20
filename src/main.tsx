import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import AdminErrorBoundary from "./components/AdminErrorBoundary";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <AdminErrorBoundary title="O CaboVerde Conecta encontrou um erro ao abrir. A página foi protegida para evitar o ecrã preto.">
      <style>{`h1,h2,h3,h4,h5,h6 { color:#FCD34D !important; }`}</style>
      <React.Suspense fallback={
        <main role="status" style={{
          minHeight: "100vh", display: "grid", placeItems: "center",
          padding: "2rem", background: "#0B1220", color: "#F8FAFC",
          fontFamily: "Arial, sans-serif", textAlign: "center",
        }}>
          A carregar o CaboVerde Conecta…
        </main>
      }>
        <App />
      </React.Suspense>
    </AdminErrorBoundary>
  </React.StrictMode>
);
