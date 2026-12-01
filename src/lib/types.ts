export interface CidadeTop10 {
  codigo_ibge: string;
  nome: string;
  uf: string;
  populacao: number;
}

export interface Top10EstadoResponse {
  uf: string;
  total_encontrado: number;
  cidades: CidadeTop10[];
}

export interface HistoricoAno {
  ano: string;
  populacao: number;
}

export interface CidadeDetalheResponse {
  codigo_ibge: string;
  nome: string;
  uf: string;
  populacao_2022: number;
  historico: HistoricoAno[];
}

export interface ComparacaoCidadesResponse {
  cidade_1: CidadeDetalheResponse;
  cidade_2: CidadeDetalheResponse;
  diferenca_populacao: number;
  cidade_mais_populosa: string;
  razao_proporcional: number;
}

export interface CidadeResumo {
  codigo_ibge: string;
  nome: string;
  uf: string;
  populacao: number | null;
}

export interface CidadesBuscaResponse {
  cidades: CidadeResumo[];
  total_encontrado: number;
}
