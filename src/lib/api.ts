import type {
  CidadeDetalheResponse,
  CidadesBuscaResponse,
  ComparacaoCidadesResponse,
  Top10EstadoResponse,
} from "./types";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "https://populacao-api.up.railway.app";

async function apiFetch<T>(path: string): Promise<T> {
  const response = await fetch(`${API_URL}${path}`);

  if (!response.ok) {
    throw new Error(`Falha ao consultar a API (${response.status})`);
  }

  return response.json() as Promise<T>;
}

export function getTop10PorEstado(uf: string) {
  return apiFetch<Top10EstadoResponse>(`/api/estados/${uf}/top10`);
}

export function getDetalheCidade(codigoIbge: string) {
  return apiFetch<CidadeDetalheResponse>(`/api/cidades/${codigoIbge}`);
}

export function compararCidades(codigo1: string, codigo2: string) {
  return apiFetch<ComparacaoCidadesResponse>(
    `/api/cidades/comparar/${codigo1}/${codigo2}`
  );
}

export function buscarCidades(nome: string, uf: string, limite = 50) {
  const params = new URLSearchParams({ nome, uf, limite: String(limite) });
  return apiFetch<CidadesBuscaResponse>(`/api/cidades/buscar?${params}`);
}
