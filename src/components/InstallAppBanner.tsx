import React, { useEffect, useState } from "react";
import "./InstallAppBanner.css";

type SiteLanguage = "pt" | "en" | "fr" | "es";
type InstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
};

const COPY: Record<SiteLanguage, {
  title: string; body: string; button: string; installed: string;
  iosTitle: string; iosHelp: string; androidTitle: string; androidHelp: string;
  close: string;
}> = {
  pt: {
    title: "Instale o Conecta no seu telefone",
    body: "Toque no botão para colocar o Conecta no ecrã inicial.",
    button: "INSTALAR AGORA",
    installed: "O CaboVerde Conecta já está instalado neste dispositivo.",
    iosTitle: "Só mais um passo",
    iosHelp: "No menu que abriu, escolha «Adicionar ao ecrã principal».",
    androidTitle: "Instalação",
    androidHelp: "Abra o menu do navegador e escolha «Instalar aplicação» ou «Adicionar ao ecrã inicial».",
    close: "Fechar"
  },
  en: {
    title: "Install Conecta on your phone",
    body: "Tap the button to add Conecta to your home screen.",
    button: "INSTALL NOW",
    installed: "CaboVerde Conecta is already installed on this device.",
    iosTitle: "One more step",
    iosHelp: "In the menu that opened, choose “Add to Home Screen”.",
    androidTitle: "Installation",
    androidHelp: "Open your browser menu and choose “Install app” or “Add to Home screen”.",
    close: "Close"
  },
  fr: {
    title: "Installez Conecta sur votre téléphone",
    body: "Touchez le bouton pour ajouter Conecta à l’écran d’accueil.",
    button: "INSTALLER",
    installed: "CaboVerde Conecta est déjà installé sur cet appareil.",
    iosTitle: "Encore une étape",
    iosHelp: "Dans le menu ouvert, choisissez « Sur l’écran d’accueil ».",
    androidTitle: "Installation",
    androidHelp: "Ouvrez le menu du navigateur et choisissez « Installer l’application » ou « Ajouter à l’écran d’accueil ».",
    close: "Fermer"
  },
  es: {
    title: "Instala Conecta en tu móvil",
    body: "Pulsa el botón para añadir Conecta a la pantalla de inicio.",
    button: "INSTALAR AHORA",
    installed: "CaboVerde Conecta ya está instalado en este dispositivo.",
    iosTitle: "Un paso más",
    iosHelp: "En el menú que se abrió, elige «Añadir a pantalla de inicio».",
    androidTitle: "Instalación",
    androidHelp: "Abre el menú del navegador y elige «Instalar aplicación» o «Añadir a pantalla de inicio».",
    close: "Cerrar"
  }
};

export default function InstallAppBanner({ language = "pt" }: { language?: SiteLanguage }) {
  const [installPrompt, setInstallPrompt] = useState<InstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const copy = COPY[language] || COPY.pt;

  useEffect(() => {
    const standalone = window.matchMedia("(display-mode: standalone)").matches
      || (navigator as Navigator & { standalone?: boolean }).standalone === true;
    setInstalled(standalone);
    setIsIOS(/iphone|ipad|ipod/i.test(navigator.userAgent)
      || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1));

    const handleBeforeInstall = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event as InstallPromptEvent);
    };
    const handleInstalled = () => {
      setInstalled(true);
      setInstallPrompt(null);
      setShowHelp(false);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstall);
    window.addEventListener("appinstalled", handleInstalled);
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch((error) => {
        console.warn("Não foi possível preparar a instalação do CaboVerde Conecta:", error);
      });
    }
    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
      window.removeEventListener("appinstalled", handleInstalled);
    };
  }, []);

  const handleInstall = async () => {
    if (installPrompt) {
      try {
        await installPrompt.prompt();
        await installPrompt.userChoice;
        setInstallPrompt(null);
      } catch {
        setShowHelp(true);
      }
      return;
    }

    if (isIOS) {
      const share = (navigator as Navigator & {
        share?: (data: { title?: string; url?: string }) => Promise<void>;
      }).share;
      if (share) {
        try {
          await share.call(navigator, {
            title: "CaboVerde Conecta",
            url: window.location.href
          });
          return;
        } catch (error) {
          if (error instanceof Error && error.name === "AbortError") return;
        }
      }
    }
    setShowHelp((current) => !current);
  };

  if (installed) return null;
  return (
    <section className="install-app-banner" aria-label={copy.title}>
      <div className="install-app-mark" aria-hidden="true">
        <img src="/favicon.svg" alt="" />
      </div>
      <div className="install-app-copy">
        <h2>{copy.title}</h2>
        <p>{copy.body}</p>
      </div>
      <div className="install-app-actions">
        <button type="button" onClick={handleInstall}>
          <span aria-hidden="true">↓</span>{copy.button}
        </button>
      </div>
      {showHelp && (
        <div className="install-app-instructions" role="status">
          <strong>{isIOS ? copy.iosTitle : copy.androidTitle}</strong>
          <p>{isIOS ? copy.iosHelp : copy.androidHelp}</p>
          <button type="button" onClick={() => setShowHelp(false)} aria-label={copy.close}>×</button>
        </div>
      )}
    </section>
  );
}
