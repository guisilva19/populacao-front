const numberFormatter = new Intl.NumberFormat("pt-BR");

export function formatPopulacao(valor: number): string {
  return numberFormatter.format(valor);
}

export function formatNomeCidade(nome: string): string {
  return nome.replace(/\s*[-(]\s*[A-Z]{2}\)?$/, "").trim();
}
