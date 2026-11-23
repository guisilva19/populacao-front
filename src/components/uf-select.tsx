"use client";

import { estados } from "@/lib/estados";

interface UfSelectProps {
  value: string;
  onChange: (uf: string) => void;
}

export function UfSelect({ value, onChange }: UfSelectProps) {
  return (
    <div className="relative w-full sm:w-52">
      <label htmlFor="uf-select" className="sr-only">
        Selecione o Estado (UF)
      </label>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-modulo-populacao"
      >
        <path
          d="M12 21s-7-5.686-7-11a7 7 0 1 1 14 0c0 5.314-7 11-7 11Z"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="10" r="2.5" />
      </svg>
      <select
        id="uf-select"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full cursor-pointer appearance-none rounded-full border border-slate-200 bg-surface py-3.5 pl-10 pr-10 text-sm text-slate-800 shadow-card focus-visible:outline focus-visible:outline-2 focus-visible:outline-modulo-populacao"
      >
        {estados.map((estado) => (
          <option key={estado.sigla} value={estado.sigla}>
            {estado.nome}
          </option>
        ))}
      </select>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
      >
        <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}
