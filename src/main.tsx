import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import MenuDigital from "./components/MenuDigital";
import AdminErrorBoundary from "./components/AdminErrorBoundary";

const isMenusHost =
  window.location.hostname === "menus.caboverdeconecta.com" ||
  new URLSearchParams(window.location.search).get("menu-preview") === "1";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    {isMenusHost ? (
      <MenuDigital />
    ) : (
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
          <App />
        </React.Suspense>
      </AdminErrorBoundary>
    )}
  </React.StrictMode>
);