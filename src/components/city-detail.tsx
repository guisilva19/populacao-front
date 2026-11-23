"use client";

import { formatNomeCidade, formatPopulacao } from "@/lib/format";
import type { CidadeDetalheResponse } from "@/lib/types";
import { Spinner } from "./spinner";

interface CityDetailProps {
  cidade: CidadeDetalheResponse | null;
  loading: boolean;
  error: string | null;
  onClose: () => void;
}

export function CityDetail({ cidade, loading, error, onClose }: CityDetailProps) {
  const maxPopulacao = cidade
    ? Math.max(...cidade.historico.map((item) => item.populacao))
    : 0;

  return (
    <div className="max-h-[85vh] overflow-y-auto rounded-xl border border-slate-100 bg-surface p-6 shadow-card">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-800">
            {cidade ? formatNomeCidade(cidade.nome) : "Histórico da cidade"}
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Evolução da população em censos e estimativas do IBGE.
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar histórico"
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
          <p className="text-sm text-slate-500">Carregando histórico...</p>
        </div>
      )}

      {error && !loading && (
        <p className="mt-6 text-sm text-red-600">{error}</p>
      )}

      {!loading && !error && cidade && (
        <div className="mt-6 space-y-3">
          {cidade.historico.map((item) => (
            <div key={item.ano} className="flex items-center gap-3">
              <span className="w-12 shrink-0 text-sm text-slate-600">
                {item.ano}
              </span>
              <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-modulo-populacao"
                  style={{
                    width: `${(item.populacao / maxPopulacao) * 100}%`,
                  }}
                />
              </div>
              <span className="w-24 shrink-0 text-right text-sm font-medium text-slate-800">
                {formatPopulacao(item.populacao)}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
