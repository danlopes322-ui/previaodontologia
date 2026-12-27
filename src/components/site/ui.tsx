import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { magnetMove, resetMagnet } from "./interacoes";

export function Dente({ className = "size-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden>
      <path d="M7 3c-2.5 0-4 2-4 4.5 0 3 1.2 4.5 1.8 7.5.5 3 1.1 6 2.7 6s1.6-4.5 2.5-6.5c.5-1 1.5-1 2 0 .9 2 1 6.5 2.5 6.5s2.2-3 2.7-6c.6-3 1.8-4.5 1.8-7.5C21 5 19.5 3 17 3c-2 0-3 1-5 1S9 3 7 3Z" />
    </svg>
  );
}

export function Etiqueta({ children }: { children: ReactNode }) {
  return <span data-foco className="inline-flex rounded-full border border-border px-4 py-1.5 text-sm text-muted-foreground">{children}</span>;
}

export function BotaoPilula({ href, children, variante = "branco", onClick, magnetico = false }: { href?: string; children: ReactNode; variante?: "branco" | "acento"; onClick?: () => void; magnetico?: boolean }) {
  const base = "group inline-flex items-center gap-3 rounded-full py-1.5 pl-5 pr-1.5 text-[15px] font-medium transition-colors duration-300" + (magnetico ? " odonto-magnetic" : "");
  const cor = variante === "branco" ? "bg-background text-foreground hover:bg-primary hover:text-primary-foreground" : "bg-primary text-primary-foreground hover:bg-acento-forte";
  const circ = variante === "branco" ? "bg-primary text-primary-foreground group-hover:bg-background group-hover:text-primary" : "bg-background text-primary";
  const inner = (
    <>
      {children}
      <span className={`relative grid size-9 place-items-center overflow-hidden rounded-full transition-colors duration-300 ${circ}`}>
        <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-8" />
        <ArrowRight className="absolute size-4 -translate-x-8 transition-transform duration-500 group-hover:translate-x-0" />
      </span>
    </>
  );
  const movement = magnetico ? { onPointerMove: magnetMove, onPointerLeave: resetMagnet, onPointerCancel: resetMagnet } : {};
  return href ? <a href={href} className={`${base} ${cor}`} {...movement}>{inner}</a> : <button type="button" onClick={onClick} className={`${base} ${cor}`} {...movement}>{inner}</button>;
}
