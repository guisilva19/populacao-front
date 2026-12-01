"use client";

import { useEffect, useMemo, useState } from "react";
import {
  buscarCidades,
  compararCidades,
  getDetalheCidade,
  getTop10PorEstado,
} from "@/lib/api";
import { useFetchState } from "@/hooks/use-fetch-state";
import { estados } from "@/lib/estados";
import type { CidadeResumo } from "@/lib/types";
import { CityCard } from "./city-card";
import { CityCompare } from "./city-compare";
import { CityDetail } from "./city-detail";
import { Modal } from "./modal";
import { SearchInput } from "./search-input";
import { Spinner } from "./spinner";
import { UfSelect } from "./uf-select";

export function PopulationExplorer() {
  const [uf, setUf] = useState("BA");
  const [busca, setBusca] = useState("");
  const [cidadeSelecionada, setCidadeSelecionada] = useState<string | null>(null);
  const [codigosComparar, setCodigosComparar] = useState<string[]>([]);

  const top10State = useFetchState(
    uf,
    () => getTop10PorEstado(uf),
    "Não foi possível carregar as cidades deste estado."
  );

  const detalheState = useFetchState(
    cidadeSelecionada,
    cidadeSelecionada ? () => getDetalheCidade(cidadeSelecionada) : null,
    "Não foi possível carregar o histórico desta cidade."
  );

  const chaveComparacao =
    codigosComparar.length === 2 ? codigosComparar.join("-") : null;

  const comparacaoState = useFetchState(
    chaveComparacao,
    chaveComparacao
      ? () => compararCidades(codigosComparar[0], codigosComparar[1])
      : null,
    "Não foi possível comparar essas cidades."
  );

  const termoBusca = busca.trim();
  const emBusca = termoBusca.length >= 2;
  const buscaCurta = termoBusca.length === 1;
  const chaveBusca = emBusca ? `${uf}|${termoBusca.toLowerCase()}` : null;

  const buscaState = useFetchState(
    chaveBusca,
    emBusca ? () => buscarCidades(termoBusca, uf) : null,
    "Não foi possível buscar cidades."
  );

  useEffect(() => {
    function handleThemeMessage(event: MessageEvent) {
      const allowed = ["https://bahia-hub.vercel.app", "http://localhost:5173"];
      if (!allowed.includes(event.origin)) return;
      if (event.data?.type === "bahia-hub:theme") {
        document.documentElement.classList.toggle("dark", event.data.theme === "dark");
      }
    }

    window.addEventListener("message", handleThemeMessage);
    return () => window.removeEventListener("message", handleThemeMessage);
  }, []);

  function handleUfChange(novoUf: string) {
    setUf(novoUf);
    setBusca("");
    setCidadeSelecionada(null);
    setCodigosComparar([]);
  }

  function verDetalhes(codigoIbge: string) {
    setCidadeSelecionada(codigoIbge);
    setCodigosComparar([]);
  }

  function alternarComparacao(cidade: CidadeResumo) {
    setCodigosComparar((atual) => {
      if (atual.includes(cidade.codigo_ibge)) {
        return atual.filter((codigo) => codigo !== cidade.codigo_ibge);
      }
      if (atual.length === 2) return atual;
      const proximo = [...atual, cidade.codigo_ibge];
      if (proximo.length === 2) setCidadeSelecionada(null);
      return proximo;
    });
  }

  const nomeEstado = estados.find((estado) => estado.sigla === uf)?.nome ?? uf;

  const cidadesComRank = useMemo(() => {
    if (!top10State.data) return [];
    return top10State.data.cidades.map((cidade, index) => ({ cidade, rank: index + 1 }));
  }, [top10State.data]);

  const cidadesEncontradas = useMemo(() => {
    if (!buscaState.data) return [];
    return buscaState.data.cidades.map((cidade) => ({ cidade, rank: undefined }));
  }, [buscaState.data]);

  const itensExibidos = emBusca ? cidadesEncontradas : cidadesComRank;
  const carregando = emBusca ? buscaState.loading : top10State.loading;
  const erro = emBusca ? buscaState.error : top10State.error;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-center sm:text-left">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-modulo-populacao/10 text-modulo-populacao">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.75}
            className="h-7 w-7"
          >
            <path d="M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="10" cy="7" r="4" />
            <path d="M22 21v-2a4 4 0 0 0-3-3.87" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <div>
          <h1 className="text-2xl font-semibold text-slate-800 sm:text-3xl">
            Cidades mais populosas do Brasil
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Consulte as 10 cidades mais populosas de cada estado, com dados do IBGE.
          </p>
        </div>
      </header>

      <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
        <SearchInput value={busca} onChange={setBusca} />
        <UfSelect value={uf} onChange={handleUfChange} />
      </div>

      {buscaCurta ? (
        <p className="mt-3 text-center text-sm text-slate-500">
          Digite pelo menos 2 letras para buscar.
        </p>
      ) : emBusca ? (
        buscaState.data && (
          <p className="mt-3 text-center text-sm text-slate-500">
            <span className="font-semibold text-slate-800">
              {buscaState.data.total_encontrado}
            </span>{" "}
            cidades encontradas para &quot;{termoBusca}&quot; em {nomeEstado}
          </p>
        )
      ) : (
        top10State.data && (
          <p className="mt-3 text-center text-sm text-slate-500">
            <span className="font-semibold text-slate-800">
              {top10State.data.total_encontrado}
            </span>{" "}
            cidades mais populosas de {nomeEstado}
          </p>
        )
      )}

      <div className="mt-8">
        {buscaCurta ? (
          <div className="bg-surface rounded-xl shadow-card border border-slate-100 p-6 text-sm text-slate-500">
            Continue digitando para buscar cidades de {nomeEstado}.
          </div>
        ) : (
          <>
            {erro && (
              <div className="bg-surface rounded-xl shadow-card border border-slate-100 p-6 text-sm text-red-600">
                {erro}
              </div>
            )}

            {carregando && (
              <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-slate-100 bg-surface py-20 shadow-card">
                <Spinner className="h-8 w-8" />
                <p className="text-sm text-slate-500">
                  {emBusca ? "Buscando cidades..." : "Carregando cidades..."}
                </p>
              </div>
            )}

            {!carregando && !erro && (
              <>
                {itensExibidos.length === 0 ? (
                  <div className="bg-surface rounded-xl shadow-card border border-slate-100 p-6 text-sm text-slate-500">
                    Nenhuma cidade encontrada para essa busca.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {itensExibidos.map(({ cidade, rank }) => (
                      <CityCard
                        key={cidade.codigo_ibge}
                        rank={rank}
                        cidade={cidade}
                        isActive={cidadeSelecionada === cidade.codigo_ibge}
                        onVerDetalhes={() => verDetalhes(cidade.codigo_ibge)}
                        isSelectedToCompare={codigosComparar.includes(cidade.codigo_ibge)}
                        onToggleComparar={() => alternarComparacao(cidade)}
                        compararDesabilitado={codigosComparar.length === 2}
                      />
                    ))}
                  </div>
                )}
              </>
            )}
          </>
        )}
      </div>

      <p className="mt-10 text-center text-xs text-slate-500">
        Dados de população dos municípios brasileiros, segundo o IBGE.
      </p>

      {cidadeSelecionada && (
        <Modal onClose={() => setCidadeSelecionada(null)}>
          <CityDetail
            cidade={detalheState.data}
            loading={detalheState.loading}
            error={detalheState.error}
            onClose={() => setCidadeSelecionada(null)}
          />
        </Modal>
      )}

      {codigosComparar.length === 2 && (
        <Modal onClose={() => setCodigosComparar([])}>
          <CityCompare
            resultado={comparacaoState.data}
            loading={comparacaoState.loading}
            error={comparacaoState.error}
            onClose={() => setCodigosComparar([])}
          />
        </Modal>
      )}
    </div>
  );
}
