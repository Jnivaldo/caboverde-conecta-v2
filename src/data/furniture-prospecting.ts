import { furnitureDirectory } from "./furniture-directory";

/**
 * Camada de prospeção comercial derivada do diretório público.
 * A classificação avalia a força da fonte e a presença de um canal publicado;
 * não afirma que o contacto funciona nem que a empresa aceita anunciar.
 */
export type FurnitureProspectStatus =
  | "fonte_forte_contacto"
  | "diretorio_contacto"
  | "sem_contacto"
  | "inativo";

export const furnitureProspecting = furnitureDirectory.map((record) => {
  const evidence = `${record.sourceLabel} ${record.description}`;
  const inactive = /situação inativo|situação: inativo|não incluir na lista de prospeção ativa|encerramento definitivo|encerrada definitivamente|empresa encerrada|loja encerrada|atividade encerrada|permanentemente encerrad[oa]/i.test(evidence);
  const strongSource = /website oficial|website da empresa|câmara de comércio|igotci|boletim oficial|catálogo oficial|fonte própria/i.test(evidence);
  const hasPublishedContact = Boolean(record.phone || record.email || record.website);

  const status: FurnitureProspectStatus = inactive
    ? "inativo"
    : !hasPublishedContact
      ? "sem_contacto"
      : strongSource
        ? "fonte_forte_contacto"
        : "diretorio_contacto";

  return {
    ...record,
    prospectStatus: status,
    contactNeedsValidation: status !== "inativo",
    outreachReady: status === "fonte_forte_contacto" || status === "diretorio_contacto",
  };
});

export const furnitureProspectingSummary = {
  total: furnitureProspecting.length,
  strongSourceWithContact: furnitureProspecting.filter((item) => item.prospectStatus === "fonte_forte_contacto").length,
  directoryWithContact: furnitureProspecting.filter((item) => item.prospectStatus === "diretorio_contacto").length,
  missingContact: furnitureProspecting.filter((item) => item.prospectStatus === "sem_contacto").length,
  inactive: furnitureProspecting.filter((item) => item.prospectStatus === "inativo").length,
  note: "Contactos e atividade devem ser reconfirmados antes da abordagem. Fonte forte não equivale a parceria, cliente ou autorização de divulgação.",
};
