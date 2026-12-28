export function getEmployerLoadError(error = {}) {
  const code = String(error.code ?? "");
  const detail = String(error.message ?? "").toLowerCase();

  if (
    code === "42P01" ||
    code === "PGRST205" ||
    /relation .* does not exist|schema cache/.test(detail)
  ) {
    return {
      kind: "schema",
      message: "As tabelas necessárias à área de empresas não foram encontradas. A equipa técnica terá de verificar a configuração da base de dados; os dados existentes não foram alterados.",
    };
  }

  if (
    code === "42501" ||
    /permission denied|row-level security|not allowed|insufficient privilege/.test(detail)
  ) {
    return {
      kind: "permission",
      message: "A base de dados respondeu, mas recusou o acesso à área da empresa. Verifique se iniciou sessão com a conta correta; se o problema continuar, será necessário rever as permissões de acesso.",
    };
  }

  return {
    kind: "connection",
    message: "Não foi possível carregar a área de empresas neste momento. Verifique a ligação à Internet e tente novamente. Se persistir, a equipa técnica deverá analisar o erro.",
  };
}
