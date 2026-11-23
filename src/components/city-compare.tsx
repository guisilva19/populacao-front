"use client";

import { formatNomeCidade, formatPopulacao } from "@/lib/format";
import type { ComparacaoCidadesResponse } from "@/lib/types";
import { Spinner } from "./spinner";

interface CityCompareProps {
  resultado: ComparacaoCidadesResponse | null;
  loading: boolean;
  error: string | null;
  onClose: () => void;
}

export function CityCompare({ resultado, loading, error, onClose }: CityCompareProps) {
  return (
    <div className="max-h-[85vh] overflow-y-auto rounded-xl border border-slate-100 bg-surface p-6 shadow-card">
      <div className="flex items-start justify-between gap-4">
        <h2 className="text-lg font-semibold text-slate-800">
          Comparação entre cidades
        </h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar comparação"
          className="shrink-0 cursor-pointer rounded-lg p-1 text-slate-500 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-modulo-populacao"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            className="h-5 w-5"
          >
            <path d="M18 6 6 18M6 6l12 12" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      {loading && (
        <div className="flex items-center justify-center gap-3 py-10">
          <Spinner />
          <p className="text-sm text-slate-500">Comparando cidades...</p>
        </div>
      )}

      {error && !loading && <p className="mt-6 text-sm text-red-600">{error}</p>}

      {!loading && !error && resultado && (
        <div className="mt-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {[resultado.cidade_1, resultado.cidade_2].map((cidade) => (
              <div
                key={cidade.codigo_ibge}
                className="rounded-lg border border-slate-100 p-4"
              >
                <p className="text-sm font-semibold text-slate-800">
                  {formatNomeCidade(cidade.nome)}
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  {formatPopulacao(cidade.populacao_2022)} habitantes
                </p>
              </div>
            ))}
          </div>

          <dl className="mt-4 grid grid-cols-1 gap-3 border-t border-slate-100 pt-4 sm:grid-cols-3">
            <div>
              <dt className="text-xs text-slate-500">Mais populosa</dt>
              <dd className="mt-1 text-sm font-medium text-slate-800">
                {formatNomeCidade(resultado.cidade_mais_populosa)}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">Diferença</dt>
              <dd className="mt-1 text-sm font-medium text-slate-800">
                {formatPopulacao(resultado.diferenca_populacao)} habitantes
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">Proporção</dt>
              <dd className="mt-1 text-sm font-medium text-slate-800">
                {resultado.razao_proporcional.toLocaleString("pt-BR")}x
              </dd>
            </div>
          </dl>
        </div>
      )}
    </div>
  );
}
