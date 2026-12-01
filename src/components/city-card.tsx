"use client";

import { formatNomeCidade, formatPopulacao } from "@/lib/format";
import type { CidadeResumo } from "@/lib/types";

interface CityCardProps {
  rank?: number;
  cidade: CidadeResumo;
  isActive: boolean;
  onVerDetalhes: () => void;
  isSelectedToCompare: boolean;
  onToggleComparar: () => void;
  compararDesabilitado: boolean;
}

export function CityCard({
  rank,
  cidade,
  isActive,
  onVerDetalhes,
  isSelectedToCompare,
  onToggleComparar,
  compararDesabilitado,
}: CityCardProps) {
  const destaque = rank === 1;

  return (
    <div
      className={`flex flex-col justify-between gap-5 rounded-xl border bg-surface p-6 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-md ${
        isActive ? "border-modulo-populacao" : "border-slate-100"
      }`}
    >
      <div className="flex items-center justify-between">
        <span
          className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
            destaque
              ? "bg-modulo-populacao text-white"
              : "bg-modulo-populacao/10 text-modulo-populacao"
          }`}
        >
          {rank ?? (
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              className="h-4 w-4"
            >
              <path
                d="M12 21s-7-5.686-7-11a7 7 0 1 1 14 0c0 5.314-7 11-7 11Z"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
          )}
        </span>
        <button
          type="button"
          onClick={onToggleComparar}
          disabled={compararDesabilitado && !isSelectedToCompare}
          aria-pressed={isSelectedToCompare}
          className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
            isSelectedToCompare
              ? "border-modulo-populacao bg-modulo-populacao text-white"
              : "border-slate-200 text-slate-500 hover:border-modulo-populacao hover:text-modulo-populacao"
          }`}
        >
          {isSelectedToCompare ? "Selecionada" : "Comparar"}
        </button>
      </div>

      <div>
        <h3 className="flex items-center gap-1.5 text-lg font-semibold text-slate-800">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            className="h-4 w-4 shrink-0 text-modulo-populacao"
          >
            <path
              d="M12 21s-7-5.686-7-11a7 7 0 1 1 14 0c0 5.314-7 11-7 11Z"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="12" cy="10" r="2.5" />
          </svg>
          {formatNomeCidade(cidade.nome)}
        </h3>
        <p className="mt-1 text-sm text-slate-500">
          {cidade.populacao !== null
            ? `${formatPopulacao(cidade.populacao)} habitantes`
            : "População não informada"}
        </p>
      </div>

      <button
        type="button"
        onClick={onVerDetalhes}
        className="group flex cursor-pointer items-center gap-1 self-start text-sm font-medium text-modulo-populacao focus-visible:outline focus-visible:outline-2 focus-visible:outline-modulo-populacao"
      >
        Ver histórico
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
        >
          <path d="m9 6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
  );
}
