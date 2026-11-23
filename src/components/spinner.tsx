interface SpinnerProps {
  className?: string;
}

export function Spinner({ className = "h-5 w-5" }: SpinnerProps) {
  return (
    <span
      role="status"
      aria-label="Carregando"
      className={`inline-block animate-spin rounded-full border-2 border-slate-200 border-t-modulo-populacao ${className}`}
    />
  );
}
