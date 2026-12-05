import { useEffect, useRef, useState } from "react";
import { CRO, tratamentos } from "./data";
import { BotaoPilula, Dente } from "./ui";

const TEMPO = 6500;

export function Hero() {
  const [atual, setAtual] = useState(0);
  const [anterior, setAnterior] = useState<number | null>(null);
  const [ciclo, setCiclo] = useState(0);
  const [ativo, setAtivo] = useState(true);
  const ref = useRef<HTMLElement>(null);

  const ir = (n: number) => {
    const alvo = (n + tratamentos.length) % tratamentos.length;
    setAtual((a) => { if (a !== alvo) setAnterior(a); return alvo; });
    setCiclo((c) => c + 1);
  };

  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("tratamento") ?? window.location.hash.replace("#tratamento-", "");
    const i = tratamentos.findIndex((t) => t.id === id);
    if (i > 0) setAtual(i);
    const onHash = () => {
      const j = tratamentos.findIndex((t) => `#tratamento-${t.id}` === window.location.hash);
      if (j >= 0) ir(j);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let visivel = true;
    const upd = () => setAtivo(visivel && !document.hidden);
    const io = new IntersectionObserver(([e]) => { visivel = !!e?.isIntersecting; upd(); });
    io.observe(el);
    document.addEventListener("visibilitychange", upd);
    return () => { io.disconnect(); document.removeEventListener("visibilitychange", upd); };
  }, []);

  useEffect(() => {
    if (!ativo || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => ir(atual + 1), TEMPO);
    return () => clearTimeout(t);
  }, [atual, ciclo, ativo]);

  useEffect(() => {
    if (anterior === null) return;
    const t = setTimeout(() => setAnterior(null), 1100);
    return () => clearTimeout(t);
  }, [anterior, atual]);

  const t = tratamentos[atual]!;
  const veu = "var(--hero-veu)";

  return (
    <section id="inicio" ref={ref} className="p-3">
      <div className="relative flex min-h-[calc(100svh-24px)] flex-col overflow-hidden rounded-[28px] bg-hero text-primary-foreground">
        {/* Fotos */}
        <div className="absolute inset-x-0 top-0 h-[58%] md:inset-0 md:h-auto">
          {tratamentos.map((tr, i) => {
            const on = i === atual;
            const saindo = i === anterior;
            return (
              <img
                key={tr.id}
                src={tr.img}
                alt={on ? `Dra. Lia Prudente — ${tr.nome}` : ""}
                className="absolute inset-0 h-full w-full object-cover object-[70%_20%]"
                style={{
                  opacity: on || saindo ? 1 : 0,
                  filter: on ? "blur(0)" : "blur(18px)",
                  transform: on ? "scale(1)" : "scale(1.04)",
                  zIndex: on ? 2 : saindo ? 1 : 0,
                  transition: on
                    ? "opacity .75s var(--vai-volta), filter .9s var(--macio), transform 1.4s var(--macio)"
                    : "opacity .5s var(--vai-volta) .3s, filter .6s var(--macio)",
                }}
              />
            );
          })}
          <div className="absolute inset-0 z-[3] hidden md:block" style={{ background: `linear-gradient(90deg, ${veu} 0%, color-mix(in oklab, ${veu} 70%, transparent) 30%, transparent 60%), linear-gradient(0deg, color-mix(in oklab, ${veu} 85%, transparent) 0%, transparent 30%)` }} />
          <div className="absolute inset-0 z-[3] md:hidden" style={{ background: `linear-gradient(0deg, var(--hero-fundo) 0%, transparent 45%)` }} />
        </div>

        {/* Topo */}
        <header className="relative z-10 flex items-center justify-between p-5 md:p-8">
          <a href="#inicio" data-foco style={{ ["--i" as string]: 1 }} className="flex items-center gap-2 text-[17px] font-medium tracking-tight">
            <Dente className="size-6" /> Dra. Lia Prudente
          </a>
          <a href="https://wa.me/5519981776328" data-foco style={{ ["--i" as string]: 2 }} className="rounded-full bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-primary hover:text-primary-foreground">
            Falar comigo
          </a>
        </header>

        {/* Texto */}
        <div className="relative z-10 mt-[46svh] flex flex-1 flex-col px-5 md:mt-0 md:justify-center md:px-12 md:pb-24">
          <p className="mb-4 text-sm font-medium tracking-wide">Medicina e Saúde · Sumaré – SP</p>
          <h1 data-foco style={{ ["--i" as string]: 3 }} className="text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.98]">
            Aqui começa a sua<br />transformação
          </h1>
          <p data-foco style={{ ["--i" as string]: 4 }} className="mt-6 max-w-md text-[17px] leading-relaxed text-primary-foreground/80">
            14 anos proporcionando autoestima.
          </p>
          <div data-foco style={{ ["--i" as string]: 5 }} className="mt-8">
            <BotaoPilula href="#contato">Agende a sua avaliação</BotaoPilula>
          </div>
        </div>

        {/* Pílulas */}
        <div className="relative z-10 px-5 pb-4 md:absolute md:bottom-24 md:right-8 md:px-0 md:pb-0">
          <p key={t.id} data-foco className="mb-4 ml-auto hidden max-w-sm text-right text-sm text-primary-foreground/80 md:block">{t.frase}</p>
          <div data-foco style={{ ["--i" as string]: 7 }} className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:px-0">
            {tratamentos.map((tr, i) => (
              <button
                key={tr.id}
                type="button"
                onClick={() => ir(i)}
                aria-pressed={i === atual}
                className={`shrink-0 rounded-full px-4 py-2 text-sm transition-colors duration-300 ${i === atual ? "bg-background text-foreground" : "vidro text-primary-foreground hover:bg-primary-foreground/25"}`}
              >
                {tr.nome}
              </button>
            ))}
          </div>
        </div>

        {/* Pé */}
        <div data-foco style={{ ["--i" as string]: 8 }} className="relative z-10 px-5 pb-5 md:px-8 md:pb-6">
          <div className="relative h-px bg-primary-foreground/25">
            <div
              key={`${atual}-${ciclo}`}
              className="absolute inset-y-0 left-0 bg-primary-foreground"
              style={{ width: ativo ? "100%" : "0%", animation: ativo ? `crescer ${TEMPO}ms linear forwards` : "none" }}
            />
          </div>
          <div className="mt-4 flex items-center justify-between text-xs text-primary-foreground/75">
            <span className="hidden md:inline">Odontologia com nome e sobrenome</span>
            <span className="flex items-center gap-3">
              <button type="button" onClick={() => ir(atual - 1)} className="hover:text-primary-foreground">Anterior</button>
              <span className="tabular-nums text-primary-foreground">{String(atual + 1).padStart(2, "0")} / {String(tratamentos.length).padStart(2, "0")}</span>
              <button type="button" onClick={() => ir(atual + 1)} className="hover:text-primary-foreground">Próximo</button>
            </span>
            <span className="hidden md:inline">Clínica geral · {CRO}</span>
          </div>
        </div>
      </div>
      <style>{`@keyframes crescer { from { width: 0 } to { width: 100% } }`}</style>
    </section>
  );
}
