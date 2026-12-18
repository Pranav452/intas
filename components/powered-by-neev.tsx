// Single brand config for the "Powered by" mark. Change here only.
export const POWERED_BY = {
  prefix: "Powered by",
  name: "NEEV",
  logoSrc: null as string | null, // no NEEV logo file yet: text wordmark
}

export function PoweredByNeev({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 border border-ink px-2.5 py-1 text-[10px] tracking-[0.2em] whitespace-nowrap text-ink uppercase ${className}`}
    >
      <span className="text-muted-foreground">{POWERED_BY.prefix}</span>
      {POWERED_BY.logoSrc ? null : <span className="font-extrabold text-stamp">{POWERED_BY.name}</span>}
    </span>
  )
}
