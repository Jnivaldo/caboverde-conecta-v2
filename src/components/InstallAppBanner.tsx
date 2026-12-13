import React, { useEffect, useState } from "react";
import "./InstallAppBanner.css";

type SiteLanguage = "pt" | "en" | "fr" | "es";

type InstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
};

const COPY: Record<SiteLanguage, {
  kicker: string; title: string; body: string; button: string; installed: string;
  iosTitle: string; iosSteps: string[]; androidTitle: string; androidSteps: string[];
  close: string; note: string;
}> = {
  pt: {
    kicker: "TENHA O CONECTA SEMPRE À MÃO",
    title: "O CaboVerde Conecta no seu telemóvel",
    body: "Adicione o nosso site ao ecrã inicial. Terá um ícone como uma aplicação e, ao tocar nele, abrirá diretamente o CaboVerde Conecta.",
    button: "Adicionar ao telemóvel",
    installed: "O CaboVerde Conecta já está instalado neste dispositivo.",
    iosTitle: "Como adicionar no iPhone",
    iosSteps: ["Abra esta página no Safari.", "Toque no botão Partilhar.", "Escolha «Adicionar ao ecrã principal» e confirme em «Adicionar»."],
    androidTitle: "Como adicionar no Android",
    androidSteps: ["Abra esta página no Chrome.", "Toque no menu ⋮ no canto superior.", "Escolha «Instalar aplicação» ou «Adicionar ao ecrã inicial»."],
    close: "Fechar instruções",
    note: "Não precisa de procurar uma aplicação na loja. É um atalho seguro para abrir o site."
  },
  en: {
    kicker: "KEEP CONECTA CLOSE AT HAND",
    title: "CaboVerde Conecta on your phone",
    body: "Add our website to your home screen. It will have an app-like icon and open CaboVerde Conecta directly when tapped.",
    button: "Add to phone",
    installed: "CaboVerde Conecta is already installed on this device.",
    iosTitle: "How to add on iPhone",
    iosSteps: ["Open this page in Safari.", "Tap the Share button.", "Choose “Add to Home Screen” and confirm."],
    androidTitle: "How to add on Android",
    androidSteps: ["Open this page in Chrome.", "Tap the ⋮ menu in the top corner.", "Choose “Install app” or “Add to Home screen”."],
    close: "Close instructions",
    note: "No app store search is needed. This is a shortcut that opens the website."
  },
  fr: {
    kicker: "CONECTA TOUJOURS À PORTÉE DE MAIN",
    title: "CaboVerde Conecta sur votre téléphone",
    body: "Ajoutez notre site à l’écran d’accueil. Une icône semblable à une application ouvrira directement CaboVerde Conecta.",
    button: "Ajouter au téléphone",
    installed: "CaboVerde Conecta est déjà installé sur cet appareil.",
    iosTitle: "Ajouter sur iPhone",
    iosSteps: ["Ouvrez cette page dans Safari.", "Touchez le bouton Partager.", "Choisissez « Sur l’écran d’accueil », puis confirmez."],
    androidTitle: "Ajouter sur Android",
    androidSteps: ["Ouvrez cette page dans Chrome.", "Touchez le menu ⋮ en haut.", "Choisissez « Installer l’application » ou « Ajouter à l’écran d’accueil »."],
    close: "Fermer les instructions",
    note: "Aucune recherche dans une boutique d’applications n’est nécessaire. Le raccourci ouvre le site."
  },
  es: {
    kicker: "CONECTA SIEMPRE A MANO",
    title: "CaboVerde Conecta en tu móvil",
    body: "Añade nuestra web a la pantalla de inicio. Tendrás un icono como el de una aplicación que abrirá CaboVerde Conecta directamente.",
    button: "Añadir al móvil",
    installed: "CaboVerde Conecta ya está instalado en este dispositivo.",
    iosTitle: "Cómo añadir en iPhone",
    iosSteps: ["Abre esta página en Safari.", "Pulsa el botón Compartir.", "Elige «Añadir a pantalla de inicio» y confirma."],
    androidTitle: "Cómo añadir en Android",
    androidSteps: ["Abre esta página en Chrome.", "Pulsa el menú ⋮ de la parte superior.", "Elige «Instalar aplicación» o «Añadir a pantalla de inicio»."],
    close: "Cerrar instrucciones",
    note: "No necesitas buscar una aplicación en la tienda. Es un acceso directo que abre la web."
  }
};

export default function InstallAppBanner({ language = "pt" }: { language?: SiteLanguage }) {
  const [installPrompt, setInstallPrompt] = useState<InstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);
  const [showInstructions, setShowInstructions] = useState(false);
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
      setShowInstructions(false);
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
    if (!installPrompt) {
      setShowInstructions((current) => !current);
      return;
    }
    try {
      await installPrompt.prompt();
      const choice = await installPrompt.userChoice;
      if (choice.outcome === "accepted") setInstalled(true);
      setInstallPrompt(null);
    } catch {
      setShowInstructions(true);
    }
  };

  if (installed) return null;
  const steps = isIOS ? copy.iosSteps : copy.androidSteps;
  const instructionsTitle = isIOS ? copy.iosTitle : copy.androidTitle;

  return (
    <section className="install-app-banner" aria-label={copy.title}>
      <div className="install-app-mark" aria-hidden="true">
        <img src="/favicon.svg" alt="" />
        <span>↗</span>
      </div>
      <div className="install-app-copy">
        <span className="install-app-kicker">{copy.kicker}</span>
        <h2>{copy.title}</h2>
        <p>{copy.body}</p>
        <small>{copy.note}</small>
      </div>
      <div className="install-app-actions">
        <button type="button" onClick={handleInstall}>
          <span aria-hidden="true">＋</span>{copy.button}
        </button>
      </div>
      {showInstructions && (
        <div className="install-app-instructions">
          <div className="install-app-instructions-head">
            <strong>{instructionsTitle}</strong>
            <button type="button" onClick={() => setShowInstructions(false)} aria-label={copy.close}>×</button>
          </div>
          <ol>{steps.map((step) => <li key={step}>{step}</li>)}</ol>
        </div>
      )}
    </section>
  );
}
